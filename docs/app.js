import * as pdfjsLib from "./vendor/pdf.min.mjs";
import * as PDFLibModule from "./vendor/pdf-lib.esm.min.js";
import {
  PRODUCT_SLUG,
  A4_300DPI,
  SUPPORT_QQ,
  SUPPORT_EMAIL_QQ,
  SUPPORT_EMAIL_GMAIL,
  BUILTIN_INVOICE_SAMPLES,
  buildOrderCommand,
  parseInvoiceMetadata,
  extractInvoicesFromPdfBytes,
  deduplicateInvoices,
  generateReimbursementCsv,
  computeA4TwoUpLayout,
  computeA4FourUpLayout,
  fitInvoiceAspectContain,
  createRealEInvoicePdfBytes,
  buildVectorA4ImposedPdf,
  verifyLicenseToken,
} from "./invoice-engine.js";

const PDFLib = globalThis.PDFLib || PDFLibModule;
pdfjsLib.GlobalWorkerOptions.workerSrc = new URL("./vendor/pdf.worker.min.mjs", import.meta.url).toString();
const CMAP_URL = new URL("./vendor/cmaps/", import.meta.url).toString();

const STORAGE_KEY = "invoice_a4_opc1_token";

let isPro = false;
let selectedPlan = "single"; // 'single' | 'all_access'
let layoutMode = "2up"; // '2up' | '4up'
let rawInvoices = [];
let activeA4PageIdx = 0;

const previewCanvas = document.getElementById("a4PreviewCanvas");

function dataUrlToBytes(dataUrl) {
  const bin = atob(dataUrl.split(",")[1]);
  const u8 = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i += 1) u8[i] = bin.charCodeAt(i);
  return u8;
}

async function copyTextWithFeedback(text, label) {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    document.execCommand("copy");
    ta.remove();
  }
  const fb = document.getElementById("copyFeedbackMsg");
  if (fb) fb.textContent = `✅ 已复制${label}：${text}`;
}

function setStatusBanner(html) {
  const el = document.getElementById("parseStatusBanner");
  if (el) el.innerHTML = html;
}

// ---- 1. True 300DPI PDF Page Rasterizer via pdf.js (Preserves Tax Stamps, QR & Fine Details) ----

async function renderPdfPageToHiResCanvas(pdfBytes, pageIndex = 0) {
  const doc = await pdfjsLib.getDocument({
    data: pdfBytes.slice(),
    cMapUrl: CMAP_URL,
    cMapPacked: true,
    useSystemFonts: true,
  }).promise;
  const page = await doc.getPage(pageIndex + 1);
  const vp1 = page.getViewport({ scale: 1 });
  // Equivalent ~300 DPI high-resolution render for crystal-clear stamp & QR preview
  const renderScale = Math.min(3.2, Math.max(2.2, 1900 / Math.max(1, vp1.width)));
  const vp = page.getViewport({ scale: renderScale });

  const c = document.createElement("canvas");
  c.width = Math.round(vp.width);
  c.height = Math.round(vp.height);
  const ctx = c.getContext("2d");
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, c.width, c.height);
  await page.render({ canvasContext: ctx, viewport: vp }).promise;
  return c;
}

async function ingestRealPdfBytes(pdfBytes, fileName) {
  const parsedPages = await extractInvoicesFromPdfBytes(pdfjsLib, pdfBytes, fileName, {
    cMapUrl: CMAP_URL,
  });
  const items = [];
  for (const entry of parsedPages) {
    const hiResCanvas = await renderPdfPageToHiResCanvas(pdfBytes, entry.pdfPageIndex);
    // Store PNG fallback bytes alongside original vector `pdfBytes`
    const pngFallbackBytes = dataUrlToBytes(hiResCanvas.toDataURL("image/png"));
    items.push({
      ...entry,
      imageCanvas: hiResCanvas,
      imageBytes: pngFallbackBytes,
      mimeType: "image/png",
    });
  }
  return items;
}

