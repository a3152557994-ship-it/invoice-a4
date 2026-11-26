/**
 * Invoice-A4 — Zero-Login Local Electronic Invoice Exact Deduplication Ledger & True Vector A4 2-Up / 4-Up PDF Engine
 * Works identically in Node.js (ESM) and modern browsers (<script type="module">).
 * Powered by local pdf.js (text extraction + 300DPI preview) and pdf-lib (lossless vector embedPdf imposition).
 */

export const PUBLIC_SPKI_BASE64 = "MCowBQYDK2VwAyEAP5NCVP7CT0tgaGLSGMe4r87SjYRWTM6gN6igBZYSXys=";
export const PRODUCT_SLUG = "invoice-a4";
export const SINGLE_PRICE_LABEL = "¥18";
export const ALL_ACCESS_PRICE_LABEL = "¥39 / $14.99";
export const SUPPORT_QQ = "3152557994";
export const SUPPORT_EMAIL_QQ = "3152557994@qq.com";
export const SUPPORT_EMAIL_GMAIL = "a3152557994@gmail.com";

export const A4_300DPI = {
  width: 2480,
  height: 3508,
  ptWidth: 595.28,
  ptHeight: 841.89,
};

export function buildOrderCommand(plan = "single", slug = PRODUCT_SLUG) {
  if (plan === "all_access") {
    return `【OPC全站通票订单】选购 p="*" 全站通票 (${ALL_ACCESS_PRICE_LABEL})，当前入口：${slug}，请发送通用 OPC1. 离线激活码。`;
  }
  return `【单品买断订单】选购 ${slug} Pro 永久买断版 (${SINGLE_PRICE_LABEL})，请发送 ${slug} 专属 OPC1. 离线激活码。`;
}

// ---- Built-in 4 Realistic Electronic Invoice Specs (Generated as Real Vector PDFs via pdf-lib) ----
export const BUILTIN_INVOICE_SAMPLES = [
  {
    id: "sample-didi-day1",
    fileName: "滴滴出行数电票_26312000000108523911_38.00.pdf",
    invoiceTitle: "电子发票（普通发票）",
    invoiceNumber: "26312000000108523911",
    issueDate: "2026年11月10日",
    buyerName: "上海瀚海数字科技有限公司",
    buyerTaxId: "91310115MA1K88990X",
    sellerName: "北京小桔新能源汽车科技有限公司",
    sellerTaxId: "91110108MA0199223B",
    itemName: "*运输服务*客运服务费",
    preTaxAmount: 36.89,
    taxAmount: 1.11,
    totalAmount: 38.0,
    totalAmountCn: "叁拾捌圆整",
    remark: "虹桥火车站-张江高科园区通勤",
    rawText: [
      "电子发票（普通发票）",
      "发票号码：26312000000108523911",
      "开票日期：2026年11月10日",
      "购买方信息 名称：上海瀚海数字科技有限公司 统一社会信用代码/纳税人识别号：91310115MA1K88990X",
      "销售方信息 名称：北京小桔新能源汽车科技有限公司 统一社会信用代码/纳税人识别号：91110108MA0199223B",
      "项目名称：*运输服务*客运服务费",
      "合计 金额：¥36.89 税额：¥1.11",
      "价税合计（大写）：叁拾捌圆整 （小写）¥38.00",
      "备注：虹桥火车站—张江高科园区通勤",
    ].join("\n"),
  },
  {
    id: "sample-didi-day2-same-amount",
    fileName: "滴滴出行数电票_26312000000108599402_38.00.pdf",
    invoiceTitle: "电子发票（普通发票）",
    invoiceNumber: "26312000000108599402",
    issueDate: "2026年11月11日",
    buyerName: "上海瀚海数字科技有限公司",
    buyerTaxId: "91310115MA1K88990X",
    sellerName: "北京小桔新能源汽车科技有限公司",
    sellerTaxId: "91110108MA0199223B",
    itemName: "*运输服务*客运服务费",
    preTaxAmount: 36.89,
    taxAmount: 1.11,
    totalAmount: 38.0,
    totalAmountCn: "叁拾捌圆整",
    remark: "次日同路线打车（同金额异票号·正常放行）",
    rawText: [
      "电子发票（普通发票）",
      "发票号码：26312000000108599402",
      "开票日期：2026年11月11日",
      "购买方信息 名称：上海瀚海数字科技有限公司 统一社会信用代码/纳税人识别号：91310115MA1K88990X",
      "销售方信息 名称：北京小桔新能源汽车科技有限公司 统一社会信用代码/纳税人识别号：91110108MA0199223B",
      "项目名称：*运输服务*客运服务费",
      "合计 金额：¥36.89 税额：¥1.11",
      "价税合计（大写）：叁拾捌圆整 （小写）¥38.00",
      "备注：次日同路线打车（同金额 ¥38.00 但唯一发票号不同，绝不误判重复！）",
    ].join("\n"),
  },
  {
    id: "sample-didi-true-duplicate",
    fileName: "微信卡包重复导出_26312000000108523911.pdf",
    invoiceTitle: "电子发票（普通发票）",
    invoiceNumber: "26312000000108523911",
    issueDate: "2026年11月10日",
    buyerName: "上海瀚海数字科技有限公司",
    buyerTaxId: "91310115MA1K88990X",
    sellerName: "北京小桔新能源汽车科技有限公司",
    sellerTaxId: "91110108MA0199223B",
    itemName: "*运输服务*客运服务费",
    preTaxAmount: 36.89,
    taxAmount: 1.11,
    totalAmount: 38.0,
    totalAmountCn: "叁拾捌圆整",
    remark: "邮箱与微信卡包重复导入同一张票（自动拦截）",
    rawText: [
      "电子发票（普通发票）",
      "发票号码：26312000000108523911",
      "开票日期：2026年11月10日",
      "购买方信息 名称：上海瀚海数字科技有限公司 统一社会信用代码/纳税人识别号：91310115MA1K88990X",
      "销售方信息 名称：北京小桔新能源汽车科技有限公司 统一社会信用代码/纳税人识别号：91110108MA0199223B",
      "项目名称：*运输服务*客运服务费",
      "合计 金额：¥36.89 税额：¥1.11",
      "价税合计（大写）：叁拾捌圆整 （小写）¥38.00",
      "备注：邮箱与微信卡包重复拖入的同一张发票（真重复必拦截）",
    ].join("\n"),
  },
  {
    id: "sample-hotel-trip",
    fileName: "华住全季差旅住宿票_26442000000291847560_426.00.pdf",
    invoiceTitle: "电子发票（增值税专用发票）",
    invoiceNumber: "26442000000291847560",
    issueDate: "2026年11月14日",
    buyerName: "上海瀚海数字科技有限公司",
    buyerTaxId: "91310115MA1K88990X",
    sellerName: "深圳华住酒店管理有限公司",
    sellerTaxId: "91440300MA5F11228U",
    itemName: "*住宿服务*差旅住宿费",
    preTaxAmount: 401.89,
    taxAmount: 24.11,
    totalAmount: 426.0,
    totalAmountCn: "肆佰贰拾陆圆整",
    remark: "深圳客户拜访出差住宿1晚",
    rawText: [
      "电子发票（增值税专用发票）",
      "发票号码：26442000000291847560",
      "开票日期：2026年11月14日",
      "购买方信息 名称：上海瀚海数字科技有限公司 统一社会信用代码/纳税人识别号：91310115MA1K88990X",
      "销售方信息 名称：深圳华住酒店管理有限公司 统一社会信用代码/纳税人识别号：91440300MA5F11228U",
      "项目名称：*住宿服务*差旅住宿费",
      "合计 金额：¥401.89 税额：¥24.11",
      "价税合计（大写）：肆佰贰拾陆圆整 （小写）¥426.00",
      "备注：深圳客户拜访出差 1 晚",
    ].join("\n"),
  },
];

// ---- Base64 & Pure-JS Ed25519 Fallback + WebCrypto Verifier ----

function base64ToBytes(b64) {
  const clean = String(b64).replace(/\s+/g, "");
  const bin = atob(clean);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i += 1) out[i] = bin.charCodeAt(i);
  return out;
}

