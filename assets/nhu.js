{
/* Tra ngược từ nhu cầu thiết kế — dữ liệu: window.AX (Báo cáo tổng hợp 2026, Chương V) */
const AXD = window.AX, AX = AXD.AX, CK = AXD.CK, TYN = AXD.TYN, GL = AXD.GL || {}, GN = AXD.GN || {};
const TYK = ['NO','TG','GD','HC','ND'];
const ROM = {1:'I',2:'II',3:'III',4:'IV',5:'V'};
const GRN0 = {1:'Mặt bằng tổng thể',2:'Không gian công năng',3:'Hình thức kiến trúc',4:'Vật liệu',5:'Trang trí'};
const grn = (ty, g) => ROM[g] + ' · ' + (GL[ty + '|' + g] || GRN0[g]);
const PCOLN = {'Khí hậu – vi khí hậu':'#C9621C','Tổ chức không gian – công năng':'#2D6FC0','Cảnh quan – thiên nhiên':'#15936B','Hình thức – bản sắc':'#B58A12','Vật liệu – trang trí – thi công':'#7A4F9E'};

/* Nhóm vấn đề thiết kế → đặc trưng (khóa CK). Ban biên tập sắp xếp từ "giá trị khai thác" và "nguyên lý" của từng phiếu trong Báo cáo 2026. */
const NEEDS = [
 ['Khí hậu – vi khí hậu','nang','Chống nóng, che nắng mặt đứng','Giảm bức xạ trực tiếp lên tường, cửa; tạo bóng đổ sâu cho mặt đứng hướng Tây, Nam.',['hoagio','hien','mai','chuyentiep']],
 ['Khí hậu – vi khí hậu','gio','Thông gió tự nhiên','Tạo đường gió xuyên phòng, đón gió mát, thoát khí nóng trên cao.',['gio','cua','hoagio','mo']],
 ['Khí hậu – vi khí hậu','mua','Che mưa, tạo vùng đệm khí hậu','Có không gian chuyển tiếp che mưa nắng giữa trong nhà và sân, đường.',['chuyentiep','hien','mai']],
 ['Khí hậu – vi khí hậu','sang','Lấy sáng tự nhiên, kiểm soát chói','Ánh sáng đủ cho sử dụng nhưng không chói, không tích nhiệt.',['cua','hoagio','dacrong']],
 ['Tổ chức không gian – công năng','riengtu','Phân cấp riêng tư, chuyển tiếp trong – ngoài','Tách các lớp công cộng – bán công cộng – riêng tư theo chiều sâu.',['dalop','chuyentiep','phantan']],
 ['Tổ chức không gian – công năng','linhhoat','Không gian linh hoạt, dễ chuyển đổi công năng','Một không gian dùng cho nhiều hoạt động; thay đổi được theo quy mô người dùng.',['dana','dachieu','mo']],
 ['Tổ chức không gian – công năng','dinhhuong','Định hướng tiếp cận, phân cấp chức năng','Người dùng dễ nhận lối vào, khối chính và trình tự tiếp cận.',['truc','dalop','canxung']],
 ['Tổ chức không gian – công năng','morong','Liên kết nhiều khối, mở rộng theo giai đoạn','Tổ hợp các khối chức năng rời, nối bằng hành lang, sân; dễ phát triển thêm.',['phantan','dachieu','santt']],
 ['Tổ chức không gian – công năng','congdong','Không gian tụ hội, sinh hoạt cộng đồng','Sân, sảnh, hiên đủ rộng cho tụ họp, lễ hội, học tập ngoài trời.',['santt','chuyentiep','mo','dana']],
 ['Cảnh quan – thiên nhiên','thiennhien','Gắn kết thiên nhiên, cây xanh, mặt nước','Đưa cây, nước, ánh sáng vào sâu trong công trình; mở hướng nhìn ra cảnh quan.',['thiennhien','mo','santt']],
 ['Cảnh quan – thiên nhiên','diemnhan','Điểm nhấn, hướng nhìn cảnh quan','Tạo điểm hội tụ thị giác, khoảng lùi và nền cảnh quan cho công trình.',['diemnhan','truc']],
 ['Cảnh quan – thiên nhiên','diahinh','Thích ứng địa hình, hạn chế san lấp','Khối nhà và đường đi theo cao độ tự nhiên; giữ cây hiện hữu.',['thiennhien','phantan','thaptang','dachieu']],
 ['Hình thức – bản sắc','bansac','Nhận diện bản sắc trên mặt đứng','Gợi hình ảnh kiến trúc Việt mà không sao chép hình thức bề mặt.',['mai','hoavan','hien','hoagio']],
 ['Hình thức – bản sắc','tyle','Tỷ lệ thân thiện, hòa nhập bối cảnh','Quy mô, chiều cao, nhịp điệu gần gũi người dùng và cảnh quan xung quanh.',['thaptang','hien','mai','dacrong']],
 ['Hình thức – bản sắc','trangnghiem','Tính biểu tượng, trang nghiêm','Thể hiện vị thế công trình công quyền, tôn giáo bằng trục, cân xứng, điểm nhấn.',['canxung','truc','diemnhan','dalop']],
 ['Vật liệu – trang trí – thi công','vatlieu','Vật liệu địa phương, phát thải thấp','Dùng gỗ, tre, gạch, đá đúng đặc tính; tái sử dụng, tuần hoàn vật liệu.',['vatlieu']],
 ['Vật liệu – trang trí – thi công','trangtri','Trang trí tiết chế, có chức năng','Hoa văn, chi tiết đồng thời làm lam, màn lọc sáng, lan can.',['hoavan','hoagio']],
 ['Vật liệu – trang trí – thi công','module','Mô-đun hóa, thi công lắp ghép','Lưới mô-đun cho mặt đứng, khối, cấu kiện; dễ tiêu chuẩn hóa và mở rộng.',['dacrong','vatlieu']],
].map(([nhom, k, l, d, keys]) => ({ nhom, k, l, d, keys }));
const GROUPS = [...new Set(NEEDS.map(n => n.nhom))];

const N = { ty: QS.get('ty') && TYK.includes(QS.get('ty')) ? QS.get('ty') : 'NO', v: NEEDS.some(n => n.k === QS.get('v')) ? QS.get('v') : 'nang', q: '', open: null };
const lvSty = lv => lv === 'Ưu tiên' ? 'background:#E3F4EC;color:#0B5E43' : lv ? 'background:#FBF1DE;color:#7A4F06' : 'background:var(--soft);color:var(--mut)';
const PAST = ['Truyền thống','Thuộc địa Pháp','Miền Bắc 1954–86','Miền Nam 1954–86'];
const tyMatch = (ty, b) => ty === 'NO' ? b.type === 'Nhà ở' : ty === 'TG' ? b.type === 'Tôn giáo – tín ngưỡng' : ty === 'HC' ? b.type === 'Hành chính' : ty === 'ND' ? b.type === 'Nghỉ dưỡng' : /Trường|Đại học|ĐH |Học viện|Quốc học/.test(b.name);
function refsOf(e, past) {
  const ck = CK.find(c => c[0] === e.k); if (!ck) return [];
  return B.map(b => [b, ck[2].filter(a => b.attrs.includes(a)).length + (tyMatch(e.ty, b) ? .5 : 0) + (b.tb ? .2 : 0)])
    .filter(([b, n]) => n >= 1 && (past ? PAST.includes(b.period) : b.period === 'Sau Đổi mới'))
    .sort((a, c) => c[1] - a[1] || pIdx(a[0]) - pIdx(c[0])).map(x => x[0]);
}
const mini = L => L.map(x => `<a href="${bUrl(x)}" title="${esc(x.name)} · ${esc(x.period)}">${thumb(x)}<span>${esc(x.name)}</span></a>`).join('');
const col = (cls, t, img, ex, txt, extra, meta) => `<div class="c ${cls}"><div class="im">${img ? `<img src="img/${img}.jpg" alt="${esc(ex || '')}" loading="lazy">` : `<span class="na">Chưa có hình minh họa</span>`}</div>
  <div class="bd"><span class="t">${t}</span>${ex ? `<span class="ex">${esc(ex)}</span>` : ''}${meta ? `<span class="mt">${esc(meta)}</span>` : ''}${txt ? `<p>${esc(txt)}</p>` : `<p class="na">Báo cáo chưa mô tả riêng ở trục này.</p>`}${extra || ''}</div></div>`;

function card(e, open) {
  const P = refsOf(e, true), Q = refsOf(e, false);
  return `<details class="ncd"${open ? ' open' : ''}><summary><span class="nm">${esc(e.name)}</span><span class="tag">${esc(e.ty)}-0${e.g} · ${esc(e.code)}</span>${e.lv ? `<span class="lv" style="${lvSty(e.lv)}">${esc(e.lv)}</span>` : ''}<span class="gn">${esc(grn(e.ty, e.g))}</span></summary>
  <div class="ncb">
  ${e.gt ? `<p style="margin:0;font-size:15.5px"><b>Giá trị khai thác:</b> ${esc(e.gt)}</p>` : ''}
  <div class="ax3">
  ${col('c1', 'Khai thác · nguyên lý', e.nli, '', e.nl || (e.ty === 'GD' ? 'Phiếu Giáo dục không có cột nguyên lý riêng; xem giá trị khai thác ở trên.' : ''), P.length ? `<b style="font-size:12.5px;margin-top:4px">Dẫn chứng trước 1986 · ${P.length}</b><div class="axr">${mini(P.slice(0, 4))}</div>` : '')}
  ${col('c2', 'Phát huy · giải pháp hiện nay', e.phi, e.phx, e.ph, Q.length ? `<b style="font-size:12.5px;margin-top:4px">Công trình sau Đổi mới trong CSDL</b><div class="axr">${mini(Q.slice(0, 3))}</div>` : '', e.phm)}
  ${col('c3', 'Sáng tạo · hướng ứng dụng mới', e.sti, e.stx, e.st, '', e.stm)}
  </div>
  ${e.pv || e.dk ? `<div class="axc"><div><b>Phạm vi áp dụng</b>${esc(e.pv || '—')}</div><div><b>Điều kiện / giới hạn áp dụng</b>${esc(e.dk || '—')}</div></div>` : ''}
  ${GN[e.ty + '|' + e.g] ? `<div class="axc axn"><div><b>${e.pv || e.dk ? 'Nguyên tắc áp dụng chung của nhóm' : 'Phạm vi và điều kiện áp dụng (chung cho cả nhóm)'}</b>${esc(GN[e.ty + '|' + e.g])}</div></div>` : ''}
  <div class="axs">Nguồn: Báo cáo tổng hợp 2026, Chương V · ${esc(TYN[e.ty])} · ${esc(grn(e.ty, e.g))}${e.pg ? ` · tr. ${e.pg}` : ''} · <a href="ba-truc.html?k=${e.k}&ty=${e.ty}">Xem trên trang Ba trục</a></div>
  </div></details>`;
}

function render() {
  history.replaceState(null, '', `?ty=${N.ty}&v=${N.v}`);
  $('ct').innerHTML = '<span>1 · Loại hình</span>' + TYK.map(k => `<button class="chip" data-ty="${k}" aria-pressed="${N.ty === k}">${esc(TYN[k])} <span style="color:var(--mut)">${AX.filter(e => e.ty === k).length}</span></button>`).join('');
  $('pb').innerHTML = `<span style="width:auto">2 · Vấn đề cần giải quyết</span>` + GROUPS.map(g => `<div class="ncg"><b style="color:${PCOLN[g]}">${esc(g)}</b><div>${NEEDS.filter(n => n.nhom === g).map(n => { const c = AX.filter(e => e.ty === N.ty && n.keys.includes(e.k)).length; return `<button class="chip" data-v="${n.k}" aria-pressed="${N.v === n.k}" ${c ? '' : 'style="opacity:.45"'}>${esc(n.l)} <span style="color:var(--mut)">${c}</span></button>`; }).join('')}</div></div>`).join('');
  const nd = NEEDS.find(n => n.k === N.v);
  const q = norm(N.q.trim());
  let L = q ? AX.filter(e => e.ty === N.ty && norm([e.name, e.gt, e.nl, e.ph, e.st, e.pv, e.dk].join(' ')).includes(q))
            : AX.filter(e => e.ty === N.ty && nd.keys.includes(e.k));
  if (!q) L.sort((a, b) => (a.lv === 'Ưu tiên' ? 0 : 1) - (b.lv === 'Ưu tiên' ? 0 : 1) || nd.keys.indexOf(a.k) - nd.keys.indexOf(b.k));
  const nu = L.filter(e => e.lv === 'Ưu tiên').length;
  const other = q ? [] : TYK.filter(k => k !== N.ty).map(k => [k, AX.filter(e => e.ty === k && nd.keys.includes(e.k))]).filter(x => x[1].length);
  $('out').innerHTML = `
  <div class="nch"><div><h3 style="font-size:24px;margin:0">${q ? `Kết quả tìm “${esc(N.q)}”` : esc(nd.l)}</h3>${q ? '' : `<p style="margin:4px 0 0;color:var(--mut)">${esc(nd.d)}</p>`}</div>
  <div class="ncs"><b>${L.length}</b> đặc trưng cho ${esc(TYN[N.ty])}${L.length ? ` · <span class="lv" style="${lvSty('Ưu tiên')}">${nu} ưu tiên</span> <span class="lv" style="${lvSty('Có điều kiện')}">${L.length - nu} có điều kiện</span>` : ''}</div></div>
  ${L.length ? L.map((e, i) => card(e, i === 0)).join('') : `<div class="emp" style="padding:18px">Báo cáo 2026 không chọn đặc trưng nào cho vấn đề này ở loại hình ${esc(TYN[N.ty])}${other.length ? '; xem các loại hình khác bên dưới' : ''}.</div>`}
  ${other.length ? `<div class="nco"><b>Cùng vấn đề ở loại hình khác</b><div class="row" style="margin-top:8px">${other.map(([k, E]) => E.map(e => `<a class="chip" style="text-decoration:none;color:inherit" href="?ty=${k}&v=${N.v}" data-go="${k}">${esc(TYN[k])} · ${esc(e.name)} <span class="lv" style="${lvSty(e.lv)};padding:2px 7px">${esc(e.lv || '')}</span></a>`).join('')).join('')}</div></div>` : ''}
  <p class="srcn" style="margin-top:10px">Cách đọc: mức <b>Ưu tiên</b> = đặc trưng đạt 13–15/15 điểm theo bộ tiêu chí F1–F5 (Hành chính: 14–15); <b>Có điều kiện</b> = 10–12 điểm (Hành chính: 13), chỉ vận dụng khi đáp ứng điều kiện nêu trong phiếu. Nhóm vấn đề do ban biên tập sắp xếp từ “giá trị khai thác” và “nguyên lý” của từng phiếu trong Báo cáo tổng hợp 2026, Chương V; nội dung từng phiếu giữ nguyên theo báo cáo.</p>`;
}

$('sq').addEventListener('input', e => { N.q = e.target.value; render(); });
document.addEventListener('click', e => {
  const el = e.target.closest('[data-ty],[data-v],[data-go]'); if (!el) return;
  const d = el.dataset;
  if (d.go) { e.preventDefault(); N.ty = d.go; }
  else if (d.ty) N.ty = d.ty; else if (d.v) { N.v = d.v; N.q = ''; $('sq').value = ''; }
  render();
  if (d.go) $('out').scrollIntoView({ behavior: 'smooth' });
});
render();
}
