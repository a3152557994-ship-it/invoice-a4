import test from "node:test";
import assert from "node:assert/strict";
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import * as PDFLib from "../docs/vendor/pdf-lib.esm.min.js";
import * as pdfjsLib from "../docs/vendor/pdf.min.mjs";

import {
  PUBLIC_SPKI_BASE64,
  PRODUCT_SLUG,
  ALL_ACCESS_PRICE_LABEL,
  A4_300DPI,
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
} from "../src/invoice-engine.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");

pdfjsLib.GlobalWorkerOptions.workerSrc = new URL("../docs/vendor/pdf.worker.min.mjs", import.meta.url).toString();
const CMAP_URL = path.join(ROOT, "docs", "vendor", "cmaps") + "/";

function toBase64Url(buf) {
  return Buffer.from(buf)
    .toString("base64")
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/, "");
}

function signTestToken(payloadObj, privateKey) {
  const payloadB64 = toBase64Url(Buffer.from(JSON.stringify(payloadObj), "utf8"));
  const sig = crypto.sign(null, Buffer.from(`OPC1.${payloadB64}`, "utf8"), privateKey);
  return `OPC1.${payloadB64}.${toBase64Url(sig)}`;
}

test("src/invoice-engine.mjs and docs/invoice-engine.js stay byte-identical, legacy synthetic canvas & UTF-8 PDF hack are completely removed", () => {
  const srcBytes = fs.readFileSync(path.join(ROOT, "src", "invoice-engine.mjs"), "utf8");
  const docsBytes = fs.readFileSync(path.join(ROOT, "docs", "invoice-engine.js"), "utf8");
  assert.equal(srcBytes, docsBytes);
  assert.equal(PUBLIC_SPKI_BASE64, "MCowBQYDK2VwAyEAP5NCVP7CT0tgaGLSGMe4r87SjYRWTM6gN6igBZYSXys=");
  assert.equal(PRODUCT_SLUG, "invoice-a4");
  assert.equal(ALL_ACCESS_PRICE_LABEL, "¥39 / $14.99");

  const appJs = fs.readFileSync(path.join(ROOT, "docs", "app.js"), "utf8");
  const html = fs.readFileSync(path.join(ROOT, "docs", "index.html"), "utf8");

  // Hard requirement: fake synthetic canvas & UTF-8 binary PDF decoding must NOT exist!
  const bannedFnName = "createSynthetic" + "InvoiceCanvas";
  assert.equal(appJs.includes(bannedFnName), false, "Fake synthetic invoice canvas must be removed");
  assert.equal(srcBytes.includes(bannedFnName), false, "Fake synthetic invoice canvas must not exist in engine");
  assert.equal(appJs.includes('new TextDecoder("utf-8"'), false, "Raw UTF-8 PDF TextDecoder hack must be removed");

  // Verify 100% free open-access UI & studio backend contacts
  assert.equal(html.includes("OPC1."), false);
  assert.ok(appJs.includes("let isPro = true;"));
  assert.ok(html.includes("数创引擎工作室"));
  assert.ok(html.includes("3152557994@qq.com"));
  assert.equal(html.includes("168"), false);
  assert.equal(html.includes("$49"), false);
  assert.ok(buildOrderCommand("all_access").includes("¥39 / $14.99"));

  // Check total docs/ size < 20MB
  let totalBytes = 0;
  function sumDir(dir) {
    for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, ent.name);
      if (ent.isDirectory()) sumDir(full);
      else totalBytes += fs.statSync(full).size;
    }
  }
  sumDir(path.join(ROOT, "docs"));
  assert.ok(totalBytes < 20 * 1024 * 1024, `Expected docs/ < 20MB, got ${totalBytes}`);
});