export function base64UrlToBytes(b64url) {
  const norm = String(b64url).replace(/-/g, "+").replace(/_/g, "/");
  const pad = (4 - (norm.length % 4)) % 4;
  return base64ToBytes(norm + "=".repeat(pad));
}

const SHA512_K = [
  0x428a2f98d728ae22n, 0x7137449123ef65cdn, 0xb5c0fbcfec4d3b2fn, 0xe9b5dba58189dbbcn,
  0x3956c25bf348b538n, 0x59f111f1b605d019n, 0x923f82a4af194f9bn, 0xab1c5ed5da6d8118n,
  0xd807aa98a3030242n, 0x12835b0145706fben, 0x243185be4ee4b28cn, 0x550c7dc3d5ffb4e2n,
  0x72be5d74f27b896fn, 0x80deb1fe3b1696b1n, 0x9bdc06a725c71235n, 0xc19bf174cf692694n,
  0xe49b69c19ef14ad2n, 0xefbe4786384f25e3n, 0x0fc19dc68b8cd5b5n, 0x240ca1cc77ac9c65n,
  0x2de92c6f592b0275n, 0x4a7484aa6ea6e483n, 0x5cb0a9dcbd41fbd4n, 0x76f988da831153b5n,
  0x983e5152ee66dfabn, 0xa831c66d2db43210n, 0xb00327c898fb213fn, 0xbf597fc7beef0ee4n,
  0xc6e00bf33da88fc2n, 0xd5a79147930aa725n, 0x06ca6351e003826fn, 0x142929670a0e6e70n,
  0x27b70a8546d22ffcn, 0x2e1b21385c26c926n, 0x4d2c6dfc5ac42aedn, 0x53380d139d95b3dfn,
  0x650a73548baf63den, 0x766a0abb3c77b2a8n, 0x81c2c92e47edaee6n, 0x92722c851482353bn,
  0xa2bfe8a14cf10364n, 0xa81a664bbc423001n, 0xc24b8b70d0f89791n, 0xc76c51a30654be30n,
  0xd192e819d6ef5218n, 0xd69906245565a910n, 0xf40e35855771202an, 0x106aa07032bbd1b8n,
  0x19a4c116b8d2d0c8n, 0x1e376c085141ab53n, 0x2748774cdf8eeb99n, 0x34b0bcb5e19b48a8n,
  0x391c0cb3c5c95a63n, 0x4ed8aa4ae3418acbn, 0x5b9cca4f7763e373n, 0x682e6ff3d6b2b8a3n,
  0x748f82ee5defb2fcn, 0x78a5636f43172f60n, 0x84c87814a1f0ab72n, 0x8cc702081a6439ecn,
  0x90befffa23631e28n, 0xa4506cebde82bde9n, 0xbef9a3f7b2c67915n, 0xc67178f2e372532bn,
  0xca273eceea26619cn, 0xd186b8c721c0c207n, 0xeada7dd6cde0eb1en, 0xf57d4f7fee6ed178n,
  0x06f067aa72176fban, 0x0a637dc5a2c898a6n, 0x113f9804bef90daen, 0x1b710b35131c471bn,
  0x28db77f523047d84n, 0x32caab7b40c72493n, 0x3c9ebe0a15c9bebcn, 0x431d67c49c100d4cn,
  0x4cc5d4becb3e42b6n, 0x597f299cfc657e2an, 0x5fcb6fab3ad6faecn, 0x6c44198c4a475817n,
];
const MASK64 = 0xffffffffffffffffn;
const ED_P = (1n << 255n) - 19n;
const ED_L = (1n << 252n) + 27742317777372353535851937790883648493n;
function rotr64(x, n) { return ((x >> n) | (x << (64n - n))) & MASK64; }
function sha512(msgBytes) {
  const H = [
    0x6a09e667f3bcc908n, 0xbb67ae8584caa73bn, 0x3c6ef372fe94f82bn, 0xa54ff53a5f1d36f1n,
    0x510e527fade682d1n, 0x9b05688c2b3e6c1fn, 0x1f83d9abfb41bd6bn, 0x5be0cd19137e2179n,
  ];
  const len = msgBytes.length;
  const bitLen = BigInt(len) * 8n;
  const padLen = ((112 - ((len + 1) % 128)) + 128) % 128;
  const total = len + 1 + padLen + 16;
  const buf = new Uint8Array(total);
  buf.set(msgBytes, 0);
  buf[len] = 0x80;
  for (let i = 0; i < 8; i += 1) buf[total - 1 - i] = Number((bitLen >> BigInt(i * 8)) & 0xffn);
  const w = new Array(80);
  for (let offset = 0; offset < total; offset += 128) {
    for (let t = 0; t < 16; t += 1) {
      const idx = offset + t * 8;
      w[t] =
        (BigInt(buf[idx]) << 56n) | (BigInt(buf[idx + 1]) << 48n) |
        (BigInt(buf[idx + 2]) << 40n) | (BigInt(buf[idx + 3]) << 32n) |
        (BigInt(buf[idx + 4]) << 24n) | (BigInt(buf[idx + 5]) << 16n) |
        (BigInt(buf[idx + 6]) << 8n) | BigInt(buf[idx + 7]);
    }
    for (let t = 16; t < 80; t += 1) {
      const s0 = rotr64(w[t - 15], 1n) ^ rotr64(w[t - 15], 8n) ^ (w[t - 15] >> 7n);
      const s1 = rotr64(w[t - 2], 19n) ^ rotr64(w[t - 2], 61n) ^ (w[t - 2] >> 6n);
      w[t] = (w[t - 16] + s0 + w[t - 7] + s1) & MASK64;
    }
    let [a, b, c, d, e, f, g, h] = H;
    for (let t = 0; t < 80; t += 1) {
      const S1 = rotr64(e, 14n) ^ rotr64(e, 18n) ^ rotr64(e, 41n);
      const ch = (e & f) ^ ((~e & MASK64) & g);
      const temp1 = (h + S1 + ch + SHA512_K[t] + w[t]) & MASK64;
      const S0 = rotr64(a, 28n) ^ rotr64(a, 34n) ^ rotr64(a, 39n);
      const maj = (a & b) ^ (a & c) ^ (b & c);
      const temp2 = (S0 + maj) & MASK64;
      h = g; g = f; f = e; e = (d + temp1) & MASK64;
      d = c; c = b; b = a; a = (temp1 + temp2) & MASK64;
    }
    H[0] = (H[0] + a) & MASK64; H[1] = (H[1] + b) & MASK64;
    H[2] = (H[2] + c) & MASK64; H[3] = (H[3] + d) & MASK64;
    H[4] = (H[4] + e) & MASK64; H[5] = (H[5] + f) & MASK64;
    H[6] = (H[6] + g) & MASK64; H[7] = (H[7] + h) & MASK64;
  }
  const out = new Uint8Array(64);
  for (let j = 0; j < 8; j += 1) {
    for (let k = 0; k < 8; k += 1) out[j * 8 + (7 - k)] = Number((H[j] >> BigInt(k * 8)) & 0xffn);
  }
  return out;
}
function modP(a) { const r = a % ED_P; return r >= 0n ? r : r + ED_P; }
function modPow(base, exp, mod) {
  let result = 1n, b = base % mod, e = exp;
  while (e > 0n) { if (e & 1n) result = (result * b) % mod; b = (b * b) % mod; e >>= 1n; }
  return result;
}
const ED_D = modP(-121665n * modPow(121666n, ED_P - 2n, ED_P));
function leBytesToBigInt(bytes) {
  let x = 0n;
  for (let i = bytes.length - 1; i >= 0; i -= 1) x = (x << 8n) | BigInt(bytes[i]);
  return x;
}
function decodeEdPoint(bytes) {
  if (bytes.length !== 32) return null;
  const copy = new Uint8Array(bytes);
  const xSign = (copy[31] >> 7) & 1;
  copy[31] &= 0x7f;
  const y = leBytesToBigInt(copy);
  if (y >= ED_P) return null;
  const y2 = modP(y * y);
  const u = modP(y2 - 1n);
  const v = modP(ED_D * y2 + 1n);
  const v3 = modP(v * v * v);
  const v7 = modP(v3 * v3 * v);
  let x = modP(modP(u * v3) * modPow(modP(u * v7), (ED_P - 5n) / 8n, ED_P));
  const vx2 = modP(v * modP(x * x));
  if (vx2 === u) { /* ok */ }
  else if (vx2 === modP(-u)) x = modP(x * modPow(2n, (ED_P - 1n) / 4n, ED_P));
  else return null;
  if (x === 0n && xSign === 1) return null;
  if (Number(x & 1n) !== xSign) x = ED_P - x;
  return [x, y, 1n, modP(x * y)];
}
function edAdd(P, Q) {
  const [X1, Y1, Z1, T1] = P;
  const [X2, Y2, Z2, T2] = Q;
  const A = modP((Y1 - X1) * (Y2 - X2));
  const B = modP((Y1 + X1) * (Y2 + X2));
  const C = modP(T1 * 2n * ED_D * T2);
  const D = modP(Z1 * 2n * Z2);
  const E = modP(B - A), F = modP(D - C), G = modP(D + C), H = modP(B + A);
  return [modP(E * F), modP(G * H), modP(F * G), modP(E * H)];
}
function edScalarMul(P, scalar) {
  let R = [0n, 1n, 1n, 0n], Q = P, s = scalar;
  while (s > 0n) { if (s & 1n) R = edAdd(R, Q); Q = edAdd(Q, Q); s >>= 1n; }
  return R;
}
const ED_BASE = (() => {
  const enc = new Uint8Array(32);
  let y = modP(4n * modPow(5n, ED_P - 2n, ED_P));
  for (let i = 0; i < 32; i += 1) { enc[i] = Number(y & 0xffn); y >>= 8n; }
  return decodeEdPoint(enc);
})();
function verifyEd25519Pure(sigBytes, msgBytes, rawPub32) {
  if (!sigBytes || sigBytes.length !== 64 || !rawPub32 || rawPub32.length !== 32) return false;
  const RBytes = sigBytes.subarray(0, 32), SBytes = sigBytes.subarray(32, 64);
  const s = leBytesToBigInt(SBytes);
  if (s >= ED_L) return false;
  const R = decodeEdPoint(RBytes), A = decodeEdPoint(rawPub32);
  if (!R || !A) return false;
  const hInput = new Uint8Array(64 + msgBytes.length);
  hInput.set(RBytes, 0); hInput.set(rawPub32, 32); hInput.set(msgBytes, 64);
  const h = leBytesToBigInt(sha512(hInput)) % ED_L;
  const left = edScalarMul(ED_BASE, s), right = edAdd(R, edScalarMul(A, h));
  return (
    modP(left[0] * right[2] - right[0] * left[2]) === 0n &&
    modP(left[1] * right[2] - right[1] * left[2]) === 0n
  );
}

