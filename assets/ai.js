{
/* Gợi ý thiết kế với AI: ngữ pháp prompt truyền thống.
   Website không gọi dịch vụ AI nào; mọi thứ chạy trong trình duyệt từ dữ liệu sẵn có. */
const AXD = window.AX, AXL = AXD.AX, CK = AXD.CK, TYN = AXD.TYN, GL = AXD.GL || {};
const CHAIN = (window.TT && window.TT.chain) || [];
const BY_ID = {}; B.forEach(b => BY_ID[b.id] = b);
const DV = 'web-2026.12';
/* địa chỉ công khai của trang (khi chạy thử trên máy, prompt vẫn trỏ về bản đăng trên GitHub Pages) */
const PAGE = (/^(localhost|127\.0\.0\.1)$/.test(location.hostname) || location.protocol === 'file:') ? 'https://manhtringuyen.github.io/KientrucViet/goi-y-ai.html' : location.origin + location.pathname;
const TYK = ['NO', 'TG', 'GD', 'HC', 'ND'];
const CKN = {}; CK.forEach(c => CKN[c[0]] = c[1]);
/* đặc trưng → khái niệm trong chuỗi kế thừa (assets/tt-data.js, 10 khái niệm × 5 giai đoạn) */
const CH = { gio:[0], hoagio:[0], chuyentiep:[1], hien:[1,7], mai:[2], thaptang:[2], truc:[3], dalop:[3], santt:[3], phantan:[3], thiennhien:[4], mo:[4], dana:[4], dachieu:[4], dacrong:[5], cua:[6], vatlieu:[8], hoavan:[9] };
const OPS = {
  GI: { n: 'Giữ', h: 'Bảo tồn', d: 'Duy trì biểu hiện gốc, chỉ cập nhật kỹ thuật và vật liệu.',
        t: ['Với mỗi đặc trưng, xác định biểu hiện gốc tiêu biểu nhất trong chuỗi 5 giai đoạn và lý do chọn.', 'Đề xuất cách giữ nguyên tổ chức không gian và hình thức của biểu hiện đó trong dự án, chỉ cập nhật kỹ thuật, vật liệu, tiện nghi cần thiết.', 'Nêu rõ phần nào giữ nguyên, phần nào cập nhật và vì sao.'] },
  CV: { n: 'Chuyển vị', h: 'Hiện tại · Phát huy', d: 'Rút nguyên lý → kiểm tra nguyên lý còn hiệu lực → thể hiện bằng hình thức, vật liệu, kỹ thuật đương đại.',
        t: ['Trừu tượng hóa nguyên lý: đặc trưng giải quyết vấn đề gì — vi khí hậu, tổ chức không gian, trải nghiệm tiếp cận hay ý nghĩa văn hóa – xã hội.', 'Kiểm tra hiệu lực: nguyên lý còn đúng với dự án không (địa hình, khí hậu, quy mô, người sử dụng)? Nếu chỉ đúng một phần, nêu điều kiện.', 'Chuyển vị: thể hiện nguyên lý bằng không gian, hình thức, vật liệu, kỹ thuật đương đại; dùng chuỗi biểu hiện 5 giai đoạn làm tiền lệ cho cách chuyển vị.', 'Tổng hợp thành 3 phương án khác nhau về mức độ biến đổi: (a) gần biểu hiện gốc; (b) biến đổi vừa; (c) chỉ giữ nguyên lý, hình thức hoàn toàn mới.'] },
  TH: { n: 'Tổ hợp', h: 'Tương lai · Sáng tạo', d: 'Kết hợp nhiều đặc trưng thành cấu trúc không gian mới; nêu rõ giá trị mới được tạo ra.',
        t: ['Xác định các cặp hoặc nhóm đặc trưng có thể kết hợp, ưu tiên kết hợp giữa các nhóm yếu tố khác nhau (tổng thể × không gian × hình thức × vật liệu).', 'Đề xuất 2–3 tổ hợp mới. Với mỗi tổ hợp, nêu rõ GIÁ TRỊ MỚI được tạo ra về sử dụng, môi trường, xã hội hoặc công nghệ — không chỉ hình thức mới.', 'Dựa vào hướng sáng tạo đã có trong dữ liệu; chỗ nào dữ liệu ghi "Không có dữ liệu" thì phần đề xuất phải gắn nhãn [Suy diễn].', 'Kiểm soát: đánh giá sơ bộ mỗi tổ hợp về công năng, kết cấu, môi trường, an toàn, kinh tế; nêu rủi ro chính.'] },
  DB: { n: 'Đột biến', h: 'Tương lai · Sáng tạo', d: 'Biến đổi mạnh có kiểm soát, lấy các đột phá trong lịch sử làm tiền lệ.',
        t: ['Trong chuỗi 5 giai đoạn, chỉ ra những lần một đặc trưng được biến đổi mạnh nhất (đột phá) và điều kiện làm nên đột phá đó.', 'Đề xuất 1–2 biến đổi mạnh có kiểm soát cho dự án, giữ được nguyên lý cốt lõi nhưng thay đổi căn bản hình thức, cấu trúc hoặc vật liệu.', 'Nêu giá trị mới tạo ra và điều kiện để biến đổi không phá vỡ nguyên lý.', 'Kiểm soát: công năng, kết cấu, môi trường, an toàn, kinh tế; nêu rủi ro chính.'] }
};
const OUTS = {
  NL: ['Phân tích nguyên lý', 'Tập trung vào nguyên lý và điều kiện áp dụng; chưa cần đề xuất phương án chi tiết.'],
  PA: ['Phương án không gian', 'Mỗi phương án mô tả theo 4 nhóm yếu tố: (I) tổng thể – cảnh quan; (II) mặt bằng – không gian; (III) hình thức – hình khối; (IV) kết cấu – vật liệu – trang trí. Mô tả đủ rõ để phác được sơ đồ tổng mặt bằng và một mặt cắt điển hình.'],
  PB: ['Phản biện phương án', 'Phản biện phương án do kiến trúc sư mô tả ở cuối prompt: nhận diện các đặc trưng có trong phương án; phân loại từng chỗ là (a) phát huy nguyên lý, (b) làm mới có giá trị, hay (c) sao chép hình thức; chỉ ra chỗ cần cải thiện.'],
  TS: ['Tham số cho công cụ BIM', 'Sau phần phương án, điền giá trị cho các "Tham số thiết kế cần xác định" ở Khối 3 và trả về MỘT khối JSON hợp lệ dạng {"ma_prompt": "...", "tham_so": [{"ma_dac_trung": "...", "ten": "...", "gia_tri": ..., "don_vi": "...", "can_cu": "du_lieu" | "suy_dien", "ly_do": "..."}]}. Khối JSON này được nạp vào công cụ thiết kế tham số hoặc BIM (qua script/API của nền tảng như Dynamo, Grasshopper, Python) để dựng phương án; kiến trúc sư kiểm tra từng giá trị trước khi dùng. Giá trị nào không có trong dữ liệu Đề án phải ghi can_cu = "suy_dien".'],
  HA: ['Prompt hình ảnh', 'Sau phần phương án, viết MỘT prompt tiếng Anh (tối đa 120 từ) cho mô hình tạo ảnh, mô tả góc nhìn, ánh sáng, vật liệu và chất cảm, tổ chức lớp không gian, tỷ lệ con người. KHÔNG dùng các cụm "traditional Vietnamese style", "pagoda roof", "curved roof", "dragon", "oriental"; diễn đạt nguyên lý bằng hình thái cụ thể (ví dụ "deep shaded veranda", "layered courtyards stepping down the slope"). Kết thúc bằng câu: "Moodboard only — not a design proposal."']
};
const VUNG = ['Bắc Bộ', 'Trung Bộ', 'Nam Bộ'];
/* Kênh BIM & thiết kế tham số: thực thể IFC gợi ý và tham số thiết kế (ô trống để kiến trúc sư hoặc AI điền, có căn cứ) */
const PSET = 'KTV_DacTrung';
const IFCE = { truc:['IFCSITE','IFCBUILDING','IFCSPACE'], dalop:['IFCSITE','IFCBUILDING','IFCSPACE','IFCSPATIALZONE'], santt:['IFCSITE','IFCBUILDING','IFCSPACE'], diemnhan:['IFCSITE','IFCGEOGRAPHICELEMENT','IFCSPACE'], thiennhien:['IFCSITE','IFCSPACE','IFCGEOGRAPHICELEMENT'], dachieu:['IFCBUILDING','IFCSPACE','IFCSPATIALZONE'], phantan:['IFCSITE','IFCBUILDING','IFCSPACE'], chuyentiep:['IFCSPACE','IFCSPATIALZONE'], gio:['IFCSPACE','IFCWINDOW','IFCOPENINGELEMENT'], mo:['IFCSPACE'], dana:['IFCSPACE'], thaptang:['IFCBUILDING','IFCROOF'], canxung:['IFCBUILDING'], dacrong:['IFCWALL','IFCCURTAINWALL','IFCBUILDING'], mai:['IFCROOF','IFCSLAB'], hoagio:['IFCWALL','IFCSHADINGDEVICE','IFCCOVERING','IFCBUILDINGELEMENTPROXY'], cua:['IFCWINDOW','IFCDOOR'], hien:['IFCSPACE','IFCCOLUMN','IFCSLAB'], tyle:['IFCBUILDING'], vatlieu:['IFCWALL','IFCCOLUMN','IFCSLAB','IFCBEAM','IFCCOVERING'], hoavan:['IFCCOVERING','IFCWALL','IFCSHADINGDEVICE','IFCBUILDINGELEMENTPROXY'] };
const TS = { truc:[['huong_truc_chinh','độ (so với Bắc)']], dalop:[['so_lop_khong_gian','lớp'],['trinh_tu_tiep_can','mô tả']], santt:[['dien_tich_san_trung_tam','m²']], diemnhan:[['loai_diem_nhan','mô tả'],['vi_tri_hoi_tu_tam_nhin','mô tả']], thiennhien:[['ty_le_cay_xanh_mat_nuoc','%'],['cay_hien_huu_giu_lai','cây']], dachieu:[['so_huong_ket_noi','hướng']], phantan:[['so_khoi_chinh','khối'],['chieu_dai_hanh_lang_noi','m']], chuyentiep:[['chieu_sau_vung_dem','m'],['ty_le_dien_tich_vung_dem','%']], gio:[['huong_gio_chu_dao','độ'],['ty_le_cua_don_gio_thoat_gio','%']], mo:[['ty_le_khong_gian_mo','%']], dana:[['dien_tich_linh_hoat','m²'],['so_cau_hinh_su_dung','cấu hình']], thaptang:[['so_tang_toi_da','tầng'],['do_vuon_mai','m']], canxung:[['truc_doi_xung','mô tả']], dacrong:[['mo_dun_mat_dung','m'],['ty_le_dac_rong','%']], mai:[['do_doc_mai','độ'],['do_vuon_mai','m']], hoagio:[['do_rong_lop_loc','%'],['chieu_sau_lop_loc','m'],['huong_mat_dung_ap_dung','hướng']], cua:[['ty_le_cua_tren_tuong','%'],['chieu_cao_o_thoang','m']], hien:[['chieu_sau_hien','m'],['buoc_cot','m']], tyle:[['chieu_cao_tang','m']], vatlieu:[['vat_lieu_chinh','danh sách'],['nguon_vat_lieu_ban_kinh','km']], hoavan:[['mo_tip_nguon','mô tả'],['ky_thuat_che_tac','mô tả']] };
const BAD = ['đầu đao', 'mái cong', 'giả gỗ', 'giả đá', 'giả cổ', 'rồng', 'pagoda roof', 'curved roof', 'traditional vietnamese style', 'oriental'];

/* ví dụ nạp sẵn: Bắc – Trung – Nam */
const EX = [
  { lb: 'Bắc Bộ · Nghỉ dưỡng ven hồ', ty: 'ND', vung: 'Bắc Bộ', dd: 'ven đô Hà Nội, khu vực Ba Vì – Sơn Tây', bc: 'đồi dốc thoải giáp hồ; mùa hè nóng ẩm, mùa đông lạnh có gió mùa Đông Bắc', qm: 'khoảng 20 phòng nghỉ dạng nhà thấp tầng (1–2 tầng), nhà đón tiếp, nhà ăn, spa nhỏ', rb: 'ưu tiên đá ong, gạch, tre, gỗ; thi công phần lớn bằng thợ địa phương; ngân sách trung bình', op: 'CV', k: ['dalop', 'thiennhien', 'chuyentiep', 'hoagio', 'vatlieu'], out: 'PA' },
  { lb: 'Trung Bộ · Trường tiểu học vùng bão lũ', ty: 'GD', vung: 'Trung Bộ', dd: 'xã ven sông thuộc huyện Duy Xuyên, Quảng Nam', bc: 'đồng bằng ven sông, ngập lụt hằng năm 1–1,5 m, bão mạnh; nắng gắt và gió Lào mùa hè', qm: 'trường tiểu học 15 lớp (khoảng 500 học sinh), 2 tầng; phòng học tầng trên làm nơi tránh lũ cho cộng đồng', rb: 'kết cấu chịu bão lũ, khung bê tông cốt thép kết hợp vật liệu địa phương; ngân sách công hạn chế', op: 'TH', k: ['dalop', 'santt', 'mo', 'hoagio', 'chuyentiep'], out: 'PA' },
  { lb: 'Nam Bộ · Nhà phố nhiều thế hệ', ty: 'NO', vung: 'Nam Bộ', dd: 'hẻm rộng 4 m, quận Bình Thạnh, TP. Hồ Chí Minh', bc: 'lô đất ống 4 × 20 m hướng Tây; nóng ẩm quanh năm, mưa lớn theo mùa; mật độ xây dựng cao, hai bên tường giáp ranh', qm: 'nhà ở 3 thế hệ (6 người), 4 tầng', rb: 'tường giáp ranh hai bên; chi phí vận hành thấp, hạn chế dùng điều hòa', op: 'CV', k: ['chuyentiep', 'gio', 'hoagio', 'cua', 'dana'], out: 'PA' }
];

const S = { ty: 'ND', vung: 'Bắc Bộ', dd: '', bc: '', qm: '', rb: '', op: 'CV', k: [], out: 'PA', pb: '' };
const feats = ty => AXL.filter(e => e.ty === ty);
const feat = (ty, k) => AXL.find(e => e.ty === ty && e.k === k);
const fcode = e => `${e.ty}-${e.code}`;
const lvCol = lv => lv === 'Ưu tiên' ? '#15936B' : lv === 'Có điều kiện' ? '#9ACDB9' : '#D9E3DE';
const nd = v => (v && String(v).trim()) ? String(v).trim() : 'Không có dữ liệu';
const grn = (ty, g) => ['', 'I', 'II', 'III', 'IV', 'V'][g] + ' · ' + (GL[ty + '|' + g] || '');

/* mã prompt tự mô tả: P-<loại hình>-<toán tử>-<mã đặc trưng>-<4 ký tự kiểm tra> */
function h4(s) { let h = 2166136261; for (const c of s) { h ^= c.codePointAt(0); h = Math.imul(h, 16777619) >>> 0; } return h.toString(36).toUpperCase().padStart(4, '0').slice(-4); }
function pcode(st) {
  const codes = st.k.map(k => feat(st.ty, k)).filter(Boolean).map(e => e.code).join('.');
  return `P-${st.ty}-${st.op}-${codes || '0'}-${h4([DV, st.vung, st.dd, st.bc, st.qm, st.rb, st.out, st.pb].join('|'))}`;
}
function parseCode(c) {
  const m = String(c || '').trim().toUpperCase().match(/^P-(NO|TG|GD|HC|ND)-(GI|CV|TH|DB)-([A-Z0-9.]+)-([A-Z0-9]{4})$/);
  if (!m) return null;
  const fs = m[3].split('.').map(code => AXL.find(e => e.ty === m[1] && e.code === code)).filter(Boolean);
  return { ty: m[1], op: m[2], fs, chk: m[4] };
}
/* tập mã đã nhúng của một prompt */
function embedded(ty, fs) {
  const F = new Set(fs.map(fcode)), C = new Set();
  fs.forEach(e => (CH[e.k] || []).forEach(i => (CHAIN[i] ? CHAIN[i].p : []).forEach(p => p.pick && C.add('CT-' + p.pick.id))));
  return { F, C };
}

/* ---------- Khối 3: dữ liệu nhúng ---------- */
function featBlock(e) {
  const L = [];
  L.push(`[${fcode(e)}] ${e.name} — Nhóm ${grn(e.ty, e.g)} — F1–F5: ${(e.f || []).join('-')} (${e.tot ?? '?'}/15) — ${nd(e.lv)}`);
  L.push(`Giá trị khai thác: ${nd(e.gt)}`);
  L.push(`Quá khứ · Nguyên lý truyền thống: ${nd(e.nl)}`);
  L.push(`Hiện tại · Giải pháp phát huy: ${nd(e.ph)}${e.phx ? ` (tham chiếu: ${e.phx})` : ''}`);
  L.push(`Tương lai · Hướng sáng tạo: ${nd(e.st)}${e.stx ? ` (tham chiếu: ${e.stx})` : ''}`);
  if (e.pv) L.push(`Phạm vi áp dụng: ${e.pv}`);
  L.push(`Điều kiện áp dụng: ${nd(e.dk)}`);
  const ch = (CH[e.k] || []).map(i => CHAIN[i]).filter(Boolean);
  if (!ch.length) L.push('Chuỗi biểu hiện qua 5 giai đoạn: Không có dữ liệu.');
  ch.forEach(c => {
    L.push(`Chuỗi biểu hiện qua 5 giai đoạn (khái niệm "${c.k}"):`);
    c.p.forEach((p, i) => L.push(`  - ${PER[i]}: ${nd(p.t)} — dẫn chứng: ${nd(p.ct)}${p.pick ? `; hồ sơ trên website: [CT-${p.pick.id}] ${p.pick.name}` : ''}`));
  });
  if (TS[e.k]) L.push(`Tham số thiết kế cần xác định (dữ liệu Đề án không cho giá trị; kiến trúc sư hoặc AI đề xuất, có căn cứ): ${TS[e.k].map(([n, u]) => `${n} (${u})`).join('; ')}`);
  if (IFCE[e.k]) L.push(`Thực thể BIM/IFC gợi ý để gắn mã ${fcode(e)}: ${IFCE[e.k].join(', ')} (bộ thuộc tính ${PSET}).`);
  L.push(`Nguồn: Báo cáo tổng hợp 2026, Chương V${e.pg ? `, tr. ${e.pg}` : ''}; chuỗi kế thừa: Báo cáo tổng hợp 2025.`);
  return L.join('\n');
}
function block3(st) {
  const fs = st.k.map(k => feat(st.ty, k)).filter(Boolean);
  return [
    '3a. DỰ ÁN CẦN TƯ VẤN',
    `- Loại hình đương đại: ${TYN[st.ty]}`,
    `- Vùng: ${st.vung}${st.dd ? ` — ${st.dd}` : ''}`,
    `- Địa hình, khí hậu, môi trường: ${nd(st.bc)}`,
    `- Quy mô, người sử dụng: ${nd(st.qm)}`,
    `- Ràng buộc: ${nd(st.rb)}`,
    `- Toán tử: ${OPS[st.op].n.toUpperCase()} (${OPS[st.op].h})`,
    '',
    '3b. CÁCH ĐỌC ĐIỂM: thang 0–3 cho mỗi tiêu chí F1 Công năng đương đại · F2 Văn hóa, xã hội, lối sống · F3 Môi trường, bền vững · F4 Hình thái, xu hướng đương đại · F5 Công nghệ, chuyển hóa sáng tạo; tối đa 15. Mức Ưu tiên / Có điều kiện do Báo cáo 2026 xếp cho từng loại hình.',
    '',
    '3c. CÁC ĐẶC TRƯNG ĐÃ CHỌN',
    ...fs.map(e => featBlock(e) + '\n')
  ].join('\n');
}

/* ---------- Ghép prompt sáu khối ---------- */
function build(st) {
  const code = pcode(st), O = OPS[st.op], url = PAGE + '?p=' + code + '#kiem-tra';
  const K = [];
  K.push(`#PROMPT v0.1 | Mã: ${code} | Loại hình: ${TYN[st.ty]} | Toán tử: ${O.n} | Đầu ra: ${OUTS[st.out][0]}`);
  K.push(`Dữ liệu: ${DV} — Đề án VH.02.02/22-28, Hội Kiến trúc sư Việt Nam (Báo cáo tổng hợp 2025, 2026)`);
  K.push(`Kiểm tra kết quả: ${url}`);
  K.push('Lưu ý: prompt được sinh từ dữ liệu Đề án; kết quả do AI và người dùng tạo ra, không phải khuyến nghị của Đề án.');
  K.push('', '=== KHỐI 1 — VAI TRÒ ===',
    'Bạn là kiến trúc sư tư vấn, am hiểu lịch sử và lý luận kiến trúc Việt Nam qua năm giai đoạn: Truyền thống, Thuộc địa Pháp, Miền Bắc 1954–1986, Miền Nam 1954–1986, Sau Đổi mới. Bạn làm việc với dữ liệu của Đề án "Bảo tồn, phát huy, làm mới trong phát triển kiến trúc Việt Nam" (Hội Kiến trúc sư Việt Nam, mã VH.02.02/22-28). Người hỏi là kiến trúc sư hành nghề; trả lời bằng ngôn ngữ chuyên môn, cụ thể.');
  K.push('', '=== KHỐI 2 — QUAN ĐIỂM CỦA ĐỀ ÁN ===',
    '1. Kiến trúc Việt Nam phát triển theo cơ chế tiếp biến – giao thoa, không đứt đoạn; mỗi giá trị truyền thống có một chuỗi biểu hiện thay đổi qua các giai đoạn.',
    '2. Truyền thống không phải kho hình mẫu để sao chép, mà là kho nguyên lý để vận dụng. Ba bước: Quá khứ – khai thác nguyên lý; Hiện tại – phát huy bằng giải pháp phù hợp; Tương lai – sáng tạo hướng ứng dụng mới.',
    '3. Đề án phê phán việc sao chép hình thức: đầu đao, mái cong, giả vật liệu, mô-típ trang trí dùng như "dấu hiệu bản sắc" mà không có nguyên lý.',
    '4. Kế thừa có chọn lọc; sáng tạo và ứng dụng công nghệ có kiểm soát — kiểm chứng được về công năng, kết cấu, môi trường, an toàn, kinh tế.',
    '5. Ưu tiên giải pháp khí hậu thụ động (hiên, sảnh, sân trong, giếng trời, lô-gia), cảnh quan bền vững, mặt bằng mở, linh hoạt, thích ứng địa hình.');
  K.push('', '=== KHỐI 3 — DỮ LIỆU ===', block3(st));
  K.push('=== KHỐI 4 — NHIỆM VỤ ===', `Toán tử ${O.n.toUpperCase()} (${O.h}) — ${O.d}`);
  O.t.forEach((t, i) => K.push(`${i + 1}. ${t}`));
  K.push(`Loại đầu ra — ${OUTS[st.out][0]}: ${OUTS[st.out][1]}`);
  if (st.out === 'PB') K.push('', 'PHƯƠNG ÁN CẦN PHẢN BIỆN:', nd(st.pb));
  K.push('', '=== KHỐI 5 — RÀNG BUỘC ===',
    '1. Chỉ dùng Khối 3 làm căn cứ. Khi nêu đặc trưng hoặc công trình, ghi mã trong ngoặc vuông, ví dụ [' + (st.k[0] && feat(st.ty, st.k[0]) ? fcode(feat(st.ty, st.k[0])) : st.ty + '-TT1') + '], [CT-12].',
    '2. Mọi nhận định không có trong dữ liệu phải gắn nhãn [Suy diễn].',
    '3. Không bịa tên công trình, niên đại, tác giả, số liệu. Ô ghi "Không có dữ liệu" thì nói rõ là thiếu.',
    '4. Không đề xuất sao chép nguyên dạng mái cong, đầu đao, giả vật liệu, mô-típ trang trí không gắn với nguyên lý.',
    '5. Không tạo thuộc tính, đặc trưng mới ngoài danh mục; nếu thấy cần, ghi riêng ở mục E.',
    '6. Không nêu thương hiệu, nhà sản xuất, nhà cung cấp cụ thể.',
    '7. Nếu không đủ dữ liệu để thực hiện một bước, nói rõ thiếu gì.');
  K.push('', '=== KHỐI 6 — ĐỊNH DẠNG ĐẦU RA (tiếng Việt) ===',
    'A. BẢNG GIẢI PHÁP: | # | Đặc trưng [mã] | Nguyên lý | Giải pháp đề xuất (không gian / hình thức / cấu trúc) | Dẫn chứng [mã] | Giới hạn áp dụng | Căn cứ (Dữ liệu / Suy diễn) |',
    'B. PHƯƠNG ÁN hoặc NỘI DUNG CHÍNH theo loại đầu ra ở Khối 4 (mỗi phương án tối đa 250 từ).',
    'C. TỰ ĐÁNH GIÁ theo 6 nhóm giá trị của Đề án (chấm ngang nhau; Cao / Trung bình / Thấp + 1 câu lý do): Lịch sử · Văn hóa – kinh tế – xã hội · Nghệ thuật kiến trúc · Sử dụng · Công nghệ – kỹ thuật – vật liệu · Thích ứng đương đại.',
    'D. CÁC ĐIỂM SUY DIỄN CẦN KIẾN TRÚC SƯ KIỂM TRA.',
    'E. ĐỀ XUẤT ĐẶC TRƯNG MỚI (nếu có) — tách riêng, cần hội đồng xem xét.',
    'F. PHIẾU KHAI BÁO (bắt buộc, đặt cuối cùng, đúng định dạng, mỗi nhận định một dòng):',
    `#KHAI_BAO v0.1 | prompt: ${code}`,
    '<số thứ tự> | <mã hoặc —> | <du_lieu hoặc suy_dien> | <nội dung ngắn>');
  return { code, text: K.join('\n') };
}
/* ---------- Kênh BIM: gói tham số JSON + IDS (buildingSMART IDS 1.0) ---------- */
function chainRefs(e) {
  const R = [];
  (CH[e.k] || []).forEach(i => (CHAIN[i] ? CHAIN[i].p : []).forEach((p, j) => { if (p.pick) R.push({ ma: 'CT-' + p.pick.id, ten: p.pick.name, giai_doan: PER[j] }); }));
  return R;
}
function paramJson(st) {
  const fs = st.k.map(k => feat(st.ty, k)).filter(Boolean), code = pcode(st);
  return {
    schema: 'ktv-goi-tham-so/0.1', ma_prompt: code, du_lieu: DV,
    nguon: 'Đề án VH.02.02/22-28, Hội Kiến trúc sư Việt Nam — Báo cáo tổng hợp 2025, 2026',
    mien_tru: 'Gói tham số sinh từ dữ liệu Đề án; các giá trị tham số để trống (null) do kiến trúc sư hoặc AI điền và chịu trách nhiệm; không phải khuyến nghị của Đề án.',
    du_an: { loai_hinh: TYN[st.ty], vung: st.vung, dia_diem: st.dd || null, boi_canh: st.bc || null, quy_mo: st.qm || null, rang_buoc: st.rb || null },
    toan_tu: { ma: st.op, ten: OPS[st.op].n, noi_ham: OPS[st.op].h, thao_tac: OPS[st.op].d },
    bim: { property_set: PSET, thuoc_tinh: [['MaDacTrung', 'IfcLabel', 'mã đặc trưng, ví dụ ' + (fs[0] ? fcode(fs[0]) : 'ND-CN2')], ['ToanTu', 'IfcLabel', 'GI | CV | TH | DB'], ['MaPrompt', 'IfcLabel', code], ['CanCu', 'IfcLabel', 'du_lieu | suy_dien | kts']].map(([ten, kieu, gia_tri]) => ({ ten, kieu, gia_tri })), ids: `ids-${code}.ids` },
    dac_trung: fs.map(e => ({
      ma: fcode(e), ten: e.name, nhom: grn(e.ty, e.g), muc: e.lv || null, diem_F1_F5: e.f || null, tong_diem: e.tot ?? null,
      thuoc_tinh_kien_truc: (CK.find(c => c[0] === e.k) || [0, 0, []])[2],
      gia_tri_khai_thac: e.gt || null, nguyen_ly: e.nl || null, giai_phap_phat_huy: e.ph || null, huong_sang_tao: e.st || null,
      pham_vi: e.pv || null, dieu_kien: e.dk || null, thuc_the_ifc: IFCE[e.k] || [],
      cong_trinh_dan_chung: chainRefs(e),
      tham_so_thiet_ke: (TS[e.k] || []).map(([ten, don_vi]) => ({ ten, don_vi, gia_tri: null, can_cu: null, ly_do: null }))
    }))
  };
}
const xe = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
function idsXml(st) {
  const fs = st.k.map(k => feat(st.ty, k)).filter(Boolean), code = pcode(st);
  const prop = (name, val, dt = 'IFCLABEL') => `<property dataType="${dt}"><propertySet><simpleValue>${PSET}</simpleValue></propertySet><baseName><simpleValue>${name}</simpleValue></baseName>${val == null ? '' : `<value>${val}</value>`}</property>`;
  const sv = v => `<simpleValue>${xe(v)}</simpleValue>`;
  const en = L => `<xs:restriction base="xs:string">${L.map(v => `<xs:enumeration value="${xe(v)}"/>`).join('')}</xs:restriction>`;
  const today = new Date().toISOString().slice(0, 10);
  const specs = fs.map(e => `
  <specification name="${xe(fcode(e) + ' · ' + e.name)}" ifcVersion="IFC4 IFC4X3_ADD2" description="${xe('Mô hình phải có ít nhất một phần tử gắn mã ' + fcode(e) + '; phần tử đó thuộc nhóm thực thể gợi ý và ghi đúng mã prompt.')}" instructions="${xe('Gắn bộ thuộc tính ' + PSET + ' cho phần tử thể hiện đặc trưng: ' + (IFCE[e.k] || []).join(', '))}">
   <applicability minOccurs="1" maxOccurs="unbounded">${prop('MaDacTrung', sv(fcode(e)))}</applicability>
   <requirements>
    <entity><name>${en(IFCE[e.k] || ['IFCBUILDINGELEMENTPROXY'])}</name></entity>
    ${prop('MaPrompt', sv(code))}
    ${prop('CanCu', en(['du_lieu', 'suy_dien', 'kts']))}
   </requirements>
  </specification>`).join('');
  return `<?xml version="1.0" encoding="UTF-8"?>
<ids xmlns="http://standards.buildingsmart.org/IDS" xmlns:xs="http://www.w3.org/2001/XMLSchema" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xsi:schemaLocation="http://standards.buildingsmart.org/IDS http://standards.buildingsmart.org/IDS/1.0/ids.xsd">
 <info>
  <title>${xe('Yêu cầu thông tin ' + code)}</title>
  <copyright>${xe('Dữ liệu: Đề án VH.02.02/22-28, Hội Kiến trúc sư Việt Nam')}</copyright>
  <version>${DV}</version>
  <description>${xe('Kiểm tra mô hình IFC có gắn đúng các đặc trưng kiến trúc của prompt ' + code + ' (' + TYN[st.ty] + ', toán tử ' + OPS[st.op].n + '). Chỉ kiểm tra việc khai báo, không đánh giá chất lượng thiết kế.')}</description>
  <date>${today}</date>
  <purpose>${xe('Truy nguyên phương án BIM về dữ liệu Đề án')}</purpose>
 </info>
 <specifications>${specs}
  <specification name="${xe('Mã đặc trưng hợp lệ')}" ifcVersion="IFC4 IFC4X3_ADD2" description="${xe('Mọi phần tử có ' + PSET + ' phải mang mã thuộc tập đặc trưng của prompt.')}">
   <applicability minOccurs="0" maxOccurs="unbounded">${prop('MaDacTrung', null)}</applicability>
   <requirements>${prop('MaDacTrung', en(fs.map(fcode)))}</requirements>
  </specification>
 </specifications>
</ids>
`;
}
function dl(name, text, type) {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([text], { type: type + ';charset=utf-8' }));
  a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 2000);
}
window.KTV_AI = { paramJson: () => paramJson(S), idsXml: () => idsXml(S), build: () => build(S) };
function shareUrl(st) {
  const q = new URLSearchParams({ ty: st.ty, op: st.op, k: st.k.join(','), out: st.out, vung: st.vung });
  ['dd', 'bc', 'qm', 'rb', 'pb'].forEach(f => { if (st[f]) q.set(f, st[f]); });
  return location.origin + location.pathname + '?' + q.toString();
}

