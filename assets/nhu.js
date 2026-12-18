{
/* Tra ngược */
const CT = [['no','Nhà ở'],['tg','Văn hóa – Tôn giáo'],['gd','Giáo dục'],['hc','Hành chính'],['nd','Nghỉ dưỡng']];
const PB = window.SOL;
const N = { ct:'no', pb:'dem' };
function need() {
  $('ct').innerHTML = '<span>Loại hình</span>' + CT.map(([k, l]) => `<button class="chip" data-ct="${k}" aria-pressed="${N.ct === k}">${l}</button>`).join('');
  $('pb').innerHTML = '<span>Vấn đề</span>' + PB.map(p => `<button class="chip" data-pb="${p.k}" aria-pressed="${N.pb === p.k}">${p.l}</button>`).join('');
  const p = PB.find(x => x.k === N.pb), s = p[N.ct];
  const lv = s && s.lv ? `<span class="lv" style="background:${s.lv === 'Ưu tiên' ? '#E3F4EC;color:#0B5E43' : s.lv === 'Loại' ? '#F6E1E1;color:#8A1F1F' : '#FBF1DE;color:#7A4F06'}">${s.lv}</span>` : '';
  const same = b => N.ct === 'no' ? b.type === 'Nhà ở' : N.ct === 'tg' ? b.type === 'Tôn giáo – tín ngưỡng' : N.ct === 'hc' ? b.type === 'Hành chính' : N.ct === 'nd' ? b.type === 'Nghỉ dưỡng' : /Trường|Đại học|ĐH |Học viện/.test(b.name);
  const ev = B.map(b => [b, p.at.filter(a => b.attrs.includes(a)).length]).filter(x => x[1]).sort((a, c) => c[1] - a[1]);
  const A = ev.filter(x => same(x[0])).slice(0, 4), O = ev.filter(x => !same(x[0])).slice(0, 4);
  const refs = L => L.map(([x]) => refA(x)).join('');
  $('out').innerHTML = `<div style="display:flex;flex-wrap:wrap;gap:10px;align-items:center"><h3 style="font-size:22px">${esc(p.f)}</h3>${s ? `<span class="tag">Phiếu ${esc(s.code)}</span>` : ''}${lv}</div>
  ${!s ? `<div class="emp" style="padding:18px">Báo cáo 2026 chưa có phiếu riêng cho đặc trưng này ở loại hình ${esc(CT.find(c => c[0] === N.ct)[1])}. Xem phiếu Nhà ở hoặc công trình dẫn chứng bên dưới.</div>` : `
  ${s.gt ? `<p style="margin:0;font-size:16px"><b>Giá trị khai thác:</b> ${esc(s.gt)}</p>` : ''}
  ${s.nl ? `<div class="sol"><div class="st" style="border-top:4px solid #C9621C"><b style="color:#A44E14">Khai thác · nguyên lý</b><p>${esc(s.nl)}</p></div><div class="st" style="border-top:4px solid #B58A12"><b style="color:#7A5C06">Phát huy · giải pháp hiện nay</b><p>${esc(s.ph)}</p></div><div class="st" style="border-top:4px solid #15936B"><b style="color:#0B5E43">Sáng tạo · hướng ứng dụng mới</b><p>${esc(s.st)}</p></div></div>` : ''}
  ${s.pv ? `<div class="sol"><div class="st"><b>Phạm vi áp dụng</b><p>${esc(s.pv)}</p></div><div class="st"><b>Điều kiện áp dụng</b><p>${esc(s.dk)}</p></div></div>` : ''}`}
  <p style="margin:6px 0 0;font-size:14px;color:var(--mut)">Công trình dẫn chứng: có thuộc tính ${p.at.map(a => `“${esc(a)}”`).join(' hoặc ')}.</p>
  ${A.length ? `<b style="font-size:14px">Cùng loại hình</b><div class="ref">${refs(A)}</div>` : ''}
  <b style="font-size:14px">Tham chiếu từ thể loại khác</b><div class="ref">${refs(O)}</div>`;
}

document.addEventListener('click', e => { const el = e.target.closest('button'); if (!el) return; const d = el.dataset; if (d.ct) { N.ct = d.ct; need(); } else if (d.pb) { N.pb = d.pb; need(); } });
need();
}