export async function verifyLicenseToken(token, options = {}) {
  const {
    expectedProduct = PRODUCT_SLUG,
    publicSpkiBase64 = PUBLIC_SPKI_BASE64,
    nowSec = Math.floor(Date.now() / 1000),
  } = options;

  if (typeof token !== "string" || !token.trim()) {
    return { valid: false, reason: "EMPTY_TOKEN" };
  }
  const parts = token.trim().split(".");
  if (parts.length !== 3 || parts[0] !== "OPC1" || !parts[1] || !parts[2]) {
    return { valid: false, reason: "BAD_FORMAT" };
  }

  try {
    const [, payloadB64, sigB64] = parts;
    const spkiBytes = base64ToBytes(publicSpkiBase64);
    const sigBytes = base64UrlToBytes(sigB64);
    const signedBytes = new TextEncoder().encode(`OPC1.${payloadB64}`);

    let verified = false;
    const subtle = globalThis.crypto?.subtle;
    if (subtle && typeof subtle.importKey === "function") {
      try {
        const key = await subtle.importKey("spki", spkiBytes, { name: "Ed25519" }, false, ["verify"]);
        verified = Boolean(await subtle.verify("Ed25519", key, sigBytes, signedBytes));
      } catch {
        const rawPub = spkiBytes.length === 44 ? spkiBytes.subarray(12, 44) : spkiBytes;
        verified = verifyEd25519Pure(sigBytes, signedBytes, rawPub);
      }
    } else {
      const rawPub = spkiBytes.length === 44 ? spkiBytes.subarray(12, 44) : spkiBytes;
      verified = verifyEd25519Pure(sigBytes, signedBytes, rawPub);
    }

    if (!verified) return { valid: false, reason: "BAD_SIGNATURE" };
    const payload = JSON.parse(new TextDecoder().decode(base64UrlToBytes(payloadB64)));
    const prod = payload.p ?? payload.product ?? payload.slug;
    if (expectedProduct && prod !== expectedProduct && prod !== "*") {
      return { valid: false, reason: "PRODUCT_MISMATCH", payload };
    }
    if (typeof payload.exp === "number" && payload.exp > 0 && nowSec > payload.exp) {
      return { valid: false, reason: "EXPIRED", payload };
    }
    return { valid: true, payload, token: token.trim() };
  } catch (err) {
    return { valid: false, reason: "VERIFY_ERROR", message: err?.message };
  }
}

// ---- 1. Electronic Invoice Metadata Parser + Spatial pdf.js Text Extractor ----

export function inferExpenseCategory(itemName = "", sellerName = "") {
  const combined = `${itemName} ${sellerName}`;
  if (/运输|客运|出行|打车|滴滴|高铁|铁路|航空|机票|通行费|加油/.test(combined)) return "交通出行";
  if (/住宿|酒店|宾馆|华住|如家|万豪|民宿/.test(combined)) return "差旅住宿";
  if (/餐饮|餐费|咖啡|饮品|食品/.test(combined)) return "餐饮招待";
  if (/软件|信息技术|云|技术服务|网络|电信|宽带/.test(combined)) return "技术与通讯";
  if (/办公|文具|耗材|设备|图书|印刷/.test(combined)) return "办公采购";
  return "其他业务费";
}

function roundMoney(n) {
  const num = Number(n);
  if (!Number.isFinite(num)) return 0;
  return Math.round(num * 100) / 100;
}

/**
 * Reconstruct clean reading-order & spatial left/right zone text from `pdf.js` `page.getTextContent().items`.
 * Handles split single-glyph CJK labels ("发" "票" "号" "码") and side-by-side Buyer (left) / Seller (right) columns.
 */
export function reconstructPdfInvoiceText(items = [], pageWidthPt = 595.28) {
  const validItems = items
    .filter((it) => it && typeof it.str === "string" && it.str.trim().length > 0)
    .map((it) => {
      const tr = Array.isArray(it.transform) ? it.transform : [1, 0, 0, 1, 0, 0];
      return {
        str: it.str,
        x: Number(tr[4] || 0),
        y: Number(tr[5] || 0),
        w: Number(it.width || 0),
        h: Math.abs(Number(tr[0] || it.height || 10)),
      };
    });

  if (validItems.length === 0) return "";

  // Group into horizontal rows by PDF y coordinate (tolerance 4.5pt), top-to-bottom
  validItems.sort((a, b) => (Math.abs(b.y - a.y) > 4.5 ? b.y - a.y : a.x - b.x));
  const rows = [];
  for (const item of validItems) {
    const lastRow = rows[rows.length - 1];
    if (lastRow && Math.abs(lastRow.y - item.y) <= 4.5) {
      lastRow.items.push(item);
    } else {
      rows.push({ y: item.y, items: [item] });
    }
  }

  const lines = [];
  const leftZoneLines = [];
  const rightZoneLines = [];
  const midX = pageWidthPt * 0.48;

  for (const row of rows) {
    row.items.sort((a, b) => a.x - b.x);
    let lineStr = "";
    let prevEnd = null;
    for (const it of row.items) {
      if (prevEnd !== null) {
        const gap = it.x - prevEnd;
        // Join tightly spaced CJK glyphs cleanly; insert space across wider column jumps
        if (gap > Math.max(8, it.h * 0.85)) {
          lineStr += "  ";
        }
      }
      lineStr += it.str;
      prevEnd = it.x + (it.w > 0 ? it.w : it.str.length * it.h * 0.6);
    }
    lines.push(lineStr);

    const leftText = row.items.filter((i) => i.x < midX).map((i) => i.str).join("");
    const rightText = row.items.filter((i) => i.x >= midX).map((i) => i.str).join("");
    if (/名\s*称\s*[:：]/.test(leftText)) leftZoneLines.push(`购买方${leftText}`);
    if (/名\s*称\s*[:：]/.test(rightText)) rightZoneLines.push(`销售方${rightText}`);
  }

  return [...leftZoneLines, ...rightZoneLines, ...lines].join("\n");
}

