{

/* Ba trục: Truyền thống → Hiện tại → Tương lai */
const AXD = window.AX, AX = AXD.AX, CK = AXD.CK, TYN = AXD.TYN, GL = AXD.GL || {}, GN = AXD.GN || {};
const TYK = ['NO','TG','GD','HC','ND'];
const ROM = {1:'I',2:'II',3:'III',4:'IV',5:'V'};
const GRN0 = {1:'Mặt bằng tổng thể',2:'Không gian công năng',3:'Hình thức kiến trúc',4:'Vật liệu',5:'Trang trí'};
const grn = (ty, g) => ROM[g] + ' · ' + (GL[ty + '|' + g] || GRN0[g]);
const AS = { ty:'NO', g:1, i:null };
const lvSty = lv => lv === 'Ưu tiên' ? 'background:#E3F4EC;color:#0B5E43' : lv ? 'background:#FBF1DE;color:#7A4F06' : 'background:var(--soft);color:var(--mut)';
const lvDot = lv => lv === 'Ưu tiên' ? '#15936B' : lv ? '#D49A1E' : 'var(--line)';
const PAST = ['Truyền thống','Thuộc địa Pháp','Miền Bắc 1954–86','Miền Nam 1954–86'];
const tyMatch = (ty, b) => ty === 'NO' ? b.type === 'Nhà ở' : ty === 'TG' ? b.type === 'Tôn giáo – tín ngưỡng' : ty === 'HC' ? b.type === 'Hành chính' : ty === 'ND' ? b.type === 'Nghỉ dưỡng' : /Trường|Đại học|ĐH |Học viện|Quốc học/.test(b.name);
function axRefs(e, past) {
  const ck = CK.find(c => c[0] === e.k); if (!ck) return [];
  return B.map(b => [b, ck[2].filter(a => b.attrs.includes(a)).length + (tyMatch(e.ty, b) ? .5 : 0)])
    .filter(([b, n]) => n >= 1 && (past ? PAST.includes(b.period) : b.period === 'Sau Đổi mới'))
    .sort((a, c) => c[1] - a[1] || pIdx(a[0]) - pIdx(c[0])).map(x => x[0]);
}
const axRef = L => L.map(x => `<a href="${bUrl(x)}" title="${esc(x.name)} · ${esc(x.period)}">${thumb(x)}<span>${esc(x.name)}</span></a>`).join('');
function axCol(cls, t, img, ex, txt, extra, meta) {
  return `<div class="c ${cls}"><div class="im">${img ? `<img src="img/${img}.jpg" alt="${esc(ex || '')}" loading="lazy">` : `<span class="na">Chưa có hình minh họa</span>`}</div>
  <div class="bd"><span class="t">${t}</span>${ex ? `<span class="ex">${esc(ex)}</span>` : ''}${meta ? `<span class="mt">${esc(meta)}</span>` : ''}${txt ? `<p>${esc(txt)}</p>` : `<p class="na">Báo cáo chưa mô tả riêng ở trục này.</p>`}${extra || ''}</div></div>`;
}
function axPanel() {
  const L = AX.filter(e => e.ty === AS.ty && e.g === AS.g);
  $('axl').innerHTML = L.map(e => `<button data-axi="${AX.indexOf(e)}" aria-pressed="${AS.i === AX.indexOf(e)}"><code>${esc(e.code)}</code><span>${esc(e.name)}</span><span class="dot" style="background:${lvDot(e.lv)}" title="${esc(e.lv || 'Chưa xếp mức')}"></span></button>`).join('') || '<div class="emp">Không có đặc trưng.</div>';
  const e = AX[AS.i]; if (!e) { $('axp').innerHTML = ''; return; }
  const P = axRefs(e, true), N2 = axRefs(e, false);
  $('axp').innerHTML = `<div class="hd"><h3>${esc(e.name)}</h3><span class="tag">Bảng ${esc(e.ty)}-0${e.g} · ${esc(e.code)}</span>${e.lv ? `<span class="lv" style="${lvSty(e.lv)}">${esc(e.lv)}</span>` : ''}</div>
  ${e.gt ? `<p style="margin:0;font-size:15.5px"><b>Giá trị khai thác:</b> ${esc(e.gt)}</p>` : ''}
  <div class="ax3">
  ${axCol('c1', 'Truyền thống · nguyên lý khai thác', e.nli, '', e.nl || (e.ty === 'GD' ? 'Phiếu Giáo dục trong báo cáo không có cột nguyên lý khai thác riêng; xem giá trị khai thác ở trên.' : ''), P.length ? `<b style="font-size:12.5px;margin-top:4px">Trong CSDL · ${P.length} công trình trước 1986</b><div class="axr">${axRef(P.slice(0, 4))}</div>` : '')}
  ${axCol('c2', 'Hiện tại · phát huy', e.phi, e.phx, e.ph, N2.length ? `<b style="font-size:12.5px;margin-top:4px">Công trình sau Đổi mới trong CSDL</b><div class="axr">${axRef(N2.slice(0, 3))}</div>` : '', e.phm)}
  ${axCol('c3', 'Tương lai · sáng tạo', e.sti, e.stx, e.st, '', e.stm)}
  </div>
  ${e.pv || e.dk ? `<div class="axc"><div><b>Phạm vi áp dụng</b>${esc(e.pv || '—')}</div><div><b>Điều kiện áp dụng</b>${esc(e.dk || '—')}</div></div>` : ''}
  ${GN[e.ty + '|' + e.g] ? `<div class="axc axn"><div><b>${e.pv || e.dk ? 'Nguyên tắc áp dụng chung của nhóm' : 'Phạm vi và điều kiện áp dụng (chung cho cả nhóm)'}</b>${esc(GN[e.ty + '|' + e.g])}</div></div>` : ''}
  <div class="axs">Nguồn: Báo cáo tổng hợp Đề án số 2 – 2026, Chương V · ${esc(TYN[e.ty])} · ${esc(grn(e.ty, e.g))}${e.pg ? ` · tr. ${e.pg}` : ''}. Ảnh dẫn chứng hiện tại và tương lai lấy theo chú thích nguồn trong báo cáo.</div>`;
}
function axUI() {
  $('axt').innerHTML = '<span>Loại hình</span>' + TYK.map(k => `<button class="chip" data-axt="${k}" aria-pressed="${AS.ty === k}">${esc(TYN[k])}</button>`).join('');
  $('axg').innerHTML = '<span>Nhóm yếu tố</span>' + [1,2,3,4,5].map(g => { const n = AX.filter(e => e.ty === AS.ty && e.g === g).length; if (!n && !GL[AS.ty + '|' + g]) return ''; return `<button class="chip" data-axg="${g}" aria-pressed="${AS.g === g}" ${n ? '' : 'disabled style="opacity:.4"'}>${esc(grn(AS.ty, g))} <span style="color:var(--mut)">${n}</span></button>`; }).join('');
  axPanel();
}
function axSel(ty, g, i) {
  AS.ty = ty; AS.g = g;
  const L = AX.filter(e => e.ty === ty && e.g === g);
  AS.i = i != null ? i : (L.length ? AX.indexOf(L.find(e => e.lv === 'Ưu tiên') || L[0]) : null);
  axUI();
}
function axMatrix() {
  const rows = CK.filter(c => AX.some(e => e.k === c[0]));
  $('axm').innerHTML = `<table><thead><tr><th>Đặc trưng</th>${TYK.map(k => `<th>${esc(TYN[k])}</th>`).join('')}</tr></thead><tbody>${rows.map(c => `<tr><td>${esc(c[1])}</td>${TYK.map(k => { const e = AX.find(x => x.k === c[0] && x.ty === k); return `<td>${e ? `<button data-axj="${AX.indexOf(e)}" style="${lvSty(e.lv)}">${esc(e.lv || 'Có')}</button>` : '<span style="color:var(--mut)">—</span>'}</td>`; }).join('')}</tr>`).join('')}</tbody></table>`;
}
document.addEventListener('click', e => {
  const el = e.target.closest('button'); if (!el) return;
  const d = el.dataset;
  if (d.axt) axSel(d.axt, AX.find(x => x.ty === d.axt).g);
  else if (d.axg) axSel(AS.ty, +d.axg);
  else if (d.axi) { AS.i = +d.axi; axPanel(); }
  else if (d.axj) { const x = AX[+d.axj]; axSel(x.ty, x.g, +d.axj); $('axt').scrollIntoView({behavior:'smooth'}); }
});
const kq = QS.get('k'), kty = QS.get('ty');
const kx = kq ? AX.find(e => e.k === kq && (!kty || e.ty === kty)) || AX.find(e => e.k === kq) : null;
if (kx) axSel(kx.ty, kx.g, AX.indexOf(kx)); else axSel('NO', 1);
axMatrix();

}
