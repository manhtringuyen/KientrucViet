/* Dùng chung cho mọi trang */
const B = window.DATA;
const PER = ['Truyền thống','Thuộc địa Pháp','Miền Bắc 1954–86','Miền Nam 1954–86','Sau Đổi mới'];
const PCOL = ['#C9621C','#B58A12','#4E8A2B','#0E8A75','#2D6FC0'];
const TYP = ['Nhà ở','Công cộng','Tôn giáo – tín ngưỡng','Hành chính','Nghỉ dưỡng'];
const REG = ['Bắc Bộ','Trung Bộ','Nam Bộ'];
const GRP = {
 'I · Cảnh quan, bố cục':['Bố cục cân bằng','Bố cục có trục định hướng','Bố cục đối xứng','Bố cục phân tán','Điểm nhấn kết hợp cảnh quan','Giao thông gắn địa hình','Không gian mở với tự nhiên','Ưu tiên hướng tốt'],
 'II · Mặt bằng, không gian':['Mặt bằng hình học cơ bản','Giao thông phân cấp','Hành lang mở có mái','Không gian có tầng bậc','Không gian đệm có chiều sâu','Không gian linh hoạt đa năng','Tổ hợp linh hoạt đa chiều','Thông gió xuyên tường'],
 'III · Hình thức':['Cửa hình học cơ bản','Cửa rộng','Diện mái nổi bật','Mái vươn khỏi tường','Diện đứng phẳng được đổ bóng','Hình khối cân xứng','Nhấn mạnh tuyến ngang','Sử dụng nhịp điệu modul','Tỷ lệ thân thiện','Đột biến về hình học','Đường nét cách điệu biểu cảm cao','Màu trung tính','Màu tự nhiên'],
 'IV · Kết cấu, vật liệu, trang trí':['Kết cấu khung cột','Cấu tạo lắp ghép','Sử dụng vật liệu linh hoạt','Vật liệu địa phương','Hình thức trang trí linh hoạt theo vật liệu','Trang trí kết hợp vật liệu chủ đạo']
};
const G2 = {}; Object.entries(GRP).forEach(([g, a]) => a.forEach(x => G2[x] = g));
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const norm = s => String(s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d').replace(/Đ/g,'D').toLowerCase();
const $ = id => document.getElementById(id);
const pIdx = b => PER.indexOf(b.period);
const QS = new URLSearchParams(location.search);
const bUrl = b => `cong-trinh.html?id=${b.id}`;
const ph = (b, big) => b.img
  ? `<div class="ph"><img src="img/${b.img}.jpg" alt="${esc(b.name)}" loading="lazy"></div>`
  : `<div class="ph" style="background:${PCOL[pIdx(b)]}"><span>${big ? 'Chưa có ảnh trong bộ demo' : 'Chưa có ảnh'}</span></div>`;
const thumb = x => `<span class="th">${x.img ? `<img src="img/${x.img}.jpg" alt="" loading="lazy">` : `<span style="display:block;width:100%;height:100%;background:${PCOL[pIdx(x)]}"></span>`}</span>`;
const refA = (x, sub) => `<a class="ref-a" href="${bUrl(x)}">${thumb(x)}<span>${esc(x.name)}<br><span style="color:var(--mut);font-size:12px">${esc(sub ?? x.period)}</span></span></a>`;
/* Bản đồ: tìm theo tên + địa chỉ, không cần tọa độ */
function mapQuery(b) {
  const nm = b.name.replace(/\s*\(.*?\)\s*/g, ' ').replace(/[–—]/g, ' ').trim();
  const dc = b.dc && !/^(TP\.HCM|Hà Nội|Đồng Nai|TP\. Huế)$/.test(b.dc) ? b.dc : (b.prov || '');
  return `${nm}, ${dc}`.replace(/\s+/g, ' ');
}
const osmUrl = b => 'https://www.openstreetmap.org/search?query=' + encodeURIComponent(mapQuery(b));
const gmUrl = b => 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(mapQuery(b));

/* Album dùng chung (cấu hình trong assets/album.js) */
function makeAlbum(el, opt = {}) {
  const A = (window.ALBUM || []).filter(a => !opt.banner || a.dautrang !== false);
  if (!el || !A.length) return;
  let k = opt.start ? opt.start % A.length : 0, t = null;
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  el.insertAdjacentHTML('afterbegin', A.map((a, i) => `<img class="ai${i === k ? ' on' : ''}" src="${esc(a.anh)}" alt="${opt.banner ? '' : esc(a.chu)}" style="object-position:${esc(a.vitri || '50% 50%')}" ${i === k ? '' : 'loading="lazy"'}>`).join(''));
  el.insertAdjacentHTML('beforeend', `<div class="acap"></div>` + (A.length > 1 ? `<div class="albn"><button data-al="-1" aria-label="Ảnh trước">‹</button><span>${A.map((_, i) => `<button class="d" data-ai="${i}" aria-label="Ảnh ${i + 1}"></button>`).join('')}</span><button data-al="1" aria-label="Ảnh sau">›</button></div>` : ''));
  const imgs = el.querySelectorAll('img.ai'), dots = el.querySelectorAll('.albn .d'), cap = el.querySelector('.acap');
  const show = i => {
    k = (i + A.length) % A.length;
    imgs.forEach((m, j) => m.classList.toggle('on', j === k));
    dots.forEach((d, j) => d.setAttribute('aria-current', j === k));
    const a = A[k]; cap.innerHTML = a.lienket ? `<a href="${esc(a.lienket)}">${esc(a.chu)} →</a>` : esc(a.chu);
  };
  const play = () => { if (!still && A.length > 1) { clearInterval(t); t = setInterval(() => show(k + 1), window.ALBUM_TOC_DO || 6000); } };
  el.addEventListener('click', e => { const b = e.target.closest('.albn button'); if (!b) return; if (b.dataset.al) show(k + +b.dataset.al); else show(+b.dataset.ai); play(); });
  el.addEventListener('mouseenter', () => clearInterval(t)); el.addEventListener('mouseleave', play);
  el.addEventListener('focusin', () => clearInterval(t));
  show(k); play();
}

const PAGES = [['index.html','Trang chủ'],['tra-cuu.html','Tra cứu'],['cong-trinh.html','Hồ sơ công trình'],['thuoc-tinh.html','Các thuộc tính truyền thống'],['ba-truc.html','Các giải pháp ứng dụng'],['gioi-thieu.html','Giới thiệu về Đề án']];
function layout(cur, head) {
  const logo = `<svg width="26" height="18" viewBox="0 0 26 18" aria-hidden="true"><path d="M2 11 L13 3 L24 11" fill="none" stroke="#4FD1A0" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M4 15 H22" stroke="#E0A82A" stroke-width="2.4" stroke-linecap="round"/></svg>`;
  const nav = PAGES.slice(1).map(([h, l]) => `<a href="${h}"${h === cur ? ' aria-current="page"' : ''}>${l}</a>`).join('');
  const top = document.createElement('header'); top.className = 'top';
  top.innerHTML = `<div class="w nav"><b><a href="index.html">${logo}Kiến trúc Việt</a></b><span class="sp"></span><nav aria-label="Trang">${nav}</nav></div>` +
    (head ? `<div class="bnr" id="bnr"></div><div class="w pghd">${head.crumb ? `<div class="crumb">${head.crumb}</div>` : ''}<h1>${head.title}</h1>${head.sub ? `<p>${head.sub}</p>` : ''}</div><div class="w"><div class="bar" style="margin-bottom:0"></div></div>` : '');
  document.body.prepend(top);
  if (head) { top.classList.add('hasb'); makeAlbum($('bnr'), { banner: true, start: PAGES.findIndex(p => p[0] === cur) * 2 }); }
  const f = document.createElement('footer');
  f.innerHTML = `<div class="w fdis" role="note"><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M12 3 2 20h20L12 3z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M12 10v4.5M12 17.2v.3" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg><p><strong>Phiên bản website thử nghiệm không chính thức của Đề án VH.02.02/22-28 · Hội Kiến trúc sư Việt Nam.</strong> Bản demo tra cứu — dữ liệu chưa kiểm định để công bố. <strong>Tất cả các nội dung của trang web chưa được sự chấp thuận của Đề án VH.02.02/22-28 và Hội Kiến trúc sư Việt Nam.</strong></p></div>`;
  document.body.append(f);
}

/* Cảnh báo phiên bản thử nghiệm: hiện khi truy cập, ghi nhận "Đã hiểu" trong phiên trình duyệt */
(() => {
  const K = 'ktv-canh-bao-ok';
  let ok = false; try { ok = sessionStorage.getItem(K) === '1'; } catch (e) {}
  if (ok) return;
  const show = () => {
    const d = document.createElement('div');
    d.className = 'wmodal'; d.setAttribute('role', 'alertdialog'); d.setAttribute('aria-modal', 'true'); d.setAttribute('aria-labelledby', 'wm-t'); d.setAttribute('aria-describedby', 'wm-d');
    d.innerHTML = `<div class="wbox"><div class="wic"><svg viewBox="0 0 24 24" width="30" height="30" aria-hidden="true"><path d="M12 3 2 20h20L12 3z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M12 10v4.5M12 17.2v.3" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg></div>
    <h2 id="wm-t">Cảnh báo</h2>
    <p id="wm-d"><strong>Phiên bản website thử nghiệm không chính thức của Đề án VH.02.02/22-28 · Hội Kiến trúc sư Việt Nam.</strong> Bản demo tra cứu — dữ liệu chưa kiểm định để công bố. <strong>Tất cả các nội dung của trang web chưa được sự chấp thuận của Đề án VH.02.02/22-28 và Hội Kiến trúc sư Việt Nam.</strong></p>
    <div class="wbt"><button type="button" class="wno">Không hiểu</button><button type="button" class="wok">Đã hiểu</button></div></div>`;
    document.body.appendChild(d); document.documentElement.classList.add('wlock');
    const okB = d.querySelector('.wok'); okB.focus();
    d.addEventListener('keydown', e => { if (e.key === 'Tab') { const b = [...d.querySelectorAll('button')]; const i = b.indexOf(document.activeElement); e.preventDefault(); b[(i + (e.shiftKey ? b.length - 1 : 1)) % b.length].focus(); } });
    okB.onclick = () => { try { sessionStorage.setItem(K, '1'); } catch (e) {} d.remove(); document.documentElement.classList.remove('wlock'); };
    d.querySelector('.wno').onclick = () => {
      document.documentElement.classList.add('wlock');
      document.body.innerHTML = `<div class="wend"><h1>Đã dừng truy cập</h1><p>Bạn đã chọn không tiếp tục. Nội dung của trang thử nghiệm sẽ không được hiển thị.</p><p>Có thể đóng thẻ trình duyệt này. Nếu muốn xem lại, hãy tải lại trang và chọn “Đã hiểu”.</p></div>`;
      try { window.close(); } catch (e) {}
    };
  };
  if (document.body) show(); else document.addEventListener('DOMContentLoaded', show);
})();