/**
 * Extract structured electronic invoice metadata from PDF text content, XML, or filename.
 */
export function parseInvoiceMetadata(rawText = "", fileName = "") {
  const text = `${String(rawText || "")}\n${String(fileName || "")}`;

  // 1. Invoice Number: prioritize 20-digit all-digital e-invoice (数电票), then classic 8-digit VAT number
  let invoiceNumber = "";
  let invoiceCode = "";

  const labeled20 = /发\s*票\s*号\s*码\s*[:：]?\s*(\d{20})\b/.exec(text);
  const any20 = /(?:^|[^\d])(\d{20})(?!\d)/.exec(text);
  const labeled8 = /发\s*票\s*号\s*码\s*[:：]?\s*(\d{8})\b/.exec(text);
  const xmlNum = /<(?:InvoiceNumber|Fphm|fphm)>\s*(\d{8,20})\s*<\//i.exec(text);

  if (labeled20) {
    invoiceNumber = labeled20[1];
  } else if (xmlNum) {
    invoiceNumber = xmlNum[1];
  } else if (any20) {
    invoiceNumber = any20[1];
  } else if (labeled8) {
    invoiceNumber = labeled8[1];
  } else {
    const fn8 = /(?:^|[_\-\s])(\d{8})(?:[_\-.\s]|$)/.exec(fileName);
    if (fn8) invoiceNumber = fn8[1];
  }

  const codeMatch = /发\s*票\s*代\s*码\s*[:：]?\s*(\d{10,12})\b/.exec(text);
  if (codeMatch) invoiceCode = codeMatch[1];

  // 2. Issue Date -> YYYY-MM-DD
  let issueDate = "";
  const dateCn = /(\d{4})\s*年\s*(\d{1,2})\s*月\s*(\d{1,2})\s*日/.exec(text);
  const dateIso = /(?:开\s*票\s*日\s*期\s*[:：]?\s*)?(20\d{2})[-/.](\d{1,2})[-/.](\d{1,2})/.exec(text);
  if (dateCn) {
    issueDate = `${dateCn[1]}-${dateCn[2].padStart(2, "0")}-${dateCn[3].padStart(2, "0")}`;
  } else if (dateIso) {
    issueDate = `${dateIso[1]}-${dateIso[2].padStart(2, "0")}-${dateIso[3].padStart(2, "0")}`;
  }

  // 3. Total Amount (价税合计小写), Pre-Tax Amount, Tax Amount
  let totalAmount = 0;
  let preTaxAmount = 0;
  let taxAmount = 0;

  const totalLabeled =
    /价\s*税\s*合\s*计[\s\S]{0,60}?(?:（\s*小\s*写\s*）|\(\s*小\s*写\s*\)|小\s*写)\s*[¥￥]?\s*([0-9]+(?:\.[0-9]{1,2})?)/i.exec(text) ||
    /（\s*小\s*写\s*）\s*[¥￥]?\s*([0-9]+(?:\.[0-9]{1,2})?)/i.exec(text) ||
    /<(?:TotalTax-IncludedAmount|Jshj|TotalAmount)>\s*([0-9]+(?:\.[0-9]{1,2})?)\s*<\//i.exec(text);

  if (totalLabeled) {
    totalAmount = roundMoney(totalLabeled[1]);
  } else {
    const yenMatches = Array.from(text.matchAll(/[¥￥]\s*([0-9]+(?:\.[0-9]{1,2})?)/g)).map((m) =>
      roundMoney(m[1])
    );
    if (yenMatches.length > 0) {
      totalAmount = Math.max(...yenMatches);
    } else {
      const fnAmt = /[_\-](\d+\.\d{2})(?:[_\-.]|$)/.exec(fileName);
      if (fnAmt) totalAmount = roundMoney(fnAmt[1]);
    }
  }

  const taxLabeled =
    /合\s*计[\s\S]{0,48}?金\s*额\s*[:：]?\s*[¥￥]?\s*([0-9]+(?:\.[0-9]{1,2})?)[\s\S]{0,30}?税\s*额\s*[:：]?\s*[¥￥]?\s*([0-9]+(?:\.[0-9]{1,2})?)/i.exec(
      text
    );
  if (taxLabeled) {
    preTaxAmount = roundMoney(taxLabeled[1]);
    taxAmount = roundMoney(taxLabeled[2]);
  } else {
    const singleTax = /税\s*额(?:合\s*计)?\s*[:：]?\s*[¥￥]?\s*([0-9]+(?:\.[0-9]{1,2})?)/.exec(text);
    if (singleTax) taxAmount = roundMoney(singleTax[1]);
    preTaxAmount = totalAmount >= taxAmount ? roundMoney(totalAmount - taxAmount) : totalAmount;
  }

  // 4. Buyer & Seller Names
  let buyerName = "";
  let sellerName = "";

  const buyerMatch =
    /购\s*买\s*方\s*名\s*称\s*[:：]\s*([^\s\n\r统一纳税销售]+)/.exec(text) ||
    /购\s*买\s*方(?:信\s*息)?[\s\S]{0,42}?名\s*称\s*[:：]\s*([^\s\n统一纳税销售]+)/.exec(text);
  if (buyerMatch) buyerName = buyerMatch[1].trim();

  const sellerMatch =
    /销\s*售\s*方\s*名\s*称\s*[:：]\s*([^\s\n\r统一纳税]+)/.exec(text) ||
    /销\s*售\s*方(?:信\s*息)?[\s\S]{0,42}?名\s*称\s*[:：]\s*([^\s\n统一纳税]+)/.exec(text);
  if (sellerMatch) sellerName = sellerMatch[1].trim();

  // 5. Item Detail (*大类*明细)
  let itemName = "";
  const starItem = /(\*[^*\n]{1,20}\*[^\s\n¥￥0-9]{1,28})/.exec(text);
  const labeledItem = /项\s*目\s*名\s*称\s*[:：]\s*([^\s\n\r]+)/.exec(text);
  if (labeledItem) itemName = labeledItem[1].trim();
  else if (starItem) itemName = starItem[1].trim();

  const category = inferExpenseCategory(itemName, sellerName);
  const invoiceType = invoiceNumber.length === 20
    ? "数电票(20位)"
    : invoiceNumber.length === 8
      ? "增值税电票(8位)"
      : "手工/待核票据";

  return {
    invoiceNumber,
    invoiceCode,
    invoiceType,
    issueDate: issueDate || new Date().toISOString().slice(0, 10),
    buyerName: buyerName || "（待补充购买方）",
    sellerName: sellerName || "（待补充销售方）",
    itemName: itemName || "*现代服务*业务费",
    category,
    preTaxAmount,
    taxAmount,
    totalAmount,
    fileName: fileName || "",
  };
}

/**
 * Use real `pdf.js` `page.getTextContent()` to parse all pages of an electronic invoice `.pdf` binary.
 */
export async function extractInvoicesFromPdfBytes(pdfjsLib, pdfBytes, fileName = "invoice.pdf", options = {}) {
  const docParams = {
    data: pdfBytes.slice(),
    useSystemFonts: true,
  };
  if (options.cMapUrl) {
    docParams.cMapUrl = options.cMapUrl;
    docParams.cMapPacked = true;
  }
  const pdfDoc = await pdfjsLib.getDocument(docParams).promise;
  const extracted = [];

  for (let p = 1; p <= pdfDoc.numPages; p += 1) {
    const page = await pdfDoc.getPage(p);
    const vp1 = page.getViewport({ scale: 1 });
    const tc = await page.getTextContent();
    const reconstructedText = reconstructPdfInvoiceText(tc.items, vp1.width);
    const pageLabelName = pdfDoc.numPages > 1 ? `${fileName}#P${p}` : fileName;
    const parsed = parseInvoiceMetadata(reconstructedText, pageLabelName);

    extracted.push({
      ...parsed,
      pdfBytes,
      pdfPageIndex: p - 1,
      ptWidth: vp1.width,
      ptHeight: vp1.height,
      extractedRawText: reconstructedText,
    });
  }
  return extracted;
}

