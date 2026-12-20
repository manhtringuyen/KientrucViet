{

/* Ba trục: Truyền thống → Hiện tại → Tương lai */
const AXD = window.AX, AX = AXD.AX, CK = AXD.CK, TYN = AXD.TYN, GL = AXD.GL || {}, GN = AXD.GN || {};
const TYK = ['NO','TG','GD','HC','ND'];
const ROM = {1:'I',2:'II',3:'III',4:'IV',5:'V'};
const GRN0 = {1:'Mặt bằng tổng thể',2:'Không gian công năng',3:'Hình thức kiến trúc',4:'Vật liệu',5:'Trang trí'};
const grn = (ty, g) => ROM[g] + ' · ' + (GL[ty + '|' + g] || GRN0[g]);
const AS = { ty:'NO', g:1, i:null, v:null, hm:null };
const FS = ['Công năng','Văn hóa – lối sống','Môi trường – bền vững','Hình thái – xu hướng','Công nghệ – sáng tạo'];
const FN = [['F1','Phù hợp yêu cầu công năng đương đại'],['F2','Phù hợp với văn hóa, xã hội và lối sống hiện đại'],['F3','Phù hợp với môi trường và phát triển bền vững'],['F4','Phù hợp với hình thái và xu hướng kiến trúc đương đại'],['F5','Khả năng ứng dụng công nghệ và chuyển hóa sáng tạo']];
const NEEDS = [
 ['nang','Chống nóng, che nắng',['hoagio','hien','mai','chuyentiep']],['gio','Thông gió tự nhiên',['gio','cua','hoagio','mo']],['mua','Che mưa, vùng đệm khí hậu',['chuyentiep','hien','mai']],['sang','Lấy sáng, kiểm soát chói',['cua','hoagio','dacrong']],
 ['riengtu','Phân cấp riêng tư',['dalop','chuyentiep','phantan']],['linhhoat','Linh hoạt công năng',['dana','dachieu','mo']],['dinhhuong','Định hướng tiếp cận',['truc','dalop','canxung']],['morong','Mở rộng theo giai đoạn',['phantan','dachieu','santt']],['congdong','Không gian cộng đồng',['santt','chuyentiep','mo','dana']],
 ['thiennhien','Gắn kết thiên nhiên',['thiennhien','mo','santt']],['diahinh','Thích ứng địa hình',['thiennhien','phantan','thaptang','dachieu']],['bansac','Bản sắc mặt đứng',['mai','hoavan','hien','hoagio']],['tyle','Tỷ lệ thân thiện',['thaptang','hien','mai','dacrong']],['trangnghiem','Biểu tượng, trang nghiêm',['canxung','truc','diemnhan','dalop']],['vatlieu','Vật liệu địa phương',['vatlieu']],['module','Mô-đun, lắp ghép',['dacrong','vatlieu']]];
const HARD = e => !!e.ns;
const lvShow = e => HARD(e) ? 'Khó áp dụng' : e.lv;
const TYC = {NO:'#15936B',TG:'#A9770F',GD:'#1D7A8A',HC:'#4A6A93',ND:'#5F7F2C'};

/* Năm tiêu chí F1–F5: nội dung đánh giá theo từng loại hình (BC 2026, Chương V, Bảng 2) */
const FCR = {"NO": {"src": "Bảng 2, tr. 148–149", "c": ["Đáp ứng nhu cầu sinh hoạt, tiện nghi, riêng tư và khả năng thích ứng với những thay đổi trong sử dụng không gian ở.", "Tương thích với cấu trúc gia đình, lối sống, thói quen sinh hoạt và nhu cầu cư trú hiện nay.", "Thích ứng khí hậu, mật độ đô thị, điều kiện khu đất và yêu cầu tiết kiệm năng lượng, tài nguyên.", "Tương thích với quy mô, bố cục, tổ chức không gian và hình thức nhà ở hiện đại.", "Có thể ứng dụng vật liệu, kỹ thuật và công nghệ mới để tạo giải pháp nhà ở khả thi, hiệu quả và sáng tạo."]}, "TG": {"src": "Bảng 2, tr. 172–173", "n": {"0": "Phù hợp với yêu cầu công năng và hoạt động tôn giáo – tín ngưỡng đương đại", "1": "Phù hợp với văn hóa, xã hội và đời sống tín ngưỡng hiện đại"}, "c": ["Đáp ứng chức năng thờ tự, thực hành nghi lễ, sinh hoạt tôn giáo, hành hương và các hoạt động cộng đồng; bảo đảm sự phù hợp giữa tổ chức không gian với yêu cầu sử dụng hiện nay.", "Tương thích với truyền thống văn hóa, phong tục, tập quán, tín ngưỡng và bản sắc cộng đồng; duy trì các giá trị văn hóa tâm linh, tính kế thừa và sự gắn kết xã hội.", "Thích ứng với điều kiện khí hậu, địa hình, cảnh quan tự nhiên; khai thác hợp lý vật liệu, năng lượng và tài nguyên; bảo đảm sự hài hòa giữa công trình với môi trường sinh thái.", "Có khả năng vận dụng, điều chỉnh hình thái kiến trúc, tổ chức không gian, tỷ lệ, hình khối, cấu trúc và ngôn ngữ kiến trúc phù hợp với bối cảnh, quy mô và yêu cầu thiết kế hiện nay.", "Có khả năng ứng dụng vật liệu, kỹ thuật, công nghệ xây dựng và giải pháp thiết kế mới để kế thừa, tái diễn giải các đặc trưng kiến trúc truyền thống; bảo đảm tính khả thi, hiệu quả và phù hợp với yêu cầu bảo tồn."]}, "GD": {"src": "Bảng 2, tr. 202", "c": ["Đánh giá mức độ đáp ứng hoạt động dạy học, nghiên cứu, giao tiếp, an toàn và khả năng tổ chức không gian giáo dục linh hoạt.", "Tương thích với văn hóa học đường, nhu cầu giao tiếp, sinh hoạt cộng đồng, đặc điểm người học và giá trị bản sắc địa phương.", "Thích ứng khí hậu, điều kiện khu đất, cảnh quan; hỗ trợ thông gió, chiếu sáng tự nhiên và sử dụng tiết kiệm năng lượng, tài nguyên.", "Tương thích với quy mô, cấp học, bố cục khuôn viên, tổ chức không gian và hình thức kiến trúc giáo dục đương đại.", "Có thể ứng dụng vật liệu, kỹ thuật và công nghệ mới để chuyển hóa đặc trưng thành giải pháp kiến trúc giáo dục khả thi, hiệu quả và sáng tạo."]}, "HC": {"src": "Bảng 2, tr. 221", "c": ["Đáp ứng mô hình hoạt động và cơ cấu tổ chức của các cơ quan hành chính.", "Đáp ứng nhu cầu giao tiếp giữa người dân và chính quyền, theo xu hướng dân chủ, công khai minh bạch, dễ tiếp cận.", "Đáp ứng với cách tiếp cận thiết kế công trình xanh và phát triển bền vững đương đại và tính thân thiện thiên nhiên của truyền thống.", "Có hình thức kiến trúc, kết cấu, vật liệu trang trí phản ánh tính thời đại.", "Áp dụng các công nghệ mới (xanh, bền vững, địa phương) trong giải pháp kiến trúc."]}, "ND": {"src": "Bảng 2, tr. 243", "c": ["Đáp ứng nhu cầu sinh hoạt, tiện nghi, riêng tư và khả năng thích ứng với những thay đổi trong sử dụng không gian nghỉ dưỡng.", "Tương thích với cấu trúc gia đình, lối sống, thói quen sinh hoạt và nhu cầu nghỉ dưỡng hiện nay.", "Thích ứng khí hậu, mật độ đô thị, điều kiện khu đất và yêu cầu tiết kiệm năng lượng, tài nguyên.", "Tương thích với quy mô, bố cục, tổ chức không gian và hình thức công trình nghỉ dưỡng hiện đại.", "Có thể ứng dụng vật liệu, kỹ thuật và công nghệ mới để tạo giải pháp công trình nghỉ dưỡng khả thi, hiệu quả và sáng tạo."]}};
let FCT = 'NO';
function fcr(ty) {
  if (ty) FCT = ty; const d = FCR[FCT], n = d.n || {};
  $('fcr').innerHTML = `<div class="fh"><h3>Năm tiêu chí đánh giá F1–F5</h3><div class="ft">${TYK.map(k => `<button class="chip" data-fct="${k}" aria-pressed="${k === FCT}" style="--tc:${TYC[k]}">${esc(TYN[k])}</button>`).join('')}</div></div>
  <p>Mỗi đặc trưng được chấm theo 5 tiêu chí, nội dung đánh giá cụ thể cho từng loại hình. Đang xem: <b>${esc(TYN[FCT])}</b> (Báo cáo tổng hợp 2026, Chương V, ${esc(d.src)}).</p>
  <ol>${FN.map(([c, l], i) => `<li style="--tc:${TYC[FCT]}"><b>${c}</b><span><strong>${esc(n[i] || l)}</strong>${esc(d.c[i])}</span></li>`).join('')}</ol>
  <div class="fsc"><span><b>0</b> Không phù hợp với yêu cầu hiện nay hoặc không có cơ sở ứng dụng</span><span><b>1</b> Phù hợp thấp; giá trị chủ yếu mang tính lịch sử, hình thức hoặc khó vận dụng</span><span><b>2</b> Phù hợp có điều kiện; cần điều chỉnh, cải biến hoặc phụ thuộc bối cảnh</span><span><b>3</b> Phù hợp cao; có giá trị thực tiễn rõ ràng và khả năng phát triển</span></div>
  <p class="fnote">Tổng điểm = F1 + F2 + F3 + F4 + F5 (tối đa 15). Đề xuất của báo cáo: 13–15 ưu tiên chọn; 10–12 vận dụng có điều kiện; 0–9 loại khỏi danh mục ưu tiên; không chọn đặc trưng có F1 hoặc F5 dưới 2. Riêng Hành chính, kết quả xếp 14–15 ưu tiên, 13 có điều kiện, 11–12 loại.</p>`;
}
document.addEventListener('click', ev => { const b = ev.target.closest('[data-fct]'); if (b) fcr(b.dataset.fct); });
const mix = (h, a) => { const n = parseInt(h.slice(1), 16), r = n >> 16, g = n >> 8 & 255, b = n & 255, f = c => Math.round(255 - (255 - c) * a); return `rgb(${f(r)},${f(g)},${f(b)})`; };
const hmCol = (e, k) => { const c = TYC[k] || '#15936B', l = lvShow(e); return l === 'Ưu tiên' ? [c, '#fff'] : l === 'Khó áp dụng' ? [mix(c, .09), 'var(--mut)'] : [mix(c, .34), '#15201B']; };
const B3 = (AXD.B3 || []).map(b => ({ ...b, ns: true, name: (CK.find(c => c[0] === b.k) || [, b.k])[1] }));
const cellE = j => typeof j === 'string' ? B3[+j.slice(1)] : AX[j];
const fBars = e => e.f ? `<div class="fbar">${FN.map(([c, l], i) => `<span class="ft">${esc(l)}</span><code>${c}</code><span class="tr"><i style="width:${e.f[i] / 3 * 100}%;background:${e.f[i] >= 3 ? '#15936B' : e.f[i] >= 2 ? '#D49A1E' : '#C9621C'}"></i></span><span class="sc">${e.f[i]}/3</span>`).join('')}</div><div class="fsum"><span>Tổng điểm</span><b>${e.tot}/15 · ${esc(lvShow(e))}</b></div>` : '<p class="na">Chưa có điểm.</p>';
const lvSty = lv => lv === 'Khó áp dụng' ? 'background:#F8E3DC;color:#8A3517' : lv === 'Ưu tiên' ? 'background:#E3F4EC;color:#0B5E43' : lv ? 'background:#FBF1DE;color:#7A4F06' : 'background:var(--soft);color:var(--mut)';
const lvDot = lv => lv === 'Khó áp dụng' ? '#C9621C' : lv === 'Ưu tiên' ? '#15936B' : lv ? '#D49A1E' : 'var(--line)';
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
  const nd = AS.v && NEEDS.find(n => n[0] === AS.v);
  const L = nd ? AX.filter(e => e.ty === AS.ty && nd[2].includes(e.k)) : AX.filter(e => e.ty === AS.ty && e.g === AS.g);
  $('axl').innerHTML = L.map(e => `<button role="tab" data-axi="${AX.indexOf(e)}" aria-selected="${AS.i === AX.indexOf(e)}" aria-pressed="${AS.i === AX.indexOf(e)}"><span class="dot" style="background:${lvDot(lvShow(e))}" title="${esc(lvShow(e) || 'Chưa xếp mức')}"></span><span>${esc(e.name)}</span><code>${e.tot ?? ''}</code></button>`).join('') || '<div class="emp">Không có đặc trưng.</div>';
  const e = AX[AS.i]; if (!e) { $('axp').innerHTML = ''; return; }
  const P = axRefs(e, true), N2 = axRefs(e, false);
  $('axp').innerHTML = `<div class="hd"><h3>${esc(e.name)}</h3><span class="tag">Bảng ${esc(e.ty)}-0${e.g} · ${esc(e.code)}</span>${e.lv ? `<span class="lv" style="${lvSty(lvShow(e))}">${esc(lvShow(e))}</span>` : ''}</div>${e.nb ? `<p class="na" style="margin:0">${esc(e.nb)}</p>` : ''}
  ${e.f ? `<div class="axf">${FN.map(([c, l], i) => `<span title="${esc(l)}"><b>${c}</b> ${esc(FS[i])} · ${e.f[i]}/3</span>`).join('')}<span style="font-weight:700">Tổng ${e.tot}/15</span></div>` : ''}
  ${e.gt ? `<p style="margin:0;font-size:15.5px"><b>Giá trị khai thác:</b> ${esc(e.gt)}</p>` : ''}
  <div class="ax3">
  ${axCol('c1', 'Truyền thống · nguyên lý khai thác', e.nli, '', e.nl || (e.ty === 'GD' ? 'Phiếu Giáo dục trong báo cáo không có cột nguyên lý khai thác riêng; xem giá trị khai thác ở trên.' : ''), P.length ? `<b style="font-size:12.5px;margin-top:4px">Trong CSDL · ${P.length} công trình trước 1986</b><div class="axr">${axRef(P.slice(0, 4))}</div>` : '')}
  ${axCol('c2', 'Hiện tại · phát huy', e.phi, e.phx, e.ph, N2.length ? `<b style="font-size:12.5px;margin-top:4px">Công trình sau Đổi mới trong CSDL</b><div class="axr">${axRef(N2.slice(0, 3))}</div>` : '', e.phm)}
  ${axCol('c3', 'Tương lai · sáng tạo', e.sti, e.stx, e.st, '', e.stm)}
  </div>
  ${e.pv || e.dk ? `<div class="axc"><div><b>Phạm vi áp dụng</b>${esc(e.pv || '—')}</div><div><b>Điều kiện áp dụng</b>${esc(e.dk || '—')}</div></div>` : ''}
  ${GN[e.ty + '|' + e.g] ? `<div class="axc axn"><div><b>${e.pv || e.dk ? 'Nguyên tắc áp dụng chung của nhóm' : 'Phạm vi và điều kiện áp dụng (chung cho cả nhóm)'}</b>${esc(GN[e.ty + '|' + e.g])}</div></div>` : ''}
  <div class="axs">Nguồn: Báo cáo tổng hợp Đề án số 2 – 2026, Chương V · ${esc(TYN[e.ty])} · ${esc(grn(e.ty, e.g))}${e.pg ? ` · tr. ${e.pg}` : ''}. Ảnh dẫn chứng hiện tại và tương lai lấy theo chú thích nguồn trong báo cáo.</div>
  <a class="aitk" href="goi-y-ai.html?ty=${e.ty}&k=${e.k}" style="display:inline-flex;font-weight:700;color:var(--pri);text-decoration:none;font-size:14px">Tạo prompt AI từ đặc trưng này →</a>`;
}
function axUI() {
  $('axt').innerHTML = '<span>Loại hình</span>' + TYK.map(k => `<button class="chip" data-axt="${k}" aria-pressed="${AS.ty === k}">${esc(TYN[k])}</button>`).join('');
  $('axg').innerHTML = '<span>Nhóm yếu tố</span>' + [1,2,3,4,5].map(g => { const n = AX.filter(e => e.ty === AS.ty && e.g === g).length; if (!n && !GL[AS.ty + '|' + g]) return ''; return `<button class="chip" data-axg="${g}" aria-pressed="${!AS.v && AS.g === g}" ${n ? '' : 'disabled style="opacity:.4"'}>${esc(grn(AS.ty, g))} <span style="color:var(--mut)">${n}</span></button>`; }).join('');
  axPanel();
}
function axSel(ty, g, i, keepV) {
  AS.ty = ty; AS.g = g; if (!keepV) AS.v = null; fcr(ty);
  const nd = AS.v && NEEDS.find(n => n[0] === AS.v);
  const L = nd ? AX.filter(e => e.ty === ty && nd[2].includes(e.k)) : AX.filter(e => e.ty === ty && e.g === g);
  AS.i = i != null ? i : (L.length ? AX.indexOf(L.find(e => e.lv === 'Ưu tiên' && !HARD(e)) || L[0]) : null);
  axUI();
}
function axMatrix() {
  $('axm').innerHTML = `<table><thead><tr><th>Đặc trưng</th>${TYK.map(k => `<th style="box-shadow:inset 0 -4px 0 ${TYC[k]}">${esc(TYN[k])}</th>`).join('')}</tr></thead><tbody>${CK.map(c => `<tr><td>${esc(c[1])}</td>${TYK.map(k => {
    let e = AX.find(x => x.k === c[0] && x.ty === k), j = AX.indexOf(e);
    if (!e) { const bi = B3.findIndex(x => x.k === c[0] && x.ty === k); if (bi < 0) return '<td class="hm na">—</td>'; e = B3[bi]; j = 'b' + bi; }
    const [bg, fg] = hmCol(e, k);
    return `<td class="hm"><button data-hm="${j}" aria-pressed="${AS.hm === j}" style="background:${bg};color:${fg}" title="${esc(c[1])} · ${esc(TYN[k])}: ${e.tot}/15 · ${esc(lvShow(e))}"><b>${e.tot}</b><small>${esc(lvShow(e))}</small></button></td>`; }).join('')}</tr>`).join('')}</tbody></table>`;
  hmDetail();
}
function hmDetail() {
  const e = AS.hm == null ? null : cellE(AS.hm);
  if (!e) { $('hmd').innerHTML = `<h4>Điểm đánh giá theo 5 tiêu chí</h4><p style="margin:0;color:var(--mut);font-size:14px">Bấm vào một ô trong ma trận để xem điểm F1–F5 của đặc trưng đó trong loại hình tương ứng.</p><p style="margin:0;font-size:13px;color:var(--mut)">Nội dung F1–F5 của từng loại hình ghi ở khung “Năm tiêu chí đánh giá” phía trên. Thang 0–3 mỗi tiêu chí, tối đa 15 điểm. Báo cáo xếp 13–15: Ưu tiên chọn; 10–12: Vận dụng có điều kiện; dưới 10 hoặc F1/F5 &lt; 2: Loại (riêng Hành chính: Ưu tiên 14–15, Có điều kiện 13). Ngưỡng điểm khác nhau giữa các loại hình, nên mỗi cột (loại hình) có một màu riêng và độ đậm theo mức báo cáo xếp: đậm là Ưu tiên, vừa là Có điều kiện, nhạt là Khó áp dụng (báo cáo không chọn cho loại hình đó). Không so sánh màu giữa các cột.</p>`; return; }
  const note = e.ns ? `<p style="margin:0;font-size:13px;color:var(--mut)">Báo cáo chấm điểm ở Bảng 3 (đánh giá khả năng vận dụng) nhưng không chọn đặc trưng này cho loại hình ${esc(TYN[e.ty])}, nên không có bảng giải pháp.</p>`
    : (e.b3 ? `<p style="margin:0;font-size:13px;color:var(--mut)">Điểm lấy theo Bảng 4 (đặc trưng được chọn). Bảng 3 của báo cáo ghi ${e.b3[0].map((v, i) => 'F' + (i + 1) + ' ' + v).join(', ')} · tổng ${e.b3[1]}/15.</p>` : '')
     ;
  $('hmd').innerHTML = `<div class="meta"><span class="tag">${esc(TYN[e.ty])} · ${esc(e.ty)}-0${e.g} · ${esc(e.code)}</span><span class="lv" style="${lvSty(lvShow(e))}">${esc(lvShow(e))}</span></div><h4>${esc(e.name)}</h4>${fBars(e)}${note}
  ${e.ns ? '' : `<button class="chip" data-axj="${AS.hm}" style="align-self:flex-start;margin-top:4px">Xem giải pháp khai thác – phát huy – sáng tạo →</button>`}
  <small style="color:var(--mut)">Nguồn: Báo cáo tổng hợp 2026, Chương V, ${e.ns ? 'Bảng 3' : 'Bảng 3–4'} loại hình ${esc(TYN[e.ty])}.</small>`;
}
document.addEventListener('click', e => {
  const el = e.target.closest('button'); if (!el) return;
  const d = el.dataset;
  if (d.axt) { const v = AS.v; axSel(d.axt, AX.find(x => x.ty === d.axt).g, null, true); if (v && !AX.some(e => e.ty === d.axt && NEEDS.find(n => n[0] === v)[2].includes(e.k))) axSel(d.axt, AS.g); }
  else if (d.axg) axSel(AS.ty, +d.axg);
  else if (d.axi) { AS.i = +d.axi; axPanel(); }
  else if (d.axj) { const x = AX[+d.axj]; axSel(x.ty, x.g, +d.axj); gTab('giai-phap'); $('giai-phap').scrollIntoView({behavior:'smooth'}); }
  else if (d.gt) gTab(d.gt);
  else if (d.hm) { AS.hm = d.hm[0] === 'b' ? d.hm : +d.hm; axMatrix(); const ce = cellE(AS.hm); if (ce) fcr(ce.ty); }
  else if (d.axv) { AS.v = AS.v === d.axv ? null : d.axv; axSel(AS.ty, AS.g, null, true); }
});
function gTab(t) { document.querySelectorAll('[data-gt]').forEach(b => b.setAttribute('aria-selected', b.dataset.gt === t)); $('toan-canh').hidden = t !== 'toan-canh'; $('giai-phap').hidden = t !== 'giai-phap'; history.replaceState(null, '', location.search + '#' + t); }
const kq = QS.get('k'), kty = QS.get('ty');
const kx = kq ? AX.find(e => e.k === kq && (!kty || e.ty === kty)) || AX.find(e => e.k === kq) : null;
const qv = QS.get('v');
if (kx) axSel(kx.ty, kx.g, AX.indexOf(kx));
else axSel(TYK.includes(kty) ? kty : 'NO', 1);
axMatrix();

if (location.hash === '#giai-phap' || kx || qv) gTab('giai-phap');

}
