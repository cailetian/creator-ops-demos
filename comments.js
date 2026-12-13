// Offline adapter for a JSON array exported from an Apify dataset.
function analyzeComments(rows) {
  if (!Array.isArray(rows)) throw new TypeError("Expected a dataset array");
  const groups = [
    ["价格与付费", /价格|收费|多少钱|免费|\b(price|cost|free|subscription|preço|grátis|pago)\b|quanto custa/i],
    ["功能与兼容性", /功能|支持|兼容|离线|android|iphone|ios\b|offline|funciona|compatible/i],
    ["使用问题", /报错|闪退|不能用|卡住|crash|bug\b|error|trava|travou|não abre/i],
    ["获取与安装", /下载|安装|哪里找|download|install|link\b|baixar/i]
  ];
  const seen = new Set(), counts = Object.fromEntries(groups.map(([tag])=>[tag,0]));
  counts["其他"] = 0;
  const items = [];
  let duplicate=0, noise=0;
  for (const row of rows) {
    const raw = ["text","commentText","comment","content","message"]
      .map(k => row?.[k]).find(s => typeof s==="string" && s.trim());
    const text = raw?.normalize("NFKC").trim().replace(/\s+/g," ") || "";
    if (!/[\p{L}\p{N}]/u.test(text) || /^https?:\/\/\S+$/i.test(text)) { noise++; continue; }
    const id = String(row.id ?? row.commentId ?? "").trim();
    const key = id ? "id:"+id : "text:"+text.toLowerCase();
    if (seen.has(key)) { duplicate++; continue; }
    seen.add(key);
    const labels = groups.filter(([,rule])=>rule.test(text)).map(([name])=>name);
    if (!labels.length) labels.push("其他");
    labels.forEach(name=>counts[name]++);
    items.push({text,labels});
  }
  return {total:rows.length,valid:items.length,duplicate,noise,counts,items};
}
if (typeof module!=="undefined") module.exports={analyzeComments};