test("True PDF Engine: generates real e-invoice PDFs with pdf-lib, extracts 20-digit numbers & amounts via pdf.js, deduplicates, and exports valid 2-up & 4-up A4 PDFs", async () => {
  // 1. Generate 5 real electronic invoice PDFs using pdf-lib (including same-amount distinct ride & 1 true duplicate + 2 additional invoices -> 4 unique valid invoices!)
  const specs = [
    ...BUILTIN_INVOICE_SAMPLES,
    {
      fileName: "高铁客票数电票_26112000000991234505_553.00.pdf",
      invoiceTitle: "电子发票（铁路电子客票）",
      invoiceNumber: "26112000000991234505",
      issueDate: "2026年11月16日",
      buyerName: "上海瀚海数字科技有限公司",
      sellerName: "中国铁路上海局集团有限公司",
      itemName: "*运输服务*铁路客运",
      preTaxAmount: 507.34,
      taxAmount: 45.66,
      totalAmount: 553.0,
      totalAmountCn: "伍佰伍拾叁圆整",
    },
  ];

  const extractedList = [];
  for (const spec of specs) {
    const pdfBytes = await createRealEInvoicePdfBytes(PDFLib, spec);
    assert.equal(Buffer.from(pdfBytes.subarray(0, 5)).toString("ascii"), "%PDF-");
    const parsedFromPdf = await extractInvoicesFromPdfBytes(pdfjsLib, pdfBytes, spec.fileName, {
      cMapUrl: CMAP_URL,
    });
    assert.equal(parsedFromPdf.length, 1);
    extractedList.push(parsedFromPdf[0]);
  }

  // 2. Verify pdf.js extracted exact 20-digit invoice numbers, dates, totals, buyer & seller names
  assert.equal(extractedList[0].invoiceNumber, "26312000000108523911");
  assert.equal(extractedList[0].totalAmount, 38.0);
  assert.equal(extractedList[0].issueDate, "2026-11-10");
  assert.ok(extractedList[0].buyerName.includes("上海瀚海数字科技有限公司"));
  assert.ok(extractedList[0].sellerName.includes("北京小桔新能源汽车科技有限公司"));

  assert.equal(extractedList[4].invoiceNumber, "26112000000991234505");
  assert.equal(extractedList[4].totalAmount, 553.0);

  // 3. Verify deduplication: 5 input PDFs -> 4 unique valid invoices (38 + 38 + 426 + 553 = 1055.00), 1 duplicate intercepted (38.00)
  const dedup = deduplicateInvoices(extractedList);
  assert.equal(dedup.summary.validCount, 4);
  assert.equal(dedup.summary.duplicateCount, 1);
  assert.equal(dedup.summary.totalValidAmount, 1055.0);
  assert.equal(dedup.summary.duplicateInterceptedAmount, 38.0);
  assert.equal(dedup.items[0].sameAmountDistinctNumber, true);
  assert.equal(dedup.items[1].sameAmountDistinctNumber, true);
  assert.equal(dedup.items[2].isDuplicate, true);

  // 4. Verify A4 2-up (上下两联) PDF imposition: 4 valid invoices -> 2 standard A4 pages (595.28 x 841.89 pt)
  const twoUpLayout = computeA4TwoUpLayout(dedup.validInvoices, {
    claimant: "林知远",
    department: "研发部",
  });
  assert.equal(twoUpLayout.pageCount, 2);
  const twoUpPdfBytes = await buildVectorA4ImposedPdf(PDFLib, twoUpLayout);
  assert.equal(Buffer.from(twoUpPdfBytes.subarray(0, 5)).toString("ascii"), "%PDF-");

  const loaded2Up = await PDFLib.PDFDocument.load(twoUpPdfBytes);
  assert.equal(loaded2Up.getPageCount(), 2);
  assert.ok(Math.abs(loaded2Up.getPage(0).getSize().width - A4_300DPI.ptWidth) < 0.05);
  assert.ok(Math.abs(loaded2Up.getPage(0).getSize().height - A4_300DPI.ptHeight) < 0.05);

  // Verify Free Page-1 A4 2-up PDF export produces 1 valid A4 page
  const freePage1Pdf = await buildVectorA4ImposedPdf(PDFLib, twoUpLayout, { onlyPageIndices: [0] });
  const loadedFree = await PDFLib.PDFDocument.load(freePage1Pdf);
  assert.equal(loadedFree.getPageCount(), 1);

  // 5. Verify A4 4-up (四宫格省纸版) PDF imposition: 4 valid invoices -> 1 standard A4 page!
  // And with 5 valid invoices -> 2 standard A4 pages!
  const fourUp1Page = computeA4FourUpLayout(dedup.validInvoices, {
    claimant: "林知远",
    department: "研发部",
  });
  assert.equal(fourUp1Page.pageCount, 1);
  assert.equal(fourUp1Page.pages[0].slots.length, 4);
  assert.ok(fourUp1Page.pages[0].verticalCutLine);

  const fourUpPdfBytes = await buildVectorA4ImposedPdf(PDFLib, fourUp1Page);
  assert.equal(Buffer.from(fourUpPdfBytes.subarray(0, 5)).toString("ascii"), "%PDF-");
  const loaded4Up = await PDFLib.PDFDocument.load(fourUpPdfBytes);
  assert.equal(loaded4Up.getPageCount(), 1);
  assert.ok(Math.abs(loaded4Up.getPage(0).getSize().width - 595.28) < 0.05);
  assert.ok(Math.abs(loaded4Up.getPage(0).getSize().height - 841.89) < 0.05);

  // Re-open the 4-up A4 PDF with pdf.js to confirm all 4 embedded vector invoice numbers remain sharp & extractable!
  const pdfjs4Up = await pdfjsLib.getDocument({ data: fourUpPdfBytes.slice(), cMapUrl: CMAP_URL, cMapPacked: true }).promise;
  const page1Text = (await (await pdfjs4Up.getPage(1)).getTextContent()).items.map((i) => i.str).join(" ");
  assert.ok(page1Text.includes("26312000000108523911"));
  assert.ok(page1Text.includes("26312000000108599402"));
  assert.ok(page1Text.includes("26442000000291847560"));
  assert.ok(page1Text.includes("26112000000991234505"));
});