// ---- 2. Exact Invoice-Number Deduplication Engine ----

export function buildCanonicalInvoiceKey(inv) {
  const num = String(inv.invoiceNumber || "").trim();
  const code = String(inv.invoiceCode || "").trim();
  if (!num) return null;
  return code ? `${code}-${num}` : num;
}

export function deduplicateInvoices(invoices = []) {
  const seenKeyToFirstIndex = new Map();
  const amountToValidKeys = new Map();

  const annotated = invoices.map((raw, index) => {
    const inv = {
      ...raw,
      totalAmount: roundMoney(raw.totalAmount),
      taxAmount: roundMoney(raw.taxAmount),
      preTaxAmount: roundMoney(raw.preTaxAmount ?? (Number(raw.totalAmount || 0) - Number(raw.taxAmount || 0))),
    };
    const key = buildCanonicalInvoiceKey(inv);

    if (key && seenKeyToFirstIndex.has(key)) {
      const firstIndex = seenKeyToFirstIndex.get(key);
      return {
        ...inv,
        index,
        canonicalKey: key,
        isDuplicate: true,
        status: "DUPLICATE",
        duplicateOfIndex: firstIndex,
        duplicateOfInvoiceNumber: invoices[firstIndex].invoiceNumber,
        sameAmountDistinctNumber: false,
        statusNote: `拦截重复：与第 ${firstIndex + 1} 张发票号 (${key}) 完全相同`,
      };
    }

    if (key) {
      seenKeyToFirstIndex.set(key, index);
      const amtKey = inv.totalAmount.toFixed(2);
      if (!amountToValidKeys.has(amtKey)) amountToValidKeys.set(amtKey, new Set());
      amountToValidKeys.get(amtKey).add(key);
    }

    return {
      ...inv,
      index,
      canonicalKey: key,
      isDuplicate: false,
      status: "VALID",
      duplicateOfIndex: null,
      duplicateOfInvoiceNumber: null,
      sameAmountDistinctNumber: false,
      statusNote: key ? "唯一票号核验通过" : "无票号手录项（请核对原件）",
    };
  });

  for (const item of annotated) {
    if (!item.isDuplicate && item.canonicalKey) {
      const distinctKeysAtSameAmount = amountToValidKeys.get(item.totalAmount.toFixed(2));
      if (distinctKeysAtSameAmount && distinctKeysAtSameAmount.size > 1) {
        item.sameAmountDistinctNumber = true;
        item.statusNote = "同金额异单号·正常放行";
      }
    }
  }

  const validInvoices = annotated.filter((x) => !x.isDuplicate);
  const duplicateInvoices = annotated.filter((x) => x.isDuplicate);

  const totalValidAmount = roundMoney(validInvoices.reduce((s, x) => s + x.totalAmount, 0));
  const totalValidTax = roundMoney(validInvoices.reduce((s, x) => s + x.taxAmount, 0));
  const totalValidPreTax = roundMoney(validInvoices.reduce((s, x) => s + x.preTaxAmount, 0));
  const duplicateInterceptedAmount = roundMoney(duplicateInvoices.reduce((s, x) => s + x.totalAmount, 0));

  return {
    items: annotated,
    validInvoices,
    duplicateInvoices,
    summary: {
      totalInputCount: annotated.length,
      validCount: validInvoices.length,
      duplicateCount: duplicateInvoices.length,
      totalValidPreTax,
      totalValidTax,
      totalValidAmount,
      duplicateInterceptedAmount,
    },
  };
}

// ---- 3. CSV / Excel Reimbursement Ledger Exporter ----