/* ---------- Giao diện bộ soạn ---------- */
const chips = (id, list, cur, key) => { $(id).innerHTML = list.map(([v, l]) => `<button type="button" class="chip" data-${key}="${esc(v)}" aria-pressed="${v === cur}">${esc(l)}</button>`).join(''); };
function renderForm() {
  chips('f-ty', TYK.map(k => [k, TYN[k]]), S.ty, 'ty');
  chips('f-vung', VUNG.map(v => [v, v]), S.vung, 'vung');
  chips('f-op', Object.entries(OPS).map(([k, o]) => [k, `${o.n} · ${o.h}`]), S.op, 'op');
  chips('f-out', Object.entries(OUTS).map(([k, o]) => [k, o[0]]), S.out, 'out');
  $('op-hint').textContent = OPS[S.op].d;
  $('pb-wrap').hidden = S.out !== 'PB';
  const F = feats(S.ty);
  $('f-k').innerHTML = [1, 2, 3, 4, 5].map(g => {
    const L = F.filter(e => e.g === g); if (!L.length) return '';
    return `<div class="kg"><b>${esc(grn(S.ty, g))}</b>${L.map(e => `<button type="button" data-k="${e.k}" aria-pressed="${S.k.includes(e.k)}" title="${esc(e.lv || '')} · F1–F5 ${(e.f || []).join('-')}"><span class="dot" style="background:${lvCol(e.lv)}"></span><span>${esc(e.name)}</span><code>${esc(e.code)} · ${e.tot ?? ''}</code></button>`).join('')}</div>`;
  }).join('');
  $('k-cnt').textContent = `${S.k.length}/5`;
  ['dd', 'bc', 'qm', 'rb', 'pb'].forEach(f => { const el = $('f-' + f); if (el.value !== S[f]) el.value = S[f]; });
  renderPrompt(renderForm.upd);
}
function renderPrompt(upd) {
  const { code, text } = build(S);
  $('p-code').textContent = code;
  $('p-len').textContent = `· ${text.length.toLocaleString('vi-VN')} ký tự`;
  $('p-out').textContent = S.k.length ? text : 'Chọn ít nhất một đặc trưng ở bước 4 để soạn prompt.';
  $('b-chk').href = `?${new URLSearchParams({ p: code })}#kiem-tra`;
  $('b-phieu').href = `?${new URLSearchParams({ p: code })}#phieu`;
  if (upd) history.replaceState(null, '', shareUrl(S).replace(location.origin + location.pathname, '') + (location.hash || ''));
}
function msg(t) { $('p-msg').textContent = t; clearTimeout(msg.t); msg.t = setTimeout(() => $('p-msg').textContent = '', 3500); }
async function copy(t, ok) { try { await navigator.clipboard.writeText(t); msg(ok); } catch (e) { msg('Trình duyệt không cho sao chép tự động; hãy chọn và sao chép thủ công.'); } }