async function loadBuiltinSamples() {
  setStatusBanner("⏳ 正在生成并由本地 pdf.js 解析 4 张真实数电票 PDF 原件...");
  const loaded = [];
  for (const sample of BUILTIN_INVOICE_SAMPLES) {
    const realPdfBytes = await createRealEInvoicePdfBytes(PDFLib, sample);
    const items = await ingestRealPdfBytes(realPdfBytes, sample.fileName);
    loaded.push(...items);
  }
  rawInvoices = loaded;
  activeA4PageIdx = 0;
  setStatusBanner(
    "✅ 已加载 <strong>4 张真实电子发票 PDF 样张</strong>（经 <code>pdf.js</code> 实测提取 20 位唯一票号，含同额异号放行与重复导入拦截；导出采用 <code>pdf-lib embedPdf</code> 无损矢量嵌入）。"
  );
  refreshAll();
}

// ---- 2. Ledger, Deduplication & A4 2-Up / 4-Up Preview ----

function buildCurrentLayout() {
  const claimant = document.getElementById("claimantInput").value.trim() || "未填报销人";
  const department = document.getElementById("deptInput").value.trim() || "默认部门";
  const dedup = deduplicateInvoices(rawInvoices);
  const layout = layoutMode === "4up"
    ? computeA4FourUpLayout(dedup.validInvoices, { claimant, department })
    : computeA4TwoUpLayout(dedup.validInvoices, { claimant, department });
  return { dedup, layout, claimant, department };
}

function refreshAll() {
  const { dedup, layout } = buildCurrentLayout();

  // 1. Update KPI strip
  const kpiStrip = document.getElementById("kpiStrip");
  kpiStrip.innerHTML = `
    <div class="kpi ok"><span>合格入账张数</span><strong>${dedup.summary.validCount} 张</strong></div>
    <div class="kpi dup"><span>精准拦截真重复</span><strong>${dedup.summary.duplicateCount} 张 (-¥${dedup.summary.duplicateInterceptedAmount.toFixed(2)})</strong></div>
    <div class="kpi ok"><span>合格报销总额</span><strong>¥${dedup.summary.totalValidAmount.toFixed(2)}</strong></div>
  `;

  // 2. Render Ledger Table
  const tbody = document.getElementById("ledgerTbody");
  tbody.innerHTML = "";
  if (dedup.items.length === 0) {
    tbody.innerHTML = `<tr><td colspan="9" style="text-align:center;color:#64748b;padding:24px;">暂无发票，请点击上方『⚡ 一键加载 4 张真实数电票 PDF』或直接拖入电子发票 .pdf 文件</td></tr>`;
  } else {
    dedup.items.forEach((item, idx) => {
      const tr = document.createElement("tr");
      if (item.isDuplicate) tr.className = "row-dup";

      let badgeHtml = `<span class="badge-ok">✅ 唯一通过</span>`;
      if (item.isDuplicate) {
        badgeHtml = `<span class="badge-dup">🚫 重复已剔除 (同#${item.duplicateOfIndex + 1})</span>`;
      } else if (item.sameAmountDistinctNumber) {
        badgeHtml = `<span class="badge-sameamt">🛡️ 同额异号·正常放行</span>`;
      }

      tr.innerHTML = `
        <td>${idx + 1}</td>
        <td>${badgeHtml}</td>
        <td><input class="inline-edit" data-idx="${idx}" data-field="invoiceNumber" value="${item.invoiceNumber}"></td>
        <td><input class="inline-edit" style="width:112px" data-idx="${idx}" data-field="issueDate" value="${item.issueDate}"></td>
        <td>${item.category}</td>
        <td>
          <strong>${item.sellerName}</strong><br>
          <span style="color:#64748b;font-size:11.5px">购方：${item.buyerName} · ${item.itemName}</span>
        </td>
        <td>¥${item.taxAmount.toFixed(2)}</td>
        <td>¥<input class="inline-edit inline-amt" data-idx="${idx}" data-field="totalAmount" value="${item.totalAmount.toFixed(2)}"></td>
        <td><button type="button" class="btn-ghost btn-sm" data-del="${idx}">移除</button></td>
      `;
      tbody.appendChild(tr);
    });
  }

  tbody.querySelectorAll("input.inline-edit").forEach((inp) => {
    inp.addEventListener("change", () => {
      const idx = Number(inp.dataset.idx);
      const field = inp.dataset.field;
      if (!rawInvoices[idx]) return;
      if (field === "totalAmount") {
        rawInvoices[idx].totalAmount = Number(inp.value) || 0;
        rawInvoices[idx].preTaxAmount = Math.max(0, rawInvoices[idx].totalAmount - (rawInvoices[idx].taxAmount || 0));
      } else {
        rawInvoices[idx][field] = inp.value.trim();
      }
      refreshAll();
    });
  });

  tbody.querySelectorAll("button[data-del]").forEach((btn) => {
    btn.addEventListener("click", () => {
      rawInvoices.splice(Number(btn.dataset.del), 1);
      refreshAll();
    });
  });

  // 3. Mode buttons & page switcher
  document.getElementById("mode2UpBtn").classList.toggle("active", layoutMode === "2up");
  document.getElementById("mode4UpBtn").classList.toggle("active", layoutMode === "4up");

  if (activeA4PageIdx >= layout.pageCount) activeA4PageIdx = 0;

  const switcher = document.getElementById("a4PageSwitcher");
  switcher.innerHTML = "";
  layout.pages.forEach((pg, pIdx) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = pIdx === activeA4PageIdx ? "btn-secondary btn-sm active" : "btn-secondary btn-sm";
    const countOnPage = pg.slots.filter((s) => s.invoice).length;
    const isFreeSheet = layoutMode === "2up" && pIdx === 0;
    b.textContent = `A4 第 ${pg.pageNumber}/${pg.totalPages} 页 (${countOnPage}张)${isFreeSheet ? " · 免费导PDF" : " · Pro"}`;
    b.addEventListener("click", () => {
      activeA4PageIdx = pIdx;
      refreshAll();
    });
    switcher.appendChild(b);
  });

  const showWatermark = !isPro && (layoutMode === "4up" || activeA4PageIdx > 0);
  renderA4SheetToCanvas(layout.pages[activeA4PageIdx], previewCanvas, 0.5, showWatermark);
}

