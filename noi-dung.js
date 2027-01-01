/* ============================================================
   FILE NỘI DUNG CỦA WEB LÀNG NGHỀ Ê ĐÍT TƠ
   Muốn đổi giá, video, link liên hệ thì chỉ sửa file này.

   - Chữ nằm giữa hai dấu nháy "..." là chữ hiện trên web.
   - Để trống "" ở ô giá    -> web hiện "Nhắn để báo giá".
   - Xưởng chưa có video    -> web hiện "Đang ra lò".
   - Để trống "" ở liên hệ  -> web không hiện mục đó.
   - Nhớ giữ dấu phẩy ở cuối mỗi dòng.
   ============================================================ */
window.NOI_DUNG = {

  ten: "Làng Nghề Ê Đít Tơ",

  /* ---------- LIÊN HỆ ---------- */
  lienHe: {
    tiktok: "https://www.tiktok.com/@minhlatianmoi",
    email: "minhlatinhavan@gmail.com",
    zalo: "",    // ví dụ: "https://zalo.me/09xxxxxxxx"
  },

  /* ---------- KHO VIDEO ----------
     Mỗi video khai một lần ở đây, chỗ khác chỉ gọi tên mã.
     khung: "doc" là video dọc, "ngang" là video ngang.
     video: bản xem trước dưới 10 MB, để trong thư mục video/
     anh:   ảnh hiện trước khi video chạy, để trong thư mục anh/
     link:  nơi xem bản đầy đủ. nut: chữ trên nút dẫn tới đó.   */
  kho: {
    "khe-uoc": {
      ten: "Khế Ước", phu: "The Flob ft. Hà Lê", khung: "doc",
      video: "video/khe-uoc.mp4", anh: "anh/khe-uoc.jpg",
      link: "https://www.tiktok.com/@minhlatianmoi/video/7724059602437868808", nut: "Nghe trọn trên TikTok",
      luotXem: "110 nghìn lượt xem",
    },
    "nhuc-tiem-thuc": {
      ten: "Nhức Tiềm Thức", phu: "Hà An Huy", khung: "doc",
      video: "video/nhuc-tiem-thuc.mp4", anh: "anh/nhuc-tiem-thuc.jpg",
      link: "https://www.tiktok.com/@minhlatianmoi/video/7724654559271849222", nut: "Nghe trọn trên TikTok",
      luotXem: "166 nghìn lượt xem",
    },
    "blue-tequila": {
      ten: "Blue Tequila", phu: "Táo", khung: "doc",
      video: "video/blue-tequila.mp4", anh: "anh/blue-tequila.jpg",
      link: "https://www.tiktok.com/@minhlatianmoi/video/7724753355842587925", nut: "Nghe trọn trên TikTok",
      luotXem: "104 nghìn lượt xem",
    },
    "lau-lam-ba": {
      ten: "Lầu Lâm Ba", phu: "The Flob", khung: "doc",
      video: "video/lau-lam-ba.mp4", anh: "anh/lau-lam-ba.jpg",
      link: "https://www.tiktok.com/@minhlatianmoi/video/7724958475578543378", nut: "Nghe trọn trên TikTok",
    },
    "em-khong-khoc": {
      ten: "Em Không Khóc", phu: "buitruonglinh ft. Vũ Phụng Tiên", khung: "doc",
      video: "video/em-khong-khoc.mp4", anh: "anh/em-khong-khoc.jpg",
      link: "https://www.tiktok.com/@minhlatianmoi/video/7725317519161953557", nut: "Nghe trọn trên TikTok",
    },
    "trong-veo": {
      ten: "Trong Veo", phu: "Cam", khung: "doc",
      video: "video/trong-veo.mp4", anh: "anh/trong-veo.jpg",
      link: "https://www.tiktok.com/@minhlatianmoi/video/7725383968073272582", nut: "Nghe trọn trên TikTok",
    },
    "lupin-1": {
      ten: "Lupin, tập 1", phu: "Siêu đạo chích đời đầu", khung: "ngang",
      video: "video/lupin-1.mp4", anh: "anh/lupin-1.jpg",
      link: "https://www.youtube.com/watch?v=23Zb5CpEZVU", nut: "Xem cả tập trên YouTube",
    },
    "lupin-2": {
      ten: "Lupin, tập 2", phu: "Thám tử lừng danh xuất hiện", khung: "ngang",
      video: "video/lupin-2.mp4", anh: "anh/lupin-2.jpg",
      link: "https://www.youtube.com/watch?v=ILnGeajs-rQ", nut: "Xem cả tập trên YouTube",
    },
    "sherlock-1": {
      ten: "Sherlock, tập 1", phu: "Vụ án cuối cùng", khung: "ngang",
      video: "video/sherlock-1.mp4", anh: "anh/sherlock-1.jpg",
      link: "https://www.youtube.com/watch?v=jnswDOco87U", nut: "Xem cả tập trên YouTube",
    },
    "sherlock-2": {
      ten: "Sherlock, tập 2", phu: "Ngôi nhà trống", khung: "ngang",
      video: "video/sherlock-2.mp4", anh: "anh/sherlock-2.jpg",
      link: "https://www.youtube.com/watch?v=nv3BrYFQPYk", nut: "Xem cả tập trên YouTube",
    },
    "dune": {
      ten: "Dune", phu: "Thánh chiến và ngôi báu", khung: "ngang",
      video: "video/dune.mp4", anh: "anh/dune.jpg",
      link: "https://www.youtube.com/watch?v=koFQ7Pk-PzY", nut: "Xem cả tập trên YouTube",
    },
    "hoat-hinh": {
      ten: "Lupin, Sherlock, Dune", phu: "Trích ba phim của kênh Tí Nhà Văn", khung: "ngang",
      video: "video/hoat-hinh.mp4", anh: "anh/hoat-hinh.jpg",
      link: "https://www.youtube.com/@minhlaTiNhaVan/videos", nut: "Xem cả kênh trên YouTube",
    },
  },

  /* ---------- CỔNG LÀNG ---------- */
  cong: {
    nhan: "Cổng làng",
    tieuDe: "Làng nhận làm video đủ món",
    moTa: "Clip nhạc, motion graphics, quảng cáo, vlog, đồ án, hoạt hình. Mỗi món có một xưởng lo riêng.",
    nutXem: "Vào xem mẫu",
    nutDat: "Nhắn đặt video",
  },

  /* ---------- SÂN PHƠI: HÀNG ĐÃ RA LÒ ---------- */
  sanPhoi: {
    nhan: "Sân phơi",
    tieuDe: "Hàng đã ra lò",
    moTa: "Làng phơi phim như phơi lụa. Ưng tấm nào thì bấm vào tấm đó.",
    saoNgang: ["lupin-1", "lupin-2", "sherlock-1", "sherlock-2", "dune"],                                  // tối đa 5 video ngang
    saoDoc: ["khe-uoc", "nhuc-tiem-thuc", "blue-tequila", "lau-lam-ba", "em-khong-khoc", "trong-veo"],     // tối đa 6 video dọc
  },

  /* ---------- SÁU XƯỞNG ----------
     mau:  mã video trong kho ở trên. Để [] thì cửa xưởng hiện "Đang ra lò".
           Video dọc treo được 3 cái, video ngang treo 1 cái.
     gia:  giá hiện ngay ở xưởng, ví dụ "từ 300.000đ".
     goi:  các gói hiện ở bảng giá. Mỗi gói có ô gia riêng.             */
  xuong: [
    {
      ma: "clip-nhac", nhan: "Clip nhạc", ten: "Xưởng clip nhạc",
      moTa: "Gửi bài hát, xưởng dựng thành clip dọc, mỗi câu hát một cảnh, chữ diễn theo lời.",
      thoiLuong: "45 giây tới 1 phút",
      canDua: "Link bài hát và đoạn muốn làm",
      gia: "",
      nutDat: "Đặt clip nhạc",
      mau: ["khe-uoc", "nhuc-tiem-thuc", "blue-tequila"],
      goi: [
        { ten: "Chữ chạy theo lời, nền có sẵn, 30–45 giây", gia: "" },
        { ten: "Vẽ cảnh riêng theo bài, 45–60 giây", gia: "" },
        { ten: "Cả bài, 3–4 phút", gia: "" },
      ],
    },
    {
      ma: "motion", nhan: "Motion", ten: "Xưởng motion graphics",
      moTa: "Nhà đất, app, dịch vụ, số liệu, logo. Thứ khó nói bằng lời thì cho nó chuyển động.",
      thoiLuong: "15 giây tới 1 phút",
      canDua: "Logo, hình, số liệu và điều muốn người xem nhớ",
      gia: "",
      nutDat: "Đặt motion",
      mau: [],
      goi: [
        { ten: "Nhà đất, 15–20 giây", gia: "" },
        { ten: "App, dịch vụ, công ty, 20–60 giây", gia: "" },
        { ten: "Logo động, intro, 5–8 giây", gia: "" },
      ],
    },
    {
      ma: "hoat-hinh", nhan: "Hoạt hình", ten: "Xưởng hoạt hình",
      moTa: "Hoạt hình 2D kể chuyện, vẽ nhân vật, có lời đọc. Xưởng này nuôi kênh Tí Nhà Văn.",
      thoiLuong: "Từ 30 giây, phim dài tính theo phút",
      canDua: "Câu chuyện muốn kể, vài dòng cũng được",
      gia: "",
      nutDat: "Đặt hoạt hình",
      mau: ["hoat-hinh"],
      goi: [
        { ten: "Hoạt hình kể chuyện, tính theo phút", gia: "" },
        { ten: "Vẽ nhân vật riêng cho thương hiệu", gia: "" },
        { ten: "Thiệp mời, sinh nhật, kỷ niệm", gia: "" },
      ],
    },
    {
      ma: "quang-cao", nhan: "Quảng cáo", ten: "Xưởng quảng cáo",
      moTa: "Quán mới mở, món mới về, hàng cần bán. Một clip ngắn, một ý, xem xong nhớ tên quán.",
      thoiLuong: "15–30 giây",
      canDua: "Ảnh món hàng, tên quán, điều đáng khoe nhất",
      gia: "",
      nutDat: "Đặt quảng cáo",
      mau: [],
      goi: [
        { ten: "Quán xá, món hàng, 15 giây", gia: "" },
        { ten: "Phim quảng cáo ngắn, 30 giây", gia: "" },
      ],
    },
    {
      ma: "canh-quay", nhan: "Cảnh quay", ten: "Xưởng dựng cảnh quay",
      moTa: "Bạn quay, làng dựng. Vlog, du lịch, bán hàng, podcast, sự kiện, highlight.",
      thoiLuong: "Từ 30 giây tới 15 phút",
      canDua: "Cảnh đã quay, điện thoại quay cũng được",
      gia: "",
      nutDat: "Gửi cảnh quay",
      mau: [],
      goi: [
        { ten: "Clip dọc dưới 1 phút", gia: "" },
        { ten: "Vlog, YouTube 5–15 phút", gia: "" },
        { ten: "Podcast, sự kiện, cắt video dài thành clip ngắn", gia: "" },
        { ten: "Việc lẻ: phụ đề, lọc tiếng, chỉnh màu, đổi khổ", gia: "" },
      ],
    },
    {
      ma: "do-an", nhan: "Đồ án", ten: "Xưởng đồ án",
      moTa: "Bạn làm xong đồ án, làng làm video để hội đồng xem là hiểu. Làng không làm hộ đồ án.",
      thoiLuong: "30 giây tới 3 phút",
      canDua: "Màn hình đã quay hoặc link demo, tên đề tài",
      gia: "",
      nutDat: "Đặt video đồ án",
      mau: [],
      goi: [
        { ten: "Giới thiệu đồ án, 30 giây", gia: "" },
        { ten: "Video demo, 1–3 phút", gia: "" },
        { ten: "Bài giảng, slide động", gia: "" },
      ],
    },
  ],

  /* ---------- BẢNG GIÁ (các gói lấy từ sáu xưởng ở trên) ---------- */
  bangGia: {
    nhan: "Bảng giá",
    tieuDe: "Bảng giá trong làng",
    moTa: "Giá tùy độ dài và độ cầu kỳ. Nhắn cho làng biết cần gì, làng báo giá trước rồi mới làm.",
  },

  /* ---------- KÊNH TIKTOK ---------- */
  kenh: {
    nhan: "Tí Ăn Mồi",
    tieuDe: "Bãi chiếu Tí Ăn Mồi",
    moTa: "Kênh TikTok của làng. Nghe được bài nào hay thì vẽ thành hình rồi chiếu ở đây.",
    nut: "Sang kênh TikTok",
    noiBat: ["nhuc-tiem-thuc", "khe-uoc", "blue-tequila"],
    ghiChu: "Lượt xem trên TikTok tới 1/1/2027",
  },

  /* ---------- CÁCH ĐẶT ---------- */
  cachDat: {
    nhan: "Cách đặt",
    tieuDe: "Đặt một video thì đi mấy bước?",
    buoc: [
      { ten: "Nhắn", moTa: "Cần video gì, đăng ở đâu, ngày nào cần." },
      { ten: "Chốt", moTa: "Thống nhất nội dung, độ dài, giá và ngày giao." },
      { ten: "Cọc", moTa: "Cọc trước một phần thì xưởng bắt tay vào làm." },
      { ten: "Xem nháp", moTa: "Làng gửi bản nháp để bạn xem trước." },
      { ten: "Sửa", moTa: "Gom góp ý vào một tin, làng sửa cho trúng." },
      { ten: "Nhận file", moTa: "Trả nốt phần còn lại, nhận bản nét." },
    ],
  },

  /* ---------- CUỐI LÀNG ---------- */
  cuoiLang: {
    nhan: "Liên hệ",
    tieuDe: "Có ý rồi thì nhắn làng một tiếng",
    moTa: "Chưa rõ muốn gì cũng nhắn được. Gửi một clip bạn thích, mình nói chuyện từ đó.",
    nutTiktok: "Nhắn qua TikTok",
    nutEmail: "Gửi email",
    nutZalo: "Nhắn Zalo",
  },

  /* ---------- CHỮ DÙNG KHI Ô CÒN TRỐNG ---------- */
  chuThayThe: {
    gia: "Nhắn để báo giá",
    video: "Đang ra lò",
  },
};
