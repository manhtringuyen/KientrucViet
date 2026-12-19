{
const S = { q:'', t:new Set(), p:new Set(), r:new Set(), a:new Set(), and:true, view:'grid', grp:'III · Hình thức', cmp:[], scn:null };


function match(b) {
  if (S.t.size && !S.t.has(b.type)) return false;
  if (S.p.size && !S.p.has(b.period)) return false;
  if (S.r.size && !S.r.has(b.reg)) return false;
  if (S.a.size) {
    const h = [...S.a].filter(a => b.attrs.includes(a)).length;
    if (S.and ? h < S.a.size : h === 0) return false;
  }
  if (S.q) {
    const t = norm([b.name, b.prov, b.reg, b.type, b.period, ...b.attrs].join(' '));
    if (!norm(S.q).split(/\s+/).every(w => t.includes(w))) return false;
  }
  return true;
}

function facets() {
  const base = (k, v) => B.filter(b => b[k] === v).length;
  const box = (name, list, set, key) => `<div><h3>${name}</h3>${list.map(v => `<label><input type="checkbox" data-f="${key}" value="${esc(v)}" ${set.has(v) ? 'checked' : ''}>${esc(v)}<span>${base(key === 't' ? 'type' : key === 'p' ? 'period' : 'reg', v)}</span></label>`).join('')}</div>`;
  $('fx').innerHTML =
    box('Thể loại công trình', TYP, S.t, 't') + box('Giai đoạn lịch sử', PER, S.p, 'p') + box('Vùng miền (địa lý)', REG, S.r, 'r') +
    `<div><h3>Thuộc tính kiến trúc</h3><label for="gsel" style="position:absolute;left:-9999px">Nhóm yếu tố</label><select id="gsel">${Object.keys(GRP).map(g => `<option ${g === S.grp ? 'selected' : ''}>${g}</option>`).join('')}</select>
     <div class="ag" style="margin-top:10px">${GRP[S.grp].map(a => `<button data-a="${esc(a)}" aria-pressed="${S.a.has(a)}">${esc(a)}</button>`).join('')}</div>
     <div class="md" style="margin-top:10px" role="group" aria-label="Kết hợp thuộc tính"><button data-and="1" aria-pressed="${S.and}">Có tất cả (∩)</button><button data-and="0" aria-pressed="${!S.and}">Có ít nhất một (∪)</button></div></div>`;
}

function chips() {
  const c = [];
  if (S.q) c.push(['q', S.q, 'Từ khóa']);
  S.t.forEach(v => c.push(['t', v, 'Thể loại'])); S.p.forEach(v => c.push(['p', v, 'Giai đoạn'])); S.r.forEach(v => c.push(['r', v, 'Vùng']));
  S.a.forEach(v => c.push(['a', v, 'Thuộc tính']));
  $('act').innerHTML = c.length ? c.map(([k, v, l]) => `<button data-x="${k}" data-v="${esc(v)}" aria-label="Bỏ điều kiện ${esc(v)}">${l}: <b>${esc(v)}</b> ✕</button>`).join('') + `<button data-clear="1">Xóa tất cả</button>` : '<span style="color:var(--mut)">Chưa có điều kiện nào — đang hiển thị toàn bộ dữ liệu.</span>';
}

function insight(R) {
  if (R.length < 2 || !(S.t.size || S.p.size || S.r.size)) { $('ins').innerHTML = ''; return; }
  const f = {}; R.forEach(b => b.attrs.forEach(a => f[a] = (f[a] || 0) + 1));
  const rows = Object.keys(GRP).map(g => {
    const top = GRP[g].filter(a => f[a]).sort((x, y) => f[y] - f[x]).slice(0, 3);
    return top.length ? `<small>${g}</small><div class="r">${top.map(a => `<span>${esc(a)}<b>${f[a]}/${R.length}</b></span>`).join('')}</div>` : '';
  }).join('');
  $('ins').innerHTML = `<section class="ins"><h3>Gợi ý cho công trình sẽ xây</h3><p>Thuộc tính phổ biến nhất trong ${R.length} công trình đang lọc. Số bên cạnh là số công trình có thuộc tính đó.</p>${rows}</section>`;
}

const card = b => {
  const hits = b.attrs.filter(a => S.a.has(a));
  const rest = b.attrs.filter(a => !S.a.has(a)).slice(0, 3 - Math.min(hits.length, 3));
  return `<article class="cd"><a href="${bUrl(b)}" tabindex="-1" aria-hidden="true">${ph(b)}</a><div class="bd">
    <span class="pp" style="background:${PCOL[pIdx(b)]}">${esc(b.period)}</span>
    <h3>${esc(b.name)}</h3><div class="m">${esc([b.prov, b.reg].filter(Boolean).join(' · '))}${b.year ? ' · ' + esc(b.year) : ''}</div>
    <div class="m">${esc(b.type)}</div>
    <div style="display:flex;flex-wrap:wrap;gap:5px">${hits.map(a => `<span class="tag hit">${esc(a)}</span>`).join('')}${rest.map(a => `<span class="tag">${esc(a)}</span>`).join('')}</div>
    <div class="ft"><a class="btn" style="min-height:36px;padding:6px 12px;font-size:13px" href="${bUrl(b)}">Xem hồ sơ</a>
    <label><input type="checkbox" data-cmp="${b.id}" ${S.cmp.includes(b.id) ? 'checked' : ''} style="width:18px;height:18px;accent-color:var(--pri)">So sánh</label></div>
  </div></article>`;
};

function matrix(R) {
  const f = {}; R.forEach(b => b.attrs.forEach(a => f[a] = (f[a] || 0) + 1));
  const n = PER.map(p => R.filter(b => b.period === p).length);
  const at = Object.keys(f).sort((x, y) => f[y] - f[x]);
  const cell = (a, i) => {
    const k = R.filter(b => b.period === PER[i] && b.attrs.includes(a)).length;
    const r = n[i] ? k / n[i] : 0;
    return `<td><button data-mx="${esc(a)}|${i}" ${k ? '' : 'disabled'} title="${k}/${n[i]} công trình" style="background:${k ? `rgba(21,147,107,${.12 + r * .78})` : 'transparent'};color:${r > .55 ? '#fff' : 'inherit'}">${k || '·'}</button></td>`;
  };
  return `<p style="margin:0 0 10px;font-size:14px;color:var(--mut)">Mỗi ô là số công trình có thuộc tính trong giai đoạn; màu đậm theo tỷ lệ trên tổng số công trình của giai đoạn. Bấm một ô để lọc đúng nhóm công trình đó.</p>
  <div style="overflow-x:auto"><table class="mx"><thead><tr><th scope="col" style="text-align:left">Thuộc tính (${at.length})</th>${PER.map((p, i) => `<th scope="col">${esc(p)}<br><span style="font-weight:400">${n[i]} công trình</span></th>`).join('')}</tr></thead>
  <tbody>${at.map(a => `<tr><th scope="row">${esc(a)}</th>${PER.map((_, i) => cell(a, i)).join('')}</tr>`).join('')}</tbody></table></div>`;
}

const cols = (R, key, list) => `<div class="cols">${list.map(v => { const L = R.filter(b => b[key] === v); return `<div class="col"><h3><span>${esc(v)}</span><span style="color:var(--mut)">${L.length}</span></h3>${L.map(b => `<button data-open="${b.id}">${esc(b.name)}<br><span style="color:var(--mut);font-size:12px">${esc(key === 'reg' ? b.period : (b.prov || b.reg))}</span></button>`).join('') || '<span style="font-size:13px;color:var(--mut)">—</span>'}</div>`; }).join('')}</div>`;

function render() {
  const R = B.filter(match).sort((x, y) => (S.a.size ? y.attrs.filter(a => S.a.has(a)).length - x.attrs.filter(a => S.a.has(a)).length : 0) || pIdx(x) - pIdx(y));
  $('cnt').innerHTML = `<b>${R.length}</b> / ${B.length} công trình thỏa điều kiện`;
  $('vw').innerHTML = [['grid','Lưới'],['mx','Ma trận'],['time','Dòng thời gian'],['reg','Vùng miền']].map(([k, l]) => `<button role="tab" data-view="${k}" aria-pressed="${S.view === k}">${l}</button>`).join('');
  chips(); facets(); insight(R);
  let h;
  if (!R.length) {
    const last = S.a.size ? 'thuộc tính' : S.r.size ? 'vùng miền' : S.p.size ? 'giai đoạn' : 'điều kiện';
    h = `<div class="emp">Không có công trình nào thỏa đủ các điều kiện.${S.a.size > 1 && S.and ? '<br>Có thể chuyển sang “Có ít nhất một (∪)” để mở rộng.' : ''}<br><button data-relax="1">Nới bớt điều kiện ${last} gần nhất</button></div>`;
  } else if (S.view === 'mx') h = matrix(R);
  else if (S.view === 'time') h = cols(R, 'period', PER);
  else if (S.view === 'reg') h = cols(R, 'reg', REG);
  else h = `<div class="grid">${R.map(card).join('')}</div>`;
  $('res').innerHTML = h;
  tray();
}

function tray() {
  const t = $('tray');
  if (!S.cmp.length) { t.hidden = true; return; }
  t.hidden = false;
  t.innerHTML = `<span style="font-size:14px">So sánh: <b>${S.cmp.map(i => esc(B.find(b => b.id === i).name)).join(', ')}</b> · tối đa 4</span><button style="background:#E3A07E;color:#2A2620" data-cmpgo="1" ${S.cmp.length < 2 ? 'disabled' : ''}>So sánh ${S.cmp.length} công trình</button><button style="background:#1E5243;color:#fff" data-cmpclr="1">Bỏ chọn</button>`;
}

function compare() {
  const L = S.cmp.map(i => B.find(b => b.id === i));
  const all = Object.keys(GRP).flatMap(g => GRP[g].filter(a => L.some(b => b.attrs.includes(a))).map(a => [g, a]));
  $('cdlg').innerHTML = `<button class="x" data-close="cdlg" aria-label="Đóng">×</button><div style="padding:22px"><h2 style="font-size:24px;margin-bottom:14px">So sánh ${L.length} công trình</h2><div style="overflow-x:auto"><table class="cmp"><thead><tr><th scope="col" style="text-align:left;width:30%">Thuộc tính</th>${L.map(b => `<th scope="col"><div style="width:120px;margin:0 auto 6px;border-radius:8px;overflow:hidden">${ph(b)}</div><a href="${bUrl(b)}">${esc(b.name)}</a><br><span style="font-weight:400;color:var(--mut);font-size:12px">${esc(b.period)} · ${esc(b.reg)}</span></th>`).join('')}</tr></thead>
  <tbody>${all.map(([g, a], i) => `${i === 0 || all[i - 1][0] !== g ? `<tr><th scope="row" colspan="${L.length + 1}" style="background:var(--soft);font-size:12px;color:var(--mut)">${g}</th></tr>` : ''}<tr><th scope="row">${esc(a)}</th>${L.map(b => b.attrs.includes(a) ? '<td style="color:var(--pri);font-weight:800">✓</td>' : '<td style="color:var(--mut)">—</td>').join('')}</tr>`).join('')}
  <tr><th scope="row"><b>Tổng số thuộc tính</b></th>${L.map(b => `<td><b>${b.attrs.length}</b></td>`).join('')}</tr></tbody></table></div></div>`;
  $('cdlg').showModal();
}

const SCN = [
 { k:'kts', t:'Tôi đang thiết kế', who:'Dành cho kiến trúc sư', how:['Thể loại công trình','Vùng miền địa lý'], ex:'Nhà ở + Bắc Bộ', title:'Kịch bản kiến trúc sư: Thể loại công trình + Vùng miền địa lý', steps:['Chọn thể loại công trình định thiết kế, ví dụ “Nhà ở”','Chọn vùng miền địa lý nơi xây dựng, ví dụ “Bắc Bộ”','Đọc khung “Gợi ý cho công trình sẽ xây”: các thuộc tính phổ biến của nhóm công trình này','Mở một công trình để xem đủ thuộc tính và hồ sơ phân tích'], set(){ S.t.add('Nhà ở'); S.r.add('Bắc Bộ'); } },
 { k:'nc', t:'Tôi đang nghiên cứu', who:'Dành cho nhà nghiên cứu', how:['Thuộc tính kiến trúc','Giai đoạn'], ex:'Hành lang mở có mái + 5 giai đoạn', title:'Kịch bản nhà nghiên cứu: Thuộc tính kiến trúc + Giai đoạn', steps:['Chọn một thuộc tính kiến trúc, ví dụ “Hành lang mở có mái”','Xem dạng “Ma trận”: thuộc tính xếp theo từng giai đoạn','Bấm một ô để lọc công trình của giai đoạn đó','Đánh dấu 2–4 công trình để so sánh'], set(){ S.grp='II · Mặt bằng, không gian'; S.a.add('Hành lang mở có mái'); S.view='mx'; } },
 { k:'cc', t:'Tôi muốn khám phá', who:'Dành cho người quan tâm', how:['Thể loại công trình','Vùng miền địa lý'], ex:'Công trình tôn giáo + Nam Bộ', title:'Kịch bản người quan tâm: Công trình tôn giáo + Vùng miền địa lý', steps:['Chọn thể loại “Tôn giáo – tín ngưỡng”','Chọn vùng miền địa lý, ví dụ “Nam Bộ”','Xem theo “Dòng thời gian” để thấy công trình qua các giai đoạn','Mở một công trình, ví dụ chùa Kh’leang'], set(){ S.t.add('Tôn giáo – tín ngưỡng'); S.r.add('Nam Bộ'); S.view='time'; } }
];
function reset() { S.q=''; $('q').value=''; ['t','p','r','a'].forEach(k => S[k].clear()); S.and=true; S.view='grid'; }
function runScn(k) {
  const s = SCN.find(x => x.k === k); reset(); s.set(); S.scn = k;
  $('guide').hidden = false; $('gt').textContent = s.title; $('gs').innerHTML = s.steps.map(x => `<li>${esc(x)}</li>`).join('');
  render(); $('tim-kiem').scrollIntoView({ behavior: 'smooth' });
}
$('scn').innerHTML = `<span class="scl">Tìm theo kịch bản sử dụng:</span>` + SCN.map(s => `<button data-scn="${s.k}"><b>${s.t}</b><span class="scw">${s.who}</span><span class="sch">Cách tìm: ${s.how.map(h => `<i>${h}</i>`).join(' + ')}</span><small>Ví dụ: ${s.ex}</small></button>`).join('');

/* Sự kiện */
document.addEventListener('change', e => {
  const el = e.target;
  if (el.dataset.f) { const set = S[el.dataset.f]; el.checked ? set.add(el.value) : set.delete(el.value); render(); }
  else if (el.id === 'gsel') { S.grp = el.value; facets(); }
  else if (el.dataset.cmp) { toggleCmp(+el.dataset.cmp); }
});
function toggleCmp(id) { const i = S.cmp.indexOf(id); if (i > -1) S.cmp.splice(i, 1); else if (S.cmp.length < 4) S.cmp.push(id); render(); }
document.addEventListener('click', e => {
  const el = e.target.closest('button'); if (!el) return;
  const d = el.dataset;
  if (d.a) { S.a.has(d.a) ? S.a.delete(d.a) : S.a.add(d.a); render(); }
  else if (d.and) { S.and = d.and === '1'; render(); }
  else if (d.view) { S.view = d.view; render(); }
  else if (d.x) { if (d.x === 'q') { S.q = ''; $('q').value = ''; } else S[d.x].delete(d.v); render(); }
  else if (d.clear) { reset(); render(); }
  else if (d.relax) { const k = S.a.size ? 'a' : S.r.size ? 'r' : S.p.size ? 'p' : S.t.size ? 't' : null; if (k) S[k].delete([...S[k]].pop()); else { S.q = ''; $('q').value = ''; } render(); }
  else if (d.mx) { const [a, i] = d.mx.split('|'); S.a = new Set([a]); S.p = new Set([PER[+i]]); S.view = 'grid'; render(); }
  else if (d.open) { location.href = 'cong-trinh.html?id=' + d.open; }
  else if (d.close) { $(d.close).close(); }
  else if (d.gal) { const g = $('gal'); g.scrollBy({ left: +d.gal * g.clientWidth, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); }
    else if (d.cmpgo) { compare(); }
  else if (d.cmpclr) { S.cmp = []; render(); }
  else if (d.scn) { runScn(d.scn); }
  else if (el.id === 'gx') { $('guide').hidden = true; S.scn = null; reset(); render(); }
});
['cdlg'].forEach(id => $(id).addEventListener('click', e => { if (e.target === $(id)) $(id).close(); }));
$('qf').addEventListener('submit', e => { e.preventDefault(); S.q = $('q').value.trim(); render(); $('tim-kiem').scrollIntoView({ behavior: 'smooth' }); });
if (QS.get('q')) { S.q = QS.get('q'); $('q').value = S.q; }
if (QS.get('scn')) runScn(QS.get('scn')); else render();

}