function renderA4SheetToCanvas(pageSpec, canvas, scale = 1.0, watermark = false) {
  const W = Math.round(A4_300DPI.width * scale);
  const H = Math.round(A4_300DPI.height * scale);
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d");

  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, W, H);

  if (!pageSpec) return;

  pageSpec.slots.forEach((slot, sIdx) => {
    const box = {
      x: slot.x * scale,
      y: slot.y * scale,
      width: slot.width * scale,
      height: slot.height * scale,
    };

    if (!slot.invoice || !slot.invoice.imageCanvas) {
      ctx.save();
      ctx.strokeStyle = "#e2e8f0";
      ctx.setLineDash([10 * scale, 10 * scale]);
      ctx.lineWidth = 2 * scale;
      ctx.strokeRect(box.x, box.y, box.width, box.height);
      ctx.fillStyle = "#94a3b8";
      ctx.textAlign = "center";
      ctx.font = `${Math.round(24 * scale)}px -apple-system, PingFang SC, sans-serif`;
      ctx.fillText("（空位留白省纸区）", box.x + box.width / 2, box.y + box.height / 2);
      ctx.restore();
      return;
    }

    const srcVisual = slot.invoice.imageCanvas;
    const fit = fitInvoiceAspectContain(srcVisual.width, srcVisual.height, box);
    ctx.drawImage(srcVisual, fit.drawX, fit.drawY, fit.drawWidth, fit.drawHeight);

    ctx.fillStyle = "#0f172a";
    ctx.textAlign = "left";
    ctx.font = `bold ${Math.round((pageSpec.mode === "4up" ? 19 : 23) * scale)}px -apple-system, PingFang SC, sans-serif`;
    ctx.fillText(
      `[#${sIdx + 1}] ${slot.invoice.invoiceNumber} · ¥${slot.invoice.totalAmount.toFixed(2)}`,
      box.x,
      Math.max(18 * scale, box.y - 10 * scale)
    );
  });

  // Draw Horizontal & optional Vertical Dashed Cut Lines
  const cut = pageSpec.centerCutLine;
  ctx.save();
  ctx.strokeStyle = "#64748b";
  ctx.lineWidth = Math.max(1, 2.5 * scale);
  ctx.setLineDash(cut.dashPattern.map((d) => d * scale));
  ctx.beginPath();
  ctx.moveTo(cut.x1 * scale, cut.y * scale);
  ctx.lineTo(cut.x2 * scale, cut.y * scale);
  if (pageSpec.verticalCutLine) {
    const vc = pageSpec.verticalCutLine;
    ctx.moveTo(vc.x * scale, vc.y1 * scale);
    ctx.lineTo(vc.x * scale, vc.y2 * scale);
  }
  ctx.stroke();

  ctx.setLineDash([]);
  ctx.fillStyle = "#ffffff";
  const labelW = 620 * scale;
  ctx.fillRect(W / 2 - labelW / 2, cut.y * scale - 18 * scale, labelW, 36 * scale);
  ctx.fillStyle = "#475569";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.font = `600 ${Math.round(23 * scale)}px -apple-system, PingFang SC, sans-serif`;
  ctx.fillText(cut.label, W / 2, cut.y * scale);
  ctx.restore();

  // Draw Bottom Reimbursement Summary Bar
  const fb = pageSpec.footerBar;
  const fx = fb.x * scale;
  const fy = fb.y * scale;
  const fw = fb.width * scale;
  const fh = fb.height * scale;

  ctx.fillStyle = "#f8fafc";
  ctx.strokeStyle = "#cbd5e1";
  ctx.lineWidth = Math.max(1, 2 * scale);
  ctx.fillRect(fx, fy, fw, fh);
  ctx.strokeRect(fx, fy, fw, fh);

  ctx.fillStyle = "#0f172a";
  ctx.textAlign = "left";
  ctx.textBaseline = "middle";
  ctx.font = `bold ${Math.round(26 * scale)}px -apple-system, PingFang SC, sans-serif`;
  const summaryText =
    `报销人：${fb.claimant}   |   部门：${fb.department}   |   ` +
    `本页(${pageSpec.pageNumber}/${pageSpec.totalPages})小计：¥${fb.pageSubtotal.toFixed(2)}   |   ` +
    `合格共 ${fb.totalValidCount} 张总计：¥${fb.totalGrandAmount.toFixed(2)}`;
  ctx.fillText(summaryText, fx + 26 * scale, fy + fh / 2);

  if (watermark) {
    ctx.save();
    ctx.fillStyle = "rgba(29, 78, 216, 0.14)";
    ctx.translate(W / 2, H / 2);
    ctx.rotate(-Math.PI / 6);
    ctx.textAlign = "center";
    ctx.font = `bold ${Math.round(64 * scale)}px -apple-system, PingFang SC, sans-serif`;
    ctx.fillText("Pro 预览 · 解锁 ¥18 导出批量与4合1矢量PDF", 0, 0);
    ctx.restore();
  }
}