$('aif').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  if (b.dataset.ty) { S.ty = b.dataset.ty; S.k = S.k.filter(k => feat(S.ty, k)); }
  else if (b.dataset.vung) S.vung = b.dataset.vung;
  else if (b.dataset.op) S.op = b.dataset.op;
  else if (b.dataset.out) S.out = b.dataset.out;
  else if (b.dataset.k) {
    const k = b.dataset.k;
    if (S.k.includes(k)) S.k = S.k.filter(x => x !== k);
    else if (S.k.length < 5) S.k.push(k); else { msg('Chọn tối đa 5 đặc trưng.'); return; }
  } else return;
  renderForm.upd = true; renderForm();
});
['dd', 'bc', 'qm', 'rb', 'pb'].forEach(f => $('f-' + f).addEventListener('input', e => { S[f] = e.target.value; renderPrompt(true); }));
$('b-copy').onclick = () => S.k.length ? copy(build(S).text, 'Đã sao chép prompt.') : msg('Chưa chọn đặc trưng.');
$('b-link').onclick = () => copy(shareUrl(S), 'Đã sao chép đường link mở lại đúng prompt này.');
$('b-src').onclick = () => {
  if (!S.k.length) return msg('Chưa chọn đặc trưng.');
  const { code } = build(S);
  const md = `# Gói nguồn ${code}\n\nDữ liệu: ${DV} — Đề án VH.02.02/22-28, Hội Kiến trúc sư Việt Nam.\nNạp tệp này làm nguồn trong NotebookLM, rồi dán prompt ${code} vào ô chat.\n\n` + block3(S);
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([md], { type: 'text/markdown;charset=utf-8' }));
  a.download = `goi-nguon-${code}.md`; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  msg('Đã tải gói nguồn.');
};
$('b-json').onclick = () => { if (!S.k.length) return msg('Chưa chọn đặc trưng.'); const c = pcode(S); dl(`goi-tham-so-${c}.json`, JSON.stringify(paramJson(S), null, 2), 'application/json'); msg('Đã tải gói tham số (.json).'); };
$('b-ids').onclick = () => { if (!S.k.length) return msg('Chưa chọn đặc trưng.'); const c = pcode(S); dl(`ids-${c}.ids`, idsXml(S), 'application/xml'); msg('Đã tải tệp yêu cầu IDS.'); };
$('aiex').innerHTML = EX.map((x, i) => `<button type="button" class="chip" data-ex="${i}">${esc(x.lb)}</button>`).join('');
$('aiex').addEventListener('click', e => { const b = e.target.closest('[data-ex]'); if (!b) return; Object.assign(S, JSON.parse(JSON.stringify(EX[+b.dataset.ex])), { pb: '' }); renderForm.upd = true; renderForm(); msg('Đã nạp ví dụ: ' + EX[+b.dataset.ex].lb); });