function csvEscape(val) {
  const s = String(val ?? "");
  if (/^\d{12,}$/.test(s)) {
    return `"\t${s}"`;
  }
  if (/[",\n\r]/.test(s)) {
    return `"${s.replace(/"/g, '""')}"`;
  }
  return s;
}

export function generateReimbursementCsv(dedupResult, meta = {}) {
  const claimant = meta.claimant || "未填报销人";
  const department = meta.department || "默认部门";
  const exportDate = meta.exportDate || new Date().toISOString().slice(0, 10);

  const lines = [];
  lines.push(
    [
      "序号",
      "查重状态",
      "发票唯一号码",
      "票种",
      "开票日期",
      "费用类别",
      "项目明细",
      "销售方名称",
      "购买方名称",
      "不含税金额(元)",
      "税额(元)",
      "价税合计(元)",
      "核验说明",
      "报销人",
      "所属部门",
    ]
      .map(csvEscape)
      .join(",")
  );

  dedupResult.items.forEach((item, i) => {
    lines.push(
      [
        i + 1,
        item.isDuplicate ? "重复已剔除" : "合格入账",
        item.invoiceNumber || "-",
        item.invoiceType || "",
        item.issueDate,
        item.category,
        item.itemName,
        item.sellerName,
        item.buyerName,
        item.isDuplicate ? "0.00" : item.preTaxAmount.toFixed(2),
        item.isDuplicate ? "0.00" : item.taxAmount.toFixed(2),
        item.isDuplicate ? "0.00" : item.totalAmount.toFixed(2),
        item.statusNote,
        claimant,
        department,
      ]
        .map(csvEscape)
        .join(",")
    );
  });

  lines.push("");
  lines.push(
    [
      "汇总合计",
      `有效 ${dedupResult.summary.validCount} 张 / 拦截重复 ${dedupResult.summary.duplicateCount} 张`,
      "",
      "",
      exportDate,
      "",
      "",
      "",
      "",
      dedupResult.summary.totalValidPreTax.toFixed(2),
      dedupResult.summary.totalValidTax.toFixed(2),
      dedupResult.summary.totalValidAmount.toFixed(2),
      `已防重止损 ¥${dedupResult.summary.duplicateInterceptedAmount.toFixed(2)}`,
      claimant,
      department,
    ]
      .map(csvEscape)
      .join(",")
  );

  return "\uFEFF" + lines.join("\r\n");
}

// ---- 4. Standard A4 300DPI 2-Up (上下两联) & 4-Up (四宫格省纸版) Layout Engine ----

export function fitInvoiceAspectContain(srcWidth, srcHeight, slotBox) {
  const sw = Math.max(1, Number(srcWidth));
  const sh = Math.max(1, Number(srcHeight));
  const scale = Math.min(slotBox.width / sw, slotBox.height / sh);
  const drawWidth = Math.round(sw * scale * 100) / 100;
  const drawHeight = Math.round(sh * scale * 100) / 100;
  const drawX = Math.round((slotBox.x + (slotBox.width - drawWidth) / 2) * 100) / 100;
  const drawY = Math.round((slotBox.y + (slotBox.height - drawHeight) / 2) * 100) / 100;
  return { drawX, drawY, drawWidth, drawHeight, scale };
}

export function computeA4TwoUpLayout(validInvoices = [], options = {}) {
  const pageWidth = Number(options.pageWidth ?? A4_300DPI.width);
  const pageHeight = Number(options.pageHeight ?? A4_300DPI.height);
  const marginX = Math.round(pageWidth * 0.048);
  const marginTop = Math.round(pageHeight * 0.032);
  const footerHeight = Math.round(pageHeight * 0.046);
  const marginBottom = Math.round(pageHeight * 0.026);

  const usableHeight = pageHeight - marginTop - footerHeight - marginBottom;
  const centerCutY = Math.round(marginTop + usableHeight / 2);
  const cutZoneHalfGap = Math.round(pageHeight * 0.014);

  const slotWidth = pageWidth - marginX * 2;
  const topSlot = {
    slotIndex: 0,
    position: "top",
    x: marginX,
    y: marginTop,
    width: slotWidth,
    height: centerCutY - cutZoneHalfGap - marginTop,
  };
  const bottomSlot = {
    slotIndex: 1,
    position: "bottom",
    x: marginX,
    y: centerCutY + cutZoneHalfGap,
    width: slotWidth,
    height: marginTop + usableHeight - (centerCutY + cutZoneHalfGap),
  };

  const footerBox = {
    x: marginX,
    y: pageHeight - marginBottom - footerHeight,
    width: slotWidth,
    height: footerHeight,
  };

  const totalGrandAmount = roundMoney(
    validInvoices.reduce((s, inv) => s + Number(inv.totalAmount || 0), 0)
  );

  const pageCount = Math.max(1, Math.ceil(validInvoices.length / 2));
  const pages = [];

  for (let p = 0; p < pageCount; p += 1) {
    const pair = validInvoices.slice(p * 2, p * 2 + 2);
    const pageSubtotal = roundMoney(pair.reduce((s, inv) => s + Number(inv.totalAmount || 0), 0));

    pages.push({
      mode: "2up",
      pageNumber: p + 1,
      totalPages: pageCount,
      pageWidth,
      pageHeight,
      centerCutLine: {
        x1: marginX,
        y: centerCutY,
        x2: pageWidth - marginX,
        dashPattern: [18, 14],
        label: "✂ 沿此虚线裁切 · A4 一页两联省纸装订线",
      },
      verticalCutLine: null,
      slots: [
        { ...topSlot, invoice: pair[0] || null },
        { ...bottomSlot, invoice: pair[1] || null },
      ],
      footerBar: {
        ...footerBox,
        claimant: options.claimant || "未填报销人",
        department: options.department || "默认部门",
        pageInvoiceCount: pair.length,
        pageSubtotal,
        totalValidCount: validInvoices.length,
        totalGrandAmount,
      },
    });
  }

  return {
    mode: "2up",
    dpi: 300,
    pageWidth,
    pageHeight,
    pageCount,
    totalValidCount: validInvoices.length,
    totalGrandAmount,
    pages,
  };
}

/**
 * Compute standard A4 300DPI (`2480 × 3508 px`) 4-up (`四宫格省纸版`, 2x2 grid) layout
 * with horizontal & vertical dashed cut lines and bottom reimbursement summary bar.
 */
export function computeA4FourUpLayout(validInvoices = [], options = {}) {
  const pageWidth = Number(options.pageWidth ?? A4_300DPI.width);
  const pageHeight = Number(options.pageHeight ?? A4_300DPI.height);
  const marginX = Math.round(pageWidth * 0.036);
  const marginTop = Math.round(pageHeight * 0.032);
  const footerHeight = Math.round(pageHeight * 0.046);
  const marginBottom = Math.round(pageHeight * 0.024);

  const usableWidth = pageWidth - marginX * 2;
  const usableHeight = pageHeight - marginTop - footerHeight - marginBottom;
  const centerCutX = Math.round(marginX + usableWidth / 2);
  const centerCutY = Math.round(marginTop + usableHeight / 2);
  const gapHalfX = Math.round(pageWidth * 0.013);
  const gapHalfY = Math.round(pageHeight * 0.014);

  const leftW = centerCutX - gapHalfX - marginX;
  const rightW = marginX + usableWidth - (centerCutX + gapHalfX);
  const topH = centerCutY - gapHalfY - marginTop;
  const botH = marginTop + usableHeight - (centerCutY + gapHalfY);

  const baseSlots = [
    { slotIndex: 0, position: "top-left", x: marginX, y: marginTop, width: leftW, height: topH },
    { slotIndex: 1, position: "top-right", x: centerCutX + gapHalfX, y: marginTop, width: rightW, height: topH },
    { slotIndex: 2, position: "bottom-left", x: marginX, y: centerCutY + gapHalfY, width: leftW, height: botH },
    { slotIndex: 3, position: "bottom-right", x: centerCutX + gapHalfX, y: centerCutY + gapHalfY, width: rightW, height: botH },
  ];

  const footerBox = {
    x: marginX,
    y: pageHeight - marginBottom - footerHeight,
    width: usableWidth,
    height: footerHeight,
  };

  const totalGrandAmount = roundMoney(
    validInvoices.reduce((s, inv) => s + Number(inv.totalAmount || 0), 0)
  );

  const pageCount = Math.max(1, Math.ceil(validInvoices.length / 4));
  const pages = [];

  for (let p = 0; p < pageCount; p += 1) {
    const quad = validInvoices.slice(p * 4, p * 4 + 4);
    const pageSubtotal = roundMoney(quad.reduce((s, inv) => s + Number(inv.totalAmount || 0), 0));

    pages.push({
      mode: "4up",
      pageNumber: p + 1,
      totalPages: pageCount,
      pageWidth,
      pageHeight,
      centerCutLine: {
        x1: marginX,
        y: centerCutY,
        x2: pageWidth - marginX,
        dashPattern: [16, 12],
        label: "✂ 四宫格横纵虚线裁切 · A4 一页四张省纸版",
      },
      verticalCutLine: {
        x: centerCutX,
        y1: marginTop,
        y2: marginTop + usableHeight,
        dashPattern: [16, 12],
      },
      slots: baseSlots.map((s, idx) => ({ ...s, invoice: quad[idx] || null })),
      footerBar: {
        ...footerBox,
        claimant: options.claimant || "未填报销人",
        department: options.department || "默认部门",
        pageInvoiceCount: quad.length,
        pageSubtotal,
        totalValidCount: validInvoices.length,
        totalGrandAmount,
      },
    });
  }

  return {
    mode: "4up",
    dpi: 300,
    pageWidth,
    pageHeight,
    pageCount,
    totalValidCount: validInvoices.length,
    totalGrandAmount,
    pages,
  };
}

// ---- 5. True Vector E-Invoice PDF Builder & Lossless A4 Vector `embedPdf` Imposition ----

function toUtf16BeHex(str) {
  let hex = "";
  for (let i = 0; i < str.length; i += 1) {
    hex += str.charCodeAt(i).toString(16).padStart(4, "0");
  }
  return hex.toUpperCase();
}

function registerStandardCjkFont(pdfDoc, pdfLib) {
  const ctx = pdfDoc.context;
  const cidSystemInfo = ctx.obj({
    Registry: pdfLib.PDFString.of("Adobe"),
    Ordering: pdfLib.PDFString.of("GB1"),
    Supplement: 5,
  });
  const fontDescriptor = ctx.obj({
    Type: "FontDescriptor",
    FontName: "STSong-Light",
    Flags: 4,
    FontBBox: [-250, -143, 1000, 857],
    ItalicAngle: 0,
    Ascent: 857,
    Descent: -143,
    CapHeight: 857,
    StemV: 80,
  });
  const fontDescRef = ctx.register(fontDescriptor);
  const cidFont = ctx.obj({
    Type: "Font",
    Subtype: "CIDFontType0",
    BaseFont: "STSong-Light",
    CIDSystemInfo: cidSystemInfo,
    FontDescriptor: fontDescRef,
    DW: 1000,
    W: [1, 95, 500],
  });
  const cidFontRef = ctx.register(cidFont);
  const toUnicodeCmap = [
    "/CIDInit /ProcSet findresource begin",
    "12 dict begin",
    "begincmap",
    "/CIDSystemInfo << /Registry (Adobe) /Ordering (UCS) /Supplement 0 >> def",
    "/CMapName /Adobe-Identity-UCS def",
    "/CMapType 2 def",
    "1 begincodespacerange",
    "<0000> <FFFF>",
    "endcodespacerange",
    "1 beginbfrange",
    "<0000> <FFFF> <0000>",
    "endbfrange",
    "endcmap",
    "CMapName currentdict /CMap defineresource pop",
    "end",
    "end",
  ].join("\n");
  const toUnicodeRef = ctx.register(ctx.flateStream(toUnicodeCmap));

  const type0Font = ctx.obj({
    Type: "Font",
    Subtype: "Type0",
    BaseFont: "STSong-Light-UniGB-UTF16-H",
    Encoding: "UniGB-UTF16-H",
    DescendantFonts: [cidFontRef],
    ToUnicode: toUnicodeRef,
  });
  return ctx.register(type0Font);
}

function attachCjkFontToPage(page, pdfDoc, pdfLib, cjkRef) {
  const existingRes = page.node.Resources();
  if (existingRes) {
    let fontDict = existingRes.lookup(pdfLib.PDFName.of("Font"));
    if (!fontDict) {
      fontDict = pdfDoc.context.obj({});
      existingRes.set(pdfLib.PDFName.of("Font"), fontDict);
    }
    fontDict.set(pdfLib.PDFName.of("F_CJK"), cjkRef);
  } else {
    page.node.set(pdfLib.PDFName.of("Resources"), pdfDoc.context.obj({ Font: { F_CJK: cjkRef } }));
  }
}

/**
 * Create a genuine vector Chinese Electronic Invoice `.pdf` (595.28 × 396.85 pt) with vector red table,
 * tax bureau oval supervisory seal, seller special seal, QR matrix, and selectable CJK text.
 */
export async function createRealEInvoicePdfBytes(pdfLib, spec = {}) {
  const doc = await pdfLib.PDFDocument.create();
  const cjkRef = registerStandardCjkFont(doc, pdfLib);
  const W = 595.28;
  const H = 396.85;
  const page = doc.addPage([W, H]);

  const red = pdfLib.rgb(0.73, 0.11, 0.11);
  const sealRed = pdfLib.rgb(0.82, 0.12, 0.12);
  const dark = pdfLib.rgb(0.08, 0.11, 0.16);

  // Vector outer grid & dividers
  page.drawRectangle({ x: 24, y: 36, width: W - 48, height: 282, borderColor: red, borderWidth: 1.4 });
  for (const lineY of [258, 126, 92]) {
    page.drawLine({ start: { x: 24, y: lineY }, end: { x: W - 24, y: lineY }, thickness: 1, color: red });
  }
  page.drawLine({ start: { x: 297, y: 258 }, end: { x: 297, y: 318 }, thickness: 1, color: red });

  // Header twin underlines
  page.drawLine({ start: { x: 195, y: 344 }, end: { x: 400, y: 344 }, thickness: 1.1, color: red });
  page.drawLine({ start: { x: 195, y: 340 }, end: { x: 400, y: 340 }, thickness: 1.1, color: red });

  // Tax bureau oval supervisory red stamp (center header)
  page.drawEllipse({ x: 297.6, y: 355, xScale: 52, yScale: 20, borderColor: sealRed, borderWidth: 1.6, opacity: 0.78 });
  page.drawEllipse({ x: 297.6, y: 355, xScale: 48, yScale: 16.5, borderColor: sealRed, borderWidth: 0.7, opacity: 0.78 });

  // Seller invoice special stamp (bottom-right)
  page.drawEllipse({ x: 485, y: 64, xScale: 48, yScale: 30, borderColor: sealRed, borderWidth: 1.6, opacity: 0.82 });

  // Top-left verification QR finder pattern
  page.drawRectangle({ x: 30, y: 334, width: 42, height: 42, borderColor: dark, borderWidth: 1.2 });
  page.drawRectangle({ x: 34, y: 362, width: 10, height: 10, color: dark });
  page.drawRectangle({ x: 58, y: 362, width: 10, height: 10, color: dark });
  page.drawRectangle({ x: 34, y: 338, width: 10, height: 10, color: dark });
  page.drawRectangle({ x: 47, y: 350, width: 8, height: 8, color: dark });

  attachCjkFontToPage(page, doc, pdfLib, cjkRef);

  const title = spec.invoiceTitle || "电子发票（普通发票）";
  const invNum = spec.invoiceNumber || "26312000000108523911";
  const invCode = spec.invoiceCode || "";
  const issueDate = spec.issueDate || "2026年11月10日";
  const buyerName = spec.buyerName || "上海瀚海数字科技有限公司";
  const buyerTaxId = spec.buyerTaxId || "91310115MA1K88990X";
  const sellerName = spec.sellerName || "北京小桔新能源汽车科技有限公司";
  const sellerTaxId = spec.sellerTaxId || "91110108MA0199223B";
  const itemName = spec.itemName || "*现代服务*业务费";
  const totalAmt = roundMoney(spec.totalAmount ?? 38.0);
  const taxAmt = roundMoney(spec.taxAmount ?? 1.11);
  const preTaxAmt = roundMoney(spec.preTaxAmount ?? (totalAmt - taxAmt));
  const totalCn = spec.totalAmountCn || "叁拾捌圆整";
  const remark = spec.remark || "数电票真矢量原件";

  const textRows = [
    [0.73, 0.11, 0.11, 208, 352, 16, title],
    [0.82, 0.12, 0.12, 260, 362, 6.5, "全国统一发票监制章"],
    [0.10, 0.14, 0.20, 392, 366, 8.8, `发票号码：${invNum}`],
    [0.10, 0.14, 0.20, 392, 351, 8.8, `开票日期：${issueDate}`],
    ...(invCode ? [[0.10, 0.14, 0.20, 392, 336, 8.5, `发票代码：${invCode}`]] : []),
    [0.73, 0.11, 0.11, 32, 298, 9.5, "购买方信息"],
    [0.08, 0.11, 0.16, 32, 281, 9.2, `名称：${buyerName}`],
    [0.30, 0.35, 0.42, 32, 266, 8.2, `纳税人识别号：${buyerTaxId}`],
    [0.73, 0.11, 0.11, 305, 298, 9.5, "销售方信息"],
    [0.08, 0.11, 0.16, 305, 281, 9.2, `名称：${sellerName}`],
    [0.30, 0.35, 0.42, 305, 266, 8.2, `纳税人识别号：${sellerTaxId}`],
    [0.73, 0.11, 0.11, 34, 238, 9.2, "项目名称"],
    [0.73, 0.11, 0.11, 350, 238, 9.2, "金额"],
    [0.73, 0.11, 0.11, 475, 238, 9.2, "税额"],
    [0.08, 0.11, 0.16, 34, 212, 10.2, itemName],
    [0.08, 0.11, 0.16, 350, 212, 10.2, `¥${preTaxAmt.toFixed(2)}`],
    [0.08, 0.11, 0.16, 475, 212, 10.2, `¥${taxAmt.toFixed(2)}`],
    [0.08, 0.11, 0.16, 34, 136, 9.5, `合计  金额：¥${preTaxAmt.toFixed(2)}   税额：¥${taxAmt.toFixed(2)}`],
    [0.73, 0.11, 0.11, 34, 104, 10.2, `价税合计（大写）：${totalCn}`],
    [0.08, 0.11, 0.16, 370, 104, 11.5, `（小写）¥${totalAmt.toFixed(2)}`],
    [0.30, 0.35, 0.42, 34, 68, 8.6, `备注：${remark}`],
    [0.82, 0.12, 0.12, 456, 61, 8.2, "发票专用章"],
  ];

  let ops = "q\n";
  for (const [r, g, b, x, y, sz, str] of textRows) {
    ops += `${r} ${g} ${b} rg BT /F_CJK ${sz} Tf 1 0 0 1 ${x.toFixed(2)} ${y.toFixed(2)} Tm <${toUtf16BeHex(str)}> Tj ET\n`;
  }
  ops += "Q\n";
  page.node.addContentStream(doc.context.register(doc.context.flateStream(ops)));

  return doc.save();
}

/**
 * Build a multi-page standard A4 (`595.28 × 841.89 pt`) PDF for either 2-up (`2合1`) or 4-up (`4合1`) layout
 * using `pdf-lib` `embedPdf` so original electronic invoice PDF pages stay 100% lossless vector!
 * Supports raster PNG/JPG fallback (`imageBytes`) for photo/scan invoices.
 */
export async function buildVectorA4ImposedPdf(pdfLib, layout, options = {}) {
  const { PDFDocument, rgb } = pdfLib;
  const targetPages = Array.isArray(options.onlyPageIndices) && options.onlyPageIndices.length > 0
    ? options.onlyPageIndices.map((idx) => layout.pages[idx]).filter(Boolean)
    : layout.pages;

  if (!targetPages || targetPages.length === 0) {
    throw new Error("At least one A4 layout page is required");
  }

  const outDoc = await PDFDocument.create();
  const cjkRef = registerStandardCjkFont(outDoc, pdfLib);

  const ptW = A4_300DPI.ptWidth;
  const ptH = A4_300DPI.ptHeight;
  const sx = ptW / layout.pageWidth;
  const sy = ptH / layout.pageHeight;

  for (const pg of targetPages) {
    const outPage = outDoc.addPage([ptW, ptH]);
    attachCjkFontToPage(outPage, outDoc, pdfLib, cjkRef);

    let textOps = "q\n";

    // 1. Embed each invoice slot (vector `embedPdf` first, raster PNG/JPG fallback)
    for (let sIdx = 0; sIdx < pg.slots.length; sIdx += 1) {
      const slot = pg.slots[sIdx];
      const inv = slot.invoice;
      const slotPt = {
        x: slot.x * sx,
        y: ptH - (slot.y + slot.height) * sy,
        width: slot.width * sx,
        height: slot.height * sy,
      };

      if (!inv) {
        outPage.drawRectangle({
          x: slotPt.x,
          y: slotPt.y,
          width: slotPt.width,
          height: slotPt.height,
          borderColor: rgb(0.86, 0.89, 0.93),
          borderWidth: 0.7,
          borderDashArray: [4, 4],
        });
        continue;
      }

      let drawn = false;
      if (inv.pdfBytes) {
        try {
          const [embPage] = await outDoc.embedPdf(inv.pdfBytes, [inv.pdfPageIndex ?? 0]);
          const fit = fitInvoiceAspectContain(embPage.width, embPage.height, slotPt);
          outPage.drawPage(embPage, {
            x: fit.drawX,
            y: fit.drawY,
            width: fit.drawWidth,
            height: fit.drawHeight,
          });
          drawn = true;
        } catch {
          drawn = false;
        }
      }

      if (!drawn && inv.imageBytes) {
        const isJpg = inv.mimeType === "image/jpeg" || (inv.imageBytes[0] === 0xff && inv.imageBytes[1] === 0xd8);
        const embImg = isJpg
          ? await outDoc.embedJpg(inv.imageBytes)
          : await outDoc.embedPng(inv.imageBytes);
        const fit = fitInvoiceAspectContain(embImg.width, embImg.height, slotPt);
        outPage.drawImage(embImg, {
          x: fit.drawX,
          y: fit.drawY,
          width: fit.drawWidth,
          height: fit.drawHeight,
        });
      }

      const tagStr = `[#${sIdx + 1}] ${inv.invoiceNumber || "-"}  ¥${Number(inv.totalAmount || 0).toFixed(2)}`;
      const tagY = Math.min(ptH - 12, slotPt.y + slotPt.height + 3);
      textOps += `0.15 0.20 0.28 rg BT /F_CJK 7.2 Tf 1 0 0 1 ${slotPt.x.toFixed(2)} ${tagY.toFixed(2)} Tm <${toUtf16BeHex(tagStr)}> Tj ET\n`;
    }

    // 2. Vector Horizontal & Vertical Dashed Cut Lines
    const cut = pg.centerCutLine;
    const cutYPt = ptH - cut.y * sy;
    outPage.drawLine({
      start: { x: cut.x1 * sx, y: cutYPt },
      end: { x: cut.x2 * sx, y: cutYPt },
      thickness: 0.85,
      color: rgb(0.42, 0.47, 0.55),
      dashArray: [5, 4],
    });

    if (pg.verticalCutLine) {
      const vc = pg.verticalCutLine;
      const vxPt = vc.x * sx;
      outPage.drawLine({
        start: { x: vxPt, y: ptH - vc.y1 * sy },
        end: { x: vxPt, y: ptH - vc.y2 * sy },
        thickness: 0.85,
        color: rgb(0.42, 0.47, 0.55),
        dashArray: [5, 4],
      });
    }

    outPage.drawRectangle({
      x: ptW / 2 - 92,
      y: cutYPt - 5.5,
      width: 184,
      height: 11,
      color: rgb(1, 1, 1),
    });
    textOps += `0.32 0.37 0.44 rg BT /F_CJK 7.5 Tf 1 0 0 1 ${(ptW / 2 - 84).toFixed(2)} ${(cutYPt - 2.6).toFixed(2)} Tm <${toUtf16BeHex(cut.label)}> Tj ET\n`;

    // 3. Vector Reimbursement Summary Footer Bar
    const fb = pg.footerBar;
    const fx = fb.x * sx;
    const fw = fb.width * sx;
    const fh = fb.height * sy;
    const fy = ptH - (fb.y + fb.height) * sy;

    outPage.drawRectangle({
      x: fx,
      y: fy,
      width: fw,
      height: fh,
      color: rgb(0.97, 0.98, 0.99),
      borderColor: rgb(0.79, 0.83, 0.88),
      borderWidth: 0.8,
    });

    const footerStr =
      `报销人：${fb.claimant}  |  部门：${fb.department}  |  ` +
      `本页(${pg.pageNumber}/${pg.totalPages})小计：¥${fb.pageSubtotal.toFixed(2)}  |  ` +
      `合格共 ${fb.totalValidCount} 张总计：¥${fb.totalGrandAmount.toFixed(2)}`;
    textOps += `0.06 0.09 0.16 rg BT /F_CJK 8.6 Tf 1 0 0 1 ${(fx + 10).toFixed(2)} ${(fy + fh / 2 - 3).toFixed(2)} Tm <${toUtf16BeHex(footerStr)}> Tj ET\n`;
    textOps += "Q\n";

    outPage.node.addContentStream(outDoc.context.register(outDoc.context.flateStream(textOps)));
  }

  return outDoc.save();
}

// ---- 6. Legacy Multi-Page JPEG PDF Helper ----

export function buildMultiPageJpegPdf(pages) {
  if (!Array.isArray(pages) || pages.length === 0) {
    throw new Error("At least one A4 page is required");
  }
  const enc = new TextEncoder();
  const chunks = [];
  let offset = 0;
  const pushBytes = (u8) => { chunks.push(u8); offset += u8.length; };
  const pushStr = (s) => pushBytes(enc.encode(s));

  const totalObjects = 2 + pages.length * 3;
  const offsets = new Array(totalObjects + 1).fill(0);

  pushStr("%PDF-1.4\n%\xFF\xFF\xFF\xFF\n");
  offsets[1] = offset;
  pushStr("1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n");

  const kids = pages.map((_, i) => `${3 + i * 3} 0 R`).join(" ");
  offsets[2] = offset;
  pushStr(`2 0 obj\n<< /Type /Pages /Count ${pages.length} /Kids [ ${kids} ] >>\nendobj\n`);

  pages.forEach((p, i) => {
    const pageId = 3 + i * 3;
    const imgId = pageId + 1;
    const contentId = pageId + 2;
    const pw = Number(p.pageWidthPt ?? A4_300DPI.ptWidth).toFixed(2);
    const ph = Number(p.pageHeightPt ?? A4_300DPI.ptHeight).toFixed(2);
    const imgName = `/Im${i + 1}`;

    offsets[pageId] = offset;
    pushStr(
      `${pageId} 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${pw} ${ph}] ` +
        `/Resources << /XObject << ${imgName} ${imgId} 0 R >> >> /Contents ${contentId} 0 R >>\nendobj\n`
    );

    const jpeg = p.jpegBytes instanceof Uint8Array ? p.jpegBytes : new Uint8Array(p.jpegBytes);
    offsets[imgId] = offset;
    pushStr(
      `${imgId} 0 obj\n<< /Type /XObject /Subtype /Image /Width ${Math.round(p.widthPx)} /Height ${Math.round(p.heightPx)} ` +
        `/ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${jpeg.length} >>\nstream\n`
    );
    pushBytes(jpeg);
    pushStr("\nendstream\nendobj\n");

    const cmd = `q\n${pw} 0 0 ${ph} 0 0 cm\n${imgName} Do\nQ\n`;
    const cmdBytes = enc.encode(cmd);
    offsets[contentId] = offset;
    pushStr(`${contentId} 0 obj\n<< /Length ${cmdBytes.length} >>\nstream\n`);
    pushBytes(cmdBytes);
    pushStr("endstream\nendobj\n");
  });

  const xrefPos = offset;
  pushStr(`xref\n0 ${totalObjects + 1}\n0000000000 65535 f \n`);
  for (let id = 1; id <= totalObjects; id += 1) {
    pushStr(`${String(offsets[id]).padStart(10, "0")} 00000 n \n`);
  }
  pushStr(`trailer\n<< /Size ${totalObjects + 1} /Root 1 0 R >>\nstartxref\n${xrefPos}\n%%EOF\n`);

  const out = new Uint8Array(offset);
  let pos = 0;
  for (const c of chunks) { out.set(c, pos); pos += c.length; }
  return out;
}