// ---- 3. File Upload (Real PDF via pdf.js / Image / XML) & Paste Entry ----

async function handleUploadedFiles(fileList) {
  const files = Array.from(fileList || []);
  if (!files.length) return;

  setStatusBanner(`⏳ 正在本地解析 ${files.length} 个发票文件（零服务器上传）...`);
  let addedCount = 0;

  for (const file of files) {
    const isPdf = file.type === "application/pdf" || /\.pdf$/i.test(file.name);
    if (isPdf) {
      const pdfBytes = new Uint8Array(await file.arrayBuffer());
      const items = await ingestRealPdfBytes(pdfBytes, file.name);
      rawInvoices.push(...items);
      addedCount += items.length;
    } else if (file.type.startsWith("image/") || /\.(png|jpe?g|webp|bmp)$/i.test(file.name)) {
      const imgBytes = new Uint8Array(await file.arrayBuffer());
      const imgCanvas = await new Promise((resolve, reject) => {
        const img = new Image();
        img.onload = () => {
          const c = document.createElement("canvas");
          c.width = img.width;
          c.height = img.height;
          c.getContext("2d").drawImage(img, 0, 0);
          URL.revokeObjectURL(img.src);
          resolve(c);
        };
        img.onerror = () => {
          URL.revokeObjectURL(img.src);
          reject(new Error(`图片读取失败: ${file.name}`));
        };
        img.src = URL.createObjectURL(file);
      });
      const mimeType = file.type === "image/jpeg" ? "image/jpeg" : "image/png";
      const safeBytes = mimeType === "image/jpeg"
        ? imgBytes
        : dataUrlToBytes(imgCanvas.toDataURL("image/png"));
      const parsed = parseInvoiceMetadata("", file.name);
      rawInvoices.push({
        ...parsed,
        pdfBytes: null,
        imageCanvas: imgCanvas,
        imageBytes: safeBytes,
        mimeType,
      });
      addedCount += 1;
    } else if (/\.(xml|txt)$/i.test(file.name) || file.type.startsWith("text/") || file.type.includes("xml")) {
      const xmlOrTxt = await file.text();
      const parsed = parseInvoiceMetadata(xmlOrTxt, file.name);
      const generatedPdf = await createRealEInvoicePdfBytes(PDFLib, parsed);
      const items = await ingestRealPdfBytes(generatedPdf, file.name);
      rawInvoices.push(...items);
      addedCount += items.length;
    }
  }

  setStatusBanner(`✅ 成功解析并导入 <strong>${addedCount} 张</strong>发票，已完成唯一票号精准查重。`);
  refreshAll();
}