/* ---------- Kiểm tra kết quả ---------- */
const LV = { ok: ['Khớp dữ liệu', '#15936B'], bad: ['Mâu thuẫn dữ liệu', '#B3261E'], unk: ['Không rõ căn cứ', '#B58A12'], inf: ['Suy diễn – cần chuyên gia', '#2D6FC0'] };
function checkAnswer(codeStr, ans) {
  const P = parseCode(codeStr);
  const out = { rows: [], flags: [], P };
  if (!P) { out.flags.push(['bad', 'Mã prompt không đúng cấu trúc P-<loại hình>-<toán tử>-<mã đặc trưng>-<kiểm tra>.']); return out; }
  const E = embedded(P.ty, P.fs);
  const allF = new Set(AXL.map(fcode));
  const lines = ans.split(/\r?\n/);
  const hi = lines.findIndex(l => /#KHAI_BAO/i.test(l));
  if (hi < 0) out.flags.push(['unk', 'Không tìm thấy phiếu khai báo #KHAI_BAO trong câu trả lời.']);
  else {
    const hdr = lines[hi].match(/prompt:\s*(P-[A-Z0-9.\-]+)/i);
    if (hdr && hdr[1].toUpperCase() !== codeStr.trim().toUpperCase()) out.flags.push(['bad', `Phiếu khai báo ghi mã prompt ${hdr[1]}, khác mã đang kiểm tra.`]);
    lines.slice(hi + 1).forEach(l => {
      const c = l.split('|').map(x => x.trim());
      if (c.length < 4 || !/^\d+$/.test(c[0])) return;
      const [n, mc, kind, txt] = [c[0], c[1].replace(/[\[\]]/g, '').toUpperCase(), c[2].toLowerCase().replace(/\s/g, '_'), c.slice(3).join(' | ')];
      const r = { n, mc, kind, txt, lv: 'ok', why: [] };
      if (/suy/.test(kind)) { r.lv = 'inf'; r.why.push('Khai là suy diễn.'); }
      if (!mc || mc === '—' || mc === '-') { if (r.lv !== 'inf') { r.lv = 'unk'; r.why.push('Khai là dữ liệu nhưng không có mã.'); } }
      else if (/^CT-\d+$/.test(mc)) {
        const b = BY_ID[+mc.slice(3)];
        if (!b) { r.lv = 'bad'; r.why.push('Mã công trình không có trong cơ sở dữ liệu.'); }
        else {
          if (!E.C.has(mc)) r.why.push(`Có trong cơ sở dữ liệu (${b.name}) nhưng không nằm trong dữ liệu đã nhúng của prompt.`), r.lv = r.lv === 'ok' ? 'unk' : r.lv;
          const pm = PER.filter(p => norm(txt).includes(norm(p)));
          if (pm.length && !pm.includes(b.period)) { r.lv = 'bad'; r.why.push(`Ghi giai đoạn ${pm.join(', ')}; dữ liệu: ${b.period}.`); }
          if (r.lv === 'ok') r.why.push(`Khớp: ${b.name} (${b.period}).`);
        }
      } else if (/^(NO|TG|GD|HC|ND)-[A-Z]+\d*$/.test(mc)) {
        const e = AXL.find(x => fcode(x) === mc);
        if (!allF.has(mc) || !e) { r.lv = 'bad'; r.why.push('Mã đặc trưng không có trong cơ sở dữ liệu.'); }
        else {
          if (!E.F.has(mc)) { r.lv = r.lv === 'ok' ? 'unk' : r.lv; r.why.push('Không nằm trong các đặc trưng đã nhúng của prompt.'); }
          const t = norm(txt);
          if (/uu tien/.test(t) && e.lv !== 'Ưu tiên') { r.lv = 'bad'; r.why.push(`Ghi mức Ưu tiên; dữ liệu: ${e.lv}.`); }
          if (/co dieu kien/.test(t) && e.lv !== 'Có điều kiện') { r.lv = 'bad'; r.why.push(`Ghi mức Có điều kiện; dữ liệu: ${e.lv}.`); }
          const sc = t.match(/(\d{1,2})\s*\/\s*15/); if (sc && +sc[1] !== e.tot) { r.lv = 'bad'; r.why.push(`Ghi ${sc[1]}/15; dữ liệu: ${e.tot}/15.`); }
          if (r.lv === 'ok') r.why.push(`Khớp: ${e.name}.`);
        }
      } else { r.lv = 'bad'; r.why.push('Mã không đúng định dạng của Đề án.'); }
      out.rows.push(r);
    });
    if (!out.rows.length) out.flags.push(['unk', 'Phiếu khai báo không có dòng nào đúng định dạng.']);
  }
  /* mã xuất hiện trong thân bài nhưng nằm ngoài dữ liệu đã nhúng */
  const body = (hi < 0 ? lines : lines.slice(0, hi)).join('\n').toUpperCase();
  const fm = new Set(body.match(/\b(?:NO|TG|GD|HC|ND)-(?:TTR|TT|CN|HT|VL)\d+\b/g) || []);
  const cm = new Set(body.match(/\bCT-\d+\b/g) || []);
  [...fm].filter(c => !E.F.has(c)).forEach(c => out.flags.push([allF.has(c) ? 'unk' : 'bad', `Thân bài nhắc ${c} — ${allF.has(c) ? 'có trong cơ sở dữ liệu nhưng không được nhúng trong prompt' : 'không có trong cơ sở dữ liệu'}.`]));
  [...cm].filter(c => !E.C.has(c)).forEach(c => out.flags.push([BY_ID[+c.slice(3)] ? 'unk' : 'bad', `Thân bài nhắc ${c} — ${BY_ID[+c.slice(3)] ? 'có trong cơ sở dữ liệu nhưng không được nhúng trong prompt' : 'không có trong cơ sở dữ liệu'}.`]));
  const low = norm(ans);
  BAD.forEach(w => { if (low.includes(norm(w))) out.flags.push(['unk', `Có cụm “${w}”: kiểm tra xem có phải sao chép hình thức không (Đề án phê phán việc này).`]); });
  const nCao = (ans.match(/\bCao\b/g) || []).length;
  if (nCao >= 6 && !/Trung bình|Thấp/.test(ans)) out.flags.push(['unk', 'Phần tự đánh giá chấm “Cao” đồng loạt; cần xem lại tính khách quan.']);
  return out;
}
function renderCheck() {
  const r = checkAnswer($('c-code').value, $('c-ans').value);
  const cnt = { ok: 0, bad: 0, unk: 0, inf: 0 }; r.rows.forEach(x => cnt[x.lv]++);
  const pill = k => `<span class="aipl" style="--pc:${LV[k][1]}">${LV[k][0]} · ${cnt[k]}</span>`;
  $('c-out').innerHTML = `<div class="aisum">${Object.keys(LV).map(pill).join('')}</div>
  ${r.P ? `<p class="hint">Prompt: ${esc(TYN[r.P.ty])} · toán tử ${esc(OPS[r.P.op].n)} · ${r.P.fs.length} đặc trưng đã nhúng (${r.P.fs.map(e => esc(fcode(e))).join(', ')}).</p>` : ''}
  ${r.flags.length ? `<ul class="aifl">${r.flags.map(([k, t]) => `<li><span class="aipl" style="--pc:${LV[k][1]}">${LV[k][0]}</span> ${esc(t)}</li>`).join('')}</ul>` : ''}
  ${r.rows.length ? `<div class="tw"><table class="aitb"><thead><tr><th>#</th><th>Mã</th><th>Nội dung khai báo</th><th>Kết quả</th></tr></thead><tbody>${r.rows.map(x => `<tr><td>${esc(x.n)}</td><td><code>${esc(x.mc)}</code></td><td>${esc(x.txt)}</td><td><span class="aipl" style="--pc:${LV[x.lv][1]}">${LV[x.lv][0]}</span><br><small>${esc(x.why.join(' '))}</small></td></tr>`).join('')}</tbody></table></div>` : ''}
  <p class="aiw">Kết quả kiểm tra chỉ xác nhận mức phù hợp với dữ liệu Đề án phiên bản ${DV}. Hệ thống không đánh giá được chất lượng phương án, không thẩm định được lập luận trong phần suy diễn, và không phát hiện được ý tự đặt ra bị khai là dữ liệu nếu ý đó không mâu thuẫn trực tiếp với dữ liệu.</p>`;
}
$('c-run').onclick = renderCheck;
$('c-demo').onclick = () => {
  const st = JSON.parse(JSON.stringify(EX[0])); st.pb = '';
  const code = pcode(st); $('c-code').value = code;
  $('c-ans').value = `A. BẢNG GIẢI PHÁP (rút gọn)\n| 1 | Bố cục đa lớp [ND-TT1] | Lớp lưu trú xen sân, riêng tư tăng dần | Ba lớp: sân đón – nhà chung – các cụm phòng nghỉ theo đường đồng mức | [CT-65] | Đất dốc trên 15% cần tường chắn | Dữ liệu |\n...\nC. TỰ ĐÁNH GIÁ: Lịch sử: Trung bình … Sử dụng: Cao …\n\nF.\n#KHAI_BAO v0.1 | prompt: ${code}\n1 | ND-TT1 | du_lieu | Bố cục đa lớp, mức Ưu tiên, 15/15\n2 | CT-65 | du_lieu | Khách sạn Thắng Lợi, giai đoạn Miền Bắc 1954–86, hiên gắn nhịp cột\n3 | ND-CN2 | du_lieu | Không gian chuyển tiếp, mức Có điều kiện\n4 | — | suy_dien | Hiên sâu khoảng 2,4 m cho hướng Tây\n5 | — | du_lieu | Đá ong chịu được ẩm của vùng Ba Vì\n6 | CT-61 | du_lieu | Dinh Độc Lập, Miền Nam 1954–86, lam bê tông\n7 | ND-HT9 | du_lieu | Mái nhiều lớp`;
  renderCheck();
};

/* ---------- Kiểm tra mô hình IFC (đọc tệp STEP ngay trong trình duyệt) ---------- */
function ifcDecode(s) { return s.replace(/\\X2\\([0-9A-F]+)\\X0\\/gi, (m, h) => h.match(/.{4}/g).map(x => String.fromCharCode(parseInt(x, 16))).join('')); }
function splitArgs(a) { const out = []; let d = 0, q = false, cur = ''; for (let i = 0; i < a.length; i++) { const c = a[i]; if (q) { cur += c; if (c === "'") { if (a[i + 1] === "'") { cur += a[++i]; } else q = false; } continue; } if (c === "'") { q = true; cur += c; continue; } if (c === '(') d++; if (c === ')') d--; if (c === ',' && d === 0) { out.push(cur.trim()); cur = ''; continue; } cur += c; } if (cur.trim()) out.push(cur.trim()); return out; }
const strv = x => { const m = String(x || '').match(/'((?:[^']|'')*)'/); return m ? ifcDecode(m[1].replace(/''/g, "'")) : null; };
const refs = x => (String(x || '').match(/#\d+/g) || []);
function parseIfc(txt) {
  const E = {}; const data = txt.slice(txt.indexOf('DATA;'));
  const re = /#(\d+)\s*=\s*([A-Z0-9_]+)\s*\(([\s\S]*?)\)\s*;(?=\s*(?:#\d+\s*=|ENDSEC))/g; let m;
  while ((m = re.exec(data))) E['#' + m[1]] = { t: m[2], a: splitArgs(m[3]) };
  const res = [];
  Object.entries(E).forEach(([id, e]) => {
    if (e.t !== 'IFCPROPERTYSET' || strv(e.a[2]) !== PSET) return;
    const props = {}; refs(e.a[4]).forEach(r => { const p = E[r]; if (p && p.t === 'IFCPROPERTYSINGLEVALUE') props[strv(p.a[0])] = strv(p.a[2]); });
    Object.values(E).forEach(rel => {
      if (rel.t !== 'IFCRELDEFINESBYPROPERTIES' || !refs(rel.a[5]).includes(id)) return;
      refs(rel.a[4]).forEach(r => { const el = E[r]; if (el) res.push({ id: r, t: el.t, name: strv(el.a[2]), ...props }); });
    });
  });
  return { n: Object.keys(E).length, tagged: res };
}
function renderIfc(txt) {
  const P = parseCode($('c-code').value);
  const o = $('c-ifc-out');
  if (!P) { o.innerHTML = '<p class="aiw">Nhập mã prompt ở ô phía trên trước khi kiểm tra mô hình.</p>'; return; }
  let r; try { r = parseIfc(txt); } catch (e) { o.innerHTML = '<p class="aiw">Không đọc được tệp IFC.</p>'; return; }
  const code = $('c-code').value.trim().toUpperCase();
  const rows = P.fs.map(e => {
    const L = r.tagged.filter(x => (x.MaDacTrung || '').toUpperCase() === fcode(e));
    const okT = L.filter(x => (IFCE[e.k] || []).includes(x.t)), okP = L.filter(x => (x.MaPrompt || '').toUpperCase() === code);
    const lv = !L.length ? 'bad' : (okT.length === L.length && okP.length === L.length ? 'ok' : 'unk');
    const why = !L.length ? 'Mô hình chưa có phần tử nào gắn mã này.' : `${L.length} phần tử (${[...new Set(L.map(x => x.t))].join(', ')}); ${okT.length}/${L.length} đúng nhóm thực thể gợi ý; ${okP.length}/${L.length} ghi đúng mã prompt; căn cứ: ${[...new Set(L.map(x => x.CanCu || '—'))].join(', ')}.`;
    return `<tr><td><code>${esc(fcode(e))}</code></td><td>${esc(e.name)}</td><td><span class="aipl" style="--pc:${LV[lv][1]}">${{ ok: 'Đã khai báo đúng', unk: 'Cần xem lại', bad: 'Chưa thể hiện' }[lv]}</span><br><small>${esc(why)}</small></td></tr>`;
  }).join('');
  const extra = [...new Set(r.tagged.map(x => (x.MaDacTrung || '').toUpperCase()))].filter(c => c && !P.fs.some(e => fcode(e) === c));
  o.innerHTML = `<p class="hint">Đọc ${r.n.toLocaleString('vi-VN')} thực thể; ${r.tagged.length} phần tử có bộ thuộc tính ${PSET}.</p>
  <div class="tw"><table class="aitb"><thead><tr><th>Mã</th><th>Đặc trưng trong prompt</th><th>Kết quả trên mô hình</th></tr></thead><tbody>${rows}</tbody></table></div>
  ${extra.length ? `<p class="aiw">Mô hình gắn thêm mã không có trong prompt: ${extra.map(esc).join(', ')}.</p>` : ''}
  <p class="hint">Đây là kiểm tra sơ bộ việc khai báo. Kiểm tra đầy đủ: tải tệp IDS ở bộ soạn và chạy trong phần mềm kiểm tra mô hình hỗ trợ chuẩn IDS của buildingSMART.</p>`;
}
$('c-ifc').addEventListener('change', e => { const f = e.target.files[0]; if (!f) return; const rd = new FileReader(); rd.onload = () => renderIfc(rd.result); rd.readAsText(f); });

/* ---------- Phiếu đánh giá ---------- */
const G6 = ['Lịch sử', 'Văn hóa – kinh tế – xã hội', 'Nghệ thuật kiến trúc', 'Sử dụng', 'Công nghệ – kỹ thuật – vật liệu', 'Thích ứng đương đại'];
const rad = (nm, opts) => opts.map(o => `<label class="rd"><input type="radio" name="${nm}" value="${esc(o)}"> ${esc(o)}</label>`).join('');
function renderPhieu() {
  const P = parseCode($('e-code').value);
  if (!P || !P.fs.length) { $('e-out').innerHTML = '<p class="aiw">Mã prompt không hợp lệ. Mã có dạng P-ND-CV-TT1.TT4-K7Q2; lấy ở đầu prompt hoặc bằng nút “Phiếu đánh giá” trong bộ soạn.</p>'; return; }
  $('e-out').innerHTML = `<div class="aiph" id="aiph"><h3>Phiếu đánh giá · ${esc($('e-code').value.trim().toUpperCase())}</h3>
  <p class="hint">${esc(TYN[P.ty])} · toán tử <b>${esc(OPS[P.op].n)}</b> (${esc(OPS[P.op].h)}): ${esc(OPS[P.op].d)}</p>
  <div class="aiL2"><label>Người đánh giá<select id="e-who"><option>Kiến trúc sư tự đánh giá</option><option>Thành viên hội đồng chuyên gia</option></select></label><label>Đối tượng đánh giá<input id="e-obj" placeholder="VD: phương án phối cảnh 01, mặt cắt A-A"></label></div>
  ${P.fs.map((e, i) => `<fieldset class="aifs"><legend>[${esc(fcode(e))}] ${esc(e.name)}</legend><p class="hint">Nguyên lý: ${esc(nd(e.nl))}</p>
   <div class="q"><span>Nhận diện được trong phương án?</span>${rad('n' + i, ['Có', 'Một phần', 'Không'])}</div>
   <label class="aiL">Ở đâu (vị trí trên ảnh, bản vẽ)<input data-w="${i}"></label>
   <div class="q"><span>Cách thể hiện</span>${rad('c' + i, ['Bằng nguyên lý', 'Sao chép hình thức', 'Chưa rõ'])}</div>
   <div class="q"><span>Đúng toán tử ${esc(OPS[P.op].n)}?</span>${rad('o' + i, ['Đúng', 'Chưa đúng'])}</div></fieldset>`).join('')}
  <fieldset class="aifs"><legend>Sáu nhóm giá trị (chấm ngang nhau)</legend>${G6.map((g, i) => `<div class="q"><span>${esc(g)}</span>${rad('g' + i, ['Cao', 'Trung bình', 'Thấp'])}<input data-gl="${i}" placeholder="Lý do"></div>`).join('')}</fieldset>
  <label class="aiL">Nhận xét chung<textarea id="e-nx" rows="3"></textarea></label></div>`;
}
function phieuText() {
  const P = parseCode($('e-code').value); if (!P) return '';
  const v = n => (document.querySelector(`input[name="${n}"]:checked`) || {}).value || '—';
  const L = [`PHIẾU ĐÁNH GIÁ · ${$('e-code').value.trim().toUpperCase()}`, `Người đánh giá: ${$('e-who').value} · Đối tượng: ${$('e-obj').value || '—'}`, ''];
  P.fs.forEach((e, i) => L.push(`[${fcode(e)}] ${e.name}: nhận diện ${v('n' + i)} (${(document.querySelector(`[data-w="${i}"]`) || {}).value || '—'}); thể hiện ${v('c' + i)}; toán tử ${v('o' + i)}`));
  L.push('');
  G6.forEach((g, i) => L.push(`${g}: ${v('g' + i)} — ${(document.querySelector(`[data-gl="${i}"]`) || {}).value || ''}`));
  L.push('', 'Nhận xét: ' + ($('e-nx').value || '—'));
  return L.join('\n');
}
$('e-run').onclick = renderPhieu;
$('e-print').onclick = () => { if (!$('aiph')) renderPhieu(); window.print(); };
$('e-copy').onclick = async () => { if (!$('aiph')) return; try { await navigator.clipboard.writeText(phieuText()); $('e-copy').textContent = 'Đã sao chép'; setTimeout(() => $('e-copy').textContent = 'Sao chép kết quả', 2000); } catch (e) {} };

/* ---------- Ngữ pháp: bảng toán tử ---------- */
$('op-table').innerHTML = Object.values(OPS).map(o => `<tr><td><b>${esc(o.n)}</b></td><td>${esc(o.h)}</td><td>${esc(o.d)}</td></tr>`).join('');

/* ---------- Tab + nạp tham số từ đường link ---------- */
const TABS = ['soan', 'kiem-tra', 'phieu', 'ngu-phap'];
function aTab(t) {
  if (!TABS.includes(t)) t = 'soan';
  document.querySelectorAll('[data-at]').forEach(b => b.setAttribute('aria-selected', b.dataset.at === t));
  TABS.forEach(x => $(x).hidden = x !== t);
  if (location.hash !== '#' + t) history.replaceState(null, '', location.pathname + location.search + '#' + t);
}
document.querySelector('.ptab').addEventListener('click', e => { const b = e.target.closest('[data-at]'); if (b) aTab(b.dataset.at); });
window.addEventListener('hashchange', () => aTab(location.hash.slice(1)));

const q = QS;
if (q.get('ty') && TYK.includes(q.get('ty'))) S.ty = q.get('ty');
if (q.get('op') && OPS[q.get('op')]) S.op = q.get('op');
if (q.get('out') && OUTS[q.get('out')]) S.out = q.get('out');
if (VUNG.includes(q.get('vung'))) S.vung = q.get('vung');
['dd', 'bc', 'qm', 'rb', 'pb'].forEach(f => { if (q.get(f)) S[f] = q.get(f); });
if (q.get('k')) S.k = q.get('k').split(',').filter(k => feat(S.ty, k)).slice(0, 5);
/* từ hồ sơ công trình: ?ck=k1,k2 — chọn các đặc trưng có trong loại hình đang chọn */
if (q.get('ck')) S.k = q.get('ck').split(',').filter(k => feat(S.ty, k)).slice(0, 5);
const pc = q.get('p');
if (pc) {
  $('c-code').value = pc; $('e-code').value = pc;
  const P = parseCode(pc);
  if (P && !q.get('ty')) { S.ty = P.ty; S.op = P.op; S.k = P.fs.map(e => e.k); }
}
if (!S.k.length && !q.toString()) Object.assign(S, JSON.parse(JSON.stringify(EX[0])), { pb: '' });
renderForm();
aTab(location.hash.slice(1));
if (pc && location.hash === '#phieu') renderPhieu();
}