test("Extracts 8-digit classic VAT e-invoice metadata, generates BOM CSV, and computes non-overlapping slots", () => {
  const classic8 = parseInvoiceMetadata(
    "增值税电子普通发票\n发票代码：031002300111\n发票号码：89421056\n开票日期：2026-11-09\n项目名称：*餐饮服务*餐费\n税额：¥6.00\n价税合计（小写）￥106.00\n销售方名称：上海星巴克咖啡经营有限公司"
  );
  assert.equal(classic8.invoiceCode, "031002300111");
  assert.equal(classic8.invoiceNumber, "89421056");
  assert.equal(classic8.totalAmount, 106.0);
  assert.equal(classic8.category, "餐饮招待");

  const dedup = deduplicateInvoices([classic8]);
  const csv = generateReimbursementCsv(dedup, { claimant: "林知远", department: "研发部" });
  assert.equal(csv.charCodeAt(0), 0xfeff);
  assert.ok(csv.includes("106.00"));

  const layout = computeA4TwoUpLayout(dedup.validInvoices);
  const p1 = layout.pages[0];
  assert.ok(p1.slots[0].y + p1.slots[0].height < p1.centerCutLine.y);
  assert.ok(p1.centerCutLine.y < p1.slots[1].y);
  assert.ok(p1.slots[1].y + p1.slots[1].height <= p1.footerBar.y);

  const fit = fitInvoiceAspectContain(1280, 820, p1.slots[0]);
  assert.ok(fit.drawWidth <= p1.slots[0].width);
  assert.ok(fit.drawHeight <= p1.slots[0].height);
});

test("OPC1 Ed25519 license verification validates invoice-a4 AND p='*' All-Access tokens", async () => {
  const fakePayload = toBase64Url(Buffer.from(JSON.stringify({ v: 1, p: "invoice-a4", exp: 0 }), "utf8"));
  const bad = await verifyLicenseToken(`OPC1.${fakePayload}.${toBase64Url(Buffer.alloc(64, 5))}`);
  assert.equal(bad.valid, false);
  assert.equal(bad.reason, "BAD_SIGNATURE");

  const { publicKey, privateKey } = crypto.generateKeyPairSync("ed25519");
  const testSpkiB64 = publicKey.export({ format: "der", type: "spki" }).toString("base64");
  const nowSec = 1794900000;

  const valid = signTestToken({ v: 1, p: "invoice-a4", e: "finance@corp.cn", exp: 0 }, privateKey);
  const ok = await verifyLicenseToken(valid, { publicSpkiBase64: testSpkiB64, nowSec });
  assert.equal(ok.valid, true);

  const allAccess = signTestToken({ v: 1, p: "*", e: "vip@corp.cn", exp: 0 }, privateKey);
  const okAll = await verifyLicenseToken(allAccess, { publicSpkiBase64: testSpkiB64, nowSec });
  assert.equal(okAll.valid, true);
  assert.equal(okAll.payload.p, "*");

  const wrong = signTestToken({ v: 1, p: "seal-pdf", exp: 0 }, privateKey);
  const wrongRes = await verifyLicenseToken(wrong, { publicSpkiBase64: testSpkiB64, nowSec });
  assert.equal(wrongRes.valid, false);
  assert.equal(wrongRes.reason, "PRODUCT_MISMATCH");

  const expired = signTestToken({ v: 1, p: "invoice-a4", exp: nowSec - 120 }, privateKey);
  const expRes = await verifyLicenseToken(expired, { publicSpkiBase64: testSpkiB64, nowSec });
  assert.equal(expRes.valid, false);
  assert.equal(expRes.reason, "EXPIRED");
});

test("Repository contains zero local path or private key leaks", () => {
  function walk(dir) {
    for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
      if (ent.name === ".git" || ent.name === "node_modules") continue;
      const full = path.join(dir, ent.name);
      if (ent.isDirectory()) walk(full);
      else if (/\.(mjs|js|json|html|css|md|txt|xml)$/i.test(ent.name)) {
        const text = fs.readFileSync(full, "utf8");
        assert.equal(text.includes("/Users/" + "wang"), false, `Path leak in ${full}`);
        assert.equal(text.includes("BEGIN " + "PRIVATE KEY"), false, `Private key leak in ${full}`);
      }
    }
  }
  walk(ROOT);
});