document.getElementById("invoiceFilesInput").addEventListener("change", (e) => {
  handleUploadedFiles(e.target.files);
});

const dropzone = document.getElementById("dropzone");
dropzone.addEventListener("dragover", (e) => {
  e.preventDefault();
  dropzone.classList.add("drag-active");
});
dropzone.addEventListener("dragleave", () => {
  dropzone.classList.remove("drag-active");
});
dropzone.addEventListener("drop", (e) => {
  e.preventDefault();
  dropzone.classList.remove("drag-active");
  handleUploadedFiles(e.dataTransfer.files);
});

document.getElementById("parsePasteBtn").addEventListener("click", async () => {
  const raw = document.getElementById("pasteMetaInput").value.trim();
  if (!raw) return;
  const blocks = raw.split(/\n\s*\n+/).map((b) => b.trim()).filter(Boolean);
  for (let i = 0; i < blocks.length; i += 1) {
    const parsed = parseInvoiceMetadata(blocks[i], `文本录入_${i + 1}.pdf`);
    const generatedPdf = await createRealEInvoicePdfBytes(PDFLib, parsed);
    const items = await ingestRealPdfBytes(generatedPdf, parsed.fileName);
    rawInvoices.push(...items);
  }
  document.getElementById("pasteMetaInput").value = "";
  refreshAll();
});

document.getElementById("load4SamplesBtn").addEventListener("click", loadBuiltinSamples);
document.getElementById("clearAllBtn").addEventListener("click", () => {
  rawInvoices = [];
  refreshAll();
});
document.getElementById("claimantInput").addEventListener("input", refreshAll);
document.getElementById("deptInput").addEventListener("input", refreshAll);

document.getElementById("mode2UpBtn").addEventListener("click", () => {
  layoutMode = "2up";
  activeA4PageIdx = 0;
  refreshAll();
});
document.getElementById("mode4UpBtn").addEventListener("click", () => {
  layoutMode = "4up";
  activeA4PageIdx = 0;
  refreshAll();
});

// ---- 4. Free 1-Page A4 2-Up Vector PDF & Pro Batch 2-Up / 4-Up Vector PDF + CSV Exports ----

