{
/* Các thuộc tính truyền thống — ma trận thuộc tính × giai đoạn / thể loại, chuỗi kế thừa */
const TTD = window.TT || {}, M25 = TTD.m25, CH = TTD.chain || [];
const PK = ['PT','MB','MN','DM'];  // cột Truyền thống được bỏ khỏi ma trận 1
const PSH = ['Pháp thuộc','MB 54–86','MN 54–86','Sau Đổi mới'];
const PER1 = PER.slice(1);
const ATTRS = Object.values(GRP).flat();
const ROMG = g => (Object.keys(GRP).find(k => k.startsWith(g + ' ')) || g);
const ramp = (r, hue) => { // r 0..1
  if (!r) return ['var(--card)', 'var(--mut)'];
  const L = [['#EAF4EF','#0B5E43'],['#C9E8D9','#0B5E43'],['#8ED2B4','#083F2E'],['#3FAE85','#fff'],['#0E7A57','#fff']];
  const A = [['#FDF4E3','#7A4F06'],['#F8DFA8','#5C3F04'],['#EFC266','#4A3003'],['#D99A2B','#fff'],['#A86F0F','#fff']];
  const P = hue === 'a' ? A : L; return P[Math.min(4, Math.floor(r * 5 - 1e-9))];
};
const has = (b, a) => b.attrs.includes(a);
const S = { src: M25 ? 'bc' : 'db', ty: M25 ? (M25.the_loai[0] || {}).ten : 'Tất cả', c1: null, p2: 'Tất cả', c2: null };

/* ---------- 1 · thuộc tính × giai đoạn ---------- */
function m1() {
  $('mt1l').innerHTML = S.src === 'bc'
    ? `Các yếu tố truyền thống được tiếp nối, biến đổi ra sao từ thời Pháp thuộc đến nay: số công trình có thuộc tính ở từng giai đoạn, theo mục V.3 và các bảng ma trận ở phần cuối Báo cáo tổng hợp 2025 (trích qua công cụ truy vấn tài liệu). Màu theo tỷ lệ so với số công trình khảo sát của giai đoạn (CT); riêng Công cộng báo cáo không ghi số công trình từng giai đoạn nên màu tính theo ô cao nhất của cột. Bấm vào ô để xem công trình minh họa trong cơ sở dữ liệu.`
    : `Các yếu tố truyền thống được tiếp nối, biến đổi ra sao từ thời Pháp thuộc đến nay: số công trình có thuộc tính ở từng giai đoạn, tính trên cơ sở dữ liệu web. Màu theo tỷ lệ so với số công trình của giai đoạn. Bấm vào ô để xem danh sách công trình.`;
  $('mt1s').innerHTML = M25 ? `<span>Nguồn số liệu</span><button class="chip" data-s1="bc" aria-pressed="${S.src === 'bc'}">Báo cáo tổng hợp 2025</button><button class="chip" data-s1="db" aria-pressed="${S.src === 'db'}">Tính từ CSDL web</button>` : '';
  const tys = S.src === 'bc' ? M25.the_loai.map(t => t.ten) : ['Tất cả', ...TYP];
  if (!tys.includes(S.ty)) S.ty = tys[0];
  $('mt1t').innerHTML = '<span>Thể loại</span>' + tys.map(t => `<button class="chip" data-t1="${esc(t)}" aria-pressed="${S.ty === t}">${esc(t)}</button>`).join('');
  let rows, nP;
  if (S.src === 'bc') {
    const T = M25.the_loai.find(t => t.ten === S.ty);
    nP = PK.map(k => (T.so_cong_trinh || {})[k] ?? null);
    const groups = {}; T.hang.forEach(h => (groups[h.nhom || '—'] = groups[h.nhom || '—'] || []).push(h));
    rows = Object.entries(groups).sort((x, y) => ['I','II','III','IV'].indexOf(x[0]) - ['I','II','III','IV'].indexOf(y[0])).map(([g, H]) => (H.sort((x, y) => PK.reduce((s, k) => s + (y[k] || 0), 0) - PK.reduce((s, k) => s + (x[k] || 0), 0)), [g, H])).map(([g, H]) => [ROMG(g), H.map(h => ({ a: h.thuoc_tinh, v: PK.map(k => h[k] ?? null), t: PK.reduce((s, k) => s + (h[k] || 0), 0), pd: h.pq_db }))]);
    $('mt1n').innerHTML = T.nhan_xet || M25.nhan_xet_chung ? `<div class="ttnote">${T.nhan_xet ? `<b>Nhận xét của báo cáo – ${esc(T.ten)}:</b> ${esc(T.nhan_xet)}` : ''}${M25.nhan_xet_chung ? `<p style="margin:8px 0 0"><b>Nhận xét chung:</b> ${esc(M25.nhan_xet_chung)}</p>` : ''}</div>` : '';
  } else {
    const BB = S.ty === 'Tất cả' ? B : B.filter(b => b.type === S.ty);
    nP = PER1.map(p => BB.filter(b => b.period === p).length);
    rows = Object.entries(GRP).map(([g, A]) => [g, A.map(a => ({ a, v: PER1.map(p => BB.filter(b => b.period === p && has(b, a)).length), t: BB.filter(b => b.period !== PER[0] && has(b, a)).length }))]);
    $('mt1n').innerHTML = '';
  }
  $('mt1m').innerHTML = `<table><thead><tr><th>Thuộc tính</th>${PSH.map((p, i) => `<th style="text-align:center">${esc(p)}${nP[i] != null ? `<br><small style="font-weight:500;color:var(--mut)">${nP[i]} CT</small>` : ''}</th>`).join('')}<th style="text-align:center">Tổng</th></tr></thead><tbody>${rows.map(([g, R]) => `<tr><td class="g" colspan="6">${esc(g)}</td></tr>` + R.map((r, ri) => `<tr><td>${esc(r.a)}${r.pd ? `<span class="pd" style="${r.pd === 'PQ' ? 'background:#E3F4EC;color:#0B5E43' : 'background:#F4E6FA;color:#6A2D86'}">${esc(r.pd)}</span>` : ''}</td>${r.v.map((n, i) => { const den = nP[i] || Math.max(...R.map(x => x.v[i] || 0), 1); const [bg, fg] = ramp(n ? Math.min(1, n / den) : 0); const key = `${r.a}|${i}`; return `<td class="c"><button data-c1="${esc(key)}" aria-pressed="${S.c1 === key}" style="background:${bg};color:${fg}">${n ?? '–'}</button></td>`; }).join('')}<td style="text-align:center;font-weight:700">${r.t ?? '–'}</td></tr>`).join('')).join('')}</tbody></table>`;
  d1();
}
function d1() {
  if (!S.c1) { $('mt1d').innerHTML = `<h4>Chi tiết ô</h4><p style="margin:0;color:var(--mut);font-size:14px">Bấm vào một ô trong ma trận để xem số liệu và các công trình có thuộc tính đó trong giai đoạn tương ứng.</p>`; return; }
  const [a, i] = S.c1.split('|'), p = PER1[+i];
  const L = B.filter(b => b.period === p && has(b, a) && (S.src === 'bc' || S.ty === 'Tất cả' || b.type === S.ty));
  $('mt1d').innerHTML = `<div class="meta"><span class="tag">${esc(G2[a] || '')}</span></div><h4>${esc(a)} · ${esc(p)}</h4>
  <p style="margin:0;font-size:14px">${S.src === 'bc' ? `Công trình trong CSDL web có thuộc tính này ở giai đoạn ${esc(p)} (mọi thể loại):` : `${L.length} công trình${S.ty !== 'Tất cả' ? ' thể loại ' + esc(S.ty) : ''}:`}</p>
  ${L.length ? `<div class="axr">${L.slice(0, 14).map(x => `<a href="${bUrl(x)}">${thumb(x)}<span>${esc(x.name)}</span></a>`).join('')}</div>` : '<p class="na" style="margin:0">Không có công trình.</p>'}`;
}

/* ---------- 2 · thuộc tính × thể loại ---------- */
function m2() {
  $('mt2p').innerHTML = '<span>Giai đoạn</span>' + ['Tất cả', ...PER].map(p => `<button class="chip" data-p2="${esc(p)}" aria-pressed="${S.p2 === p}">${esc(p)}</button>`).join('');
  const BB = S.p2 === 'Tất cả' ? B : B.filter(b => b.period === S.p2);
  const nT = TYP.map(t => BB.filter(b => b.type === t).length);
  $('mt2m').innerHTML = `<table><thead><tr><th>Thuộc tính</th>${TYP.map((t, i) => `<th style="text-align:center">${esc(t)}<br><small style="font-weight:500;color:var(--mut)">${nT[i]} CT</small></th>`).join('')}<th style="text-align:center">Chung</th></tr></thead><tbody>${Object.entries(GRP).map(([g, A]) => `<tr><td class="g" colspan="7">${esc(g)}</td></tr>` + A.map(a => { const all = BB.filter(b => has(b, a)).length; return `<tr><td>${esc(a)}</td>${TYP.map((t, i) => { const n = BB.filter(b => b.type === t && has(b, a)).length, r = nT[i] ? n / nT[i] : 0; const [bg, fg] = ramp(r, 'a'); const key = `${a}|${i}`; return `<td class="c"><button data-c2="${esc(key)}" aria-pressed="${S.c2 === key}" style="background:${bg};color:${fg}" title="${n}/${nT[i]} công trình">${nT[i] ? Math.round(r * 100) + '%' : '–'}</button></td>`; }).join('')}<td style="text-align:center;font-weight:700">${BB.length ? Math.round(all / BB.length * 100) + '%' : '–'}</td></tr>`; }).join('')).join('')}</tbody></table>`;
  d2();
}
function d2() {
  if (!S.c2) { $('mt2d').innerHTML = `<h4>Chi tiết ô</h4><p style="margin:0;color:var(--mut);font-size:14px">Bấm vào một ô để xem các công trình thuộc thể loại đó có thuộc tính tương ứng.</p><p style="margin:0;font-size:13px;color:var(--mut)">Lưu ý: số công trình mỗi thể loại khác nhau (Công cộng nhiều nhất, Nghỉ dưỡng ít nhất), nên tỷ lệ ở thể loại ít mẫu dao động mạnh.</p>`; return; }
  const [a, i] = S.c2.split('|'), t = TYP[+i];
  const BB = (S.p2 === 'Tất cả' ? B : B.filter(b => b.period === S.p2)).filter(b => b.type === t);
  const L = BB.filter(b => has(b, a));
  $('mt2d').innerHTML = `<div class="meta"><span class="tag">${esc(G2[a] || '')}</span></div><h4>${esc(a)} · ${esc(t)}</h4><p style="margin:0;font-size:14px">${L.length}/${BB.length} công trình${S.p2 !== 'Tất cả' ? ' giai đoạn ' + esc(S.p2) : ''}.</p>
  ${L.length ? `<div class="axr">${L.slice(0, 16).map(x => `<a href="${bUrl(x)}">${thumb(x)}<span>${esc(x.name)}</span></a>`).join('')}</div>` : ''}`;
}

/* ---------- 3 · chuỗi kế thừa ---------- */
function m3() {
  $('mt3m').innerHTML = `<table class="tt3" style="border-collapse:collapse;width:100%;background:var(--card)"><thead><tr><th style="min-width:170px">Khái niệm cơ bản</th>${PER.map((p, i) => `<th><i style="display:inline-block;width:10px;height:10px;border-radius:50%;background:${PCOL[i]};margin-right:6px"></i>${esc(p)}</th>`).join('')}</tr></thead><tbody>${CH.map(r => `<tr><td><b>${esc(r.k)}</b></td>${r.p.map(c => `<td>${esc(c.t)}${c.ct ? `<small>${esc(c.ct)}</small>` : ''}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
  $('mt3m').querySelectorAll('th,td').forEach(x => { x.style.border = '1px solid var(--line)'; x.style.padding = '8px 10px'; x.style.textAlign = 'left'; });
  $('mt3m').querySelectorAll('th').forEach(x => { x.style.background = 'var(--soft)'; x.style.font = '600 12.5px var(--h)'; });
}

document.addEventListener('click', e => {
  const el = e.target.closest('button'); if (!el) return; const d = el.dataset;
  if (d.s1) { S.src = d.s1; S.c1 = null; m1(); }
  else if (d.t1) { S.ty = d.t1; S.c1 = null; m1(); }
  else if (d.c1) { S.c1 = d.c1; m1(); }
  else if (d.p2) { S.p2 = d.p2; S.c2 = null; m2(); }
  else if (d.c2) { S.c2 = d.c2; m2(); }
});
m1(); m2(); m3();
}