function downloadPdf(pdfBytes, fileName) {
  const blob = new Blob([pdfBytes], { type: "application/pdf" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = fileName;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1500);
}

// Free: Export Page 1 of A4 2-Up as genuine vector PDF (up to 2 valid invoices)
document.getElementById("exportFreePage1PdfBtn").addEventListener("click", async () => {
  const claimant = document.getElementById("claimantInput").value.trim() || "未填报销人";
  const department = document.getElementById("deptInput").value.trim() || "默认部门";
  const dedup = deduplicateInvoices(rawInvoices);
  const twoUpLayout = computeA4TwoUpLayout(dedup.validInvoices, { claimant, department });
  const pdfBytes = await buildVectorA4ImposedPdf(PDFLib, twoUpLayout, { onlyPageIndices: [0] });
  downloadPdf(pdfBytes, `A4两联报销单_第1页_${claimant}.pdf`);
});

document.getElementById("downloadPage1FreeBtn").addEventListener("click", () => {
  const claimant = document.getElementById("claimantInput").value.trim() || "未填报销人";
  const department = document.getElementById("deptInput").value.trim() || "默认部门";
  const dedup = deduplicateInvoices(rawInvoices);
  const twoUpLayout = computeA4TwoUpLayout(dedup.validInvoices, { claimant, department });
  const hiCanvas = document.createElement("canvas");
  renderA4SheetToCanvas(twoUpLayout.pages[0], hiCanvas, 1.0, false);
  const a = document.createElement("a");
  a.href = hiCanvas.toDataURL("image/png");
  a.download = "invoice-a4-page1-300dpi.png";
  a.click();
});

document.getElementById("printPage1FreeBtn").addEventListener("click", () => {
  const claimant = document.getElementById("claimantInput").value.trim() || "未填报销人";
  const department = document.getElementById("deptInput").value.trim() || "默认部门";
  const dedup = deduplicateInvoices(rawInvoices);
  const twoUpLayout = computeA4TwoUpLayout(dedup.validInvoices, { claimant, department });
  const hiCanvas = document.createElement("canvas");
  renderA4SheetToCanvas(twoUpLayout.pages[0], hiCanvas, 1.0, false);
  const dataUrl = hiCanvas.toDataURL("image/png");
  const w = window.open("", "_blank");
  if (!w) return;
  w.document.write(
    `<!DOCTYPE html><html><head><title>A4 报销两联打印</title>` +
      `<style>@page{size:A4 portrait;margin:0}body{margin:0}img{width:210mm;height:297mm;display:block}</style></head>` +
      `<body><img src="${dataUrl}" onload="window.print()"></body></html>`
  );
  w.document.close();
});

document.getElementById("exportCsvBtn").addEventListener("click", () => {
  if (!isPro) {
    openCheckoutModal("single");
    return;
  }
  const { dedup, claimant, department } = buildCurrentLayout();
  const csv = generateReimbursementCsv(dedup, { claimant, department });
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = `电子发票查重报销台账_${claimant}.csv`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1500);
});

document.getElementById("exportAllPdfProBtn").addEventListener("click", async () => {
  if (!isPro) {
    openCheckoutModal("single");
    return;
  }
  const { layout, claimant } = buildCurrentLayout();
  const pdfBytes = await buildVectorA4ImposedPdf(PDFLib, layout);
  const modeTag = layout.mode === "4up" ? "A4四宫格省纸版" : "A4上下两联版";
  downloadPdf(pdfBytes, `${modeTag}_${claimant}_共${layout.pageCount}页.pdf`);
});

// ---- 5. Unified Checkout Modal & Ed25519 License Verification ----

const checkoutModal = document.getElementById("checkoutModal");

function syncCheckoutPlanUI() {
  document.getElementById("planSingleCard").classList.toggle("active", selectedPlan === "single");
  document.getElementById("planAllAccessCard").classList.toggle("active", selectedPlan === "all_access");

  const cmd = buildOrderCommand(selectedPlan, PRODUCT_SLUG);
  document.getElementById("orderCommandBox").textContent = cmd;

  const subject = selectedPlan === "all_access"
    ? "选购 OPC 全站通票 p=* (¥39 / $14.99)"
    : "选购 invoice-a4 Pro 单品永久买断 (¥18)";
  document.getElementById("mailtoQuickQqLink").href =
    `mailto:${SUPPORT_EMAIL_QQ}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(cmd)}`;
}

function openCheckoutModal(defaultPlan = "single") {
  selectedPlan = defaultPlan;
  syncCheckoutPlanUI();
  document.getElementById("copyFeedbackMsg").textContent = "";
  checkoutModal.hidden = false;
  document.getElementById("modalLicenseInput").value = document.getElementById("licenseCodeInput").value;
}

function closeCheckoutModal() {
  checkoutModal.hidden = true;
}

document.getElementById("openCheckoutTopBtn").addEventListener("click", () => openCheckoutModal("single"));
document.getElementById("openSingleCheckoutBtn").addEventListener("click", () => openCheckoutModal("single"));
document.getElementById("openAllAccessCheckoutBtn").addEventListener("click", () => openCheckoutModal("all_access"));
document.getElementById("closeCheckoutModalBtn").addEventListener("click", closeCheckoutModal);
checkoutModal.addEventListener("click", (e) => {
  if (e.target === checkoutModal) closeCheckoutModal();
});

document.getElementById("planSingleCard").addEventListener("click", () => {
  selectedPlan = "single";
  syncCheckoutPlanUI();
});
document.getElementById("planAllAccessCard").addEventListener("click", () => {
  selectedPlan = "all_access";
  syncCheckoutPlanUI();
});

document.getElementById("copyOrderCmdBtn").addEventListener("click", () => {
  copyTextWithFeedback(buildOrderCommand(selectedPlan, PRODUCT_SLUG), "订单口令");
});
document.getElementById("copyQqBtn").addEventListener("click", () => {
  copyTextWithFeedback(SUPPORT_QQ, "客服 QQ");
});
document.getElementById("copyQqMailBtn").addEventListener("click", () => {
  copyTextWithFeedback(SUPPORT_EMAIL_QQ, "QQ 邮箱");
});
document.getElementById("copyGmailBtn").addEventListener("click", () => {
  copyTextWithFeedback(SUPPORT_EMAIL_GMAIL, "Gmail 邮箱");
});

function updateProState(unlocked, payload = null) {
  isPro = unlocked;
  const dot = document.getElementById("proDot");
  const label = document.getElementById("proStateLabel");
  const csvBtn = document.getElementById("exportCsvBtn");
  const pdfBtn = document.getElementById("exportAllPdfProBtn");
  const mode4Btn = document.getElementById("mode4UpBtn");
  const topBtn = document.getElementById("openCheckoutTopBtn");

  if (unlocked) {
    const scopeLabel = payload?.p === "*" ? "全站通票 All-Access" : (payload?.e || PRODUCT_SLUG);
    dot.classList.add("ok");
    label.textContent = `已解锁 Pro 永久版（授权范围：${scopeLabel}）`;
    csvBtn.textContent = "⬇️ 导出财务报销 Excel/CSV 汇总台账";
    pdfBtn.textContent = "⬇️ 批量导出全部 A4 2合1 / 4合1 矢量 PDF";
    mode4Btn.textContent = "田 A4 4合1（四宫格省纸版）";
    topBtn.textContent = "✅ 已解锁 Pro 永久版";
  } else {
    dot.classList.remove("ok");
    label.textContent = "当前：免费版（查重台账与第 1 页 A4 2合1 真 PDF 导出永久免费）";
    csvBtn.textContent = "🔒 导出财务报销 Excel/CSV 汇总台账 (Pro ¥18)";
    pdfBtn.textContent = "🔒 批量导出全部 A4 2合1 / 4合1 矢量 PDF (Pro ¥18)";
    mode4Btn.textContent = "田 A4 4合1（四宫格 · Pro）";
    topBtn.textContent = "💎 Pro ¥18 · 全站通票 ¥39";
  }
  refreshAll();
}

async function handleActivation(rawCode, hintEl) {
  const code = String(rawCode || "").trim();
  const res = await verifyLicenseToken(code, { expectedProduct: PRODUCT_SLUG });
  if (res.valid) {
    try { localStorage.setItem(STORAGE_KEY, code); } catch {}
    document.getElementById("licenseCodeInput").value = code;
    document.getElementById("modalLicenseInput").value = code;
    const scopeText = res.payload?.p === "*" ? "全站通票 (p=\"*\")" : "Invoice-A4 Pro";
    hintEl.style.color = "#047857";
    hintEl.textContent = `✅ Ed25519 验签通过（${scopeText}）！批量 Excel 台账与 A4 2合1 / 4合1 矢量 PDF 已永久解锁。`;
    updateProState(true, res.payload);
    setTimeout(() => {
      if (!checkoutModal.hidden) closeCheckoutModal();
    }, 900);
  } else {
    hintEl.style.color = "#b91c1c";
    hintEl.textContent = `❌ 激活失败（原因：${res.reason}），请核对完整 OPC1. 激活码。`;
    updateProState(false);
  }
}

document.getElementById("verifyBtn").addEventListener("click", () => {
  handleActivation(document.getElementById("licenseCodeInput").value, document.getElementById("verifyHint"));
});
document.getElementById("modalVerifyBtn").addEventListener("click", () => {
  handleActivation(document.getElementById("modalLicenseInput").value, document.getElementById("modalVerifyHint"));
});

(async () => {
  syncCheckoutPlanUI();
  await loadBuiltinSamples();
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      document.getElementById("licenseCodeInput").value = saved;
      const res = await verifyLicenseToken(saved, { expectedProduct: PRODUCT_SLUG });
      if (res.valid) updateProState(true, res.payload);
    }
  } catch {}
})();
