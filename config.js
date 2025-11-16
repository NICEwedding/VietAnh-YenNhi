/* config.js - cấu hình dễ chỉnh
   Nếu anh có iframe embed chính xác từ Google Maps (Share > Embed a map),
   paste src vào mapEmbed. Nếu không, mapEmbed để trống và script sẽ
   hiển thị một bản đồ tìm kiếm bằng mapUrl.
*/
const WEDDING_CONFIG = {
  groomName: "Việt Anh ",
  brideName: "Yến Nhi",

  weddingDate: "11/29/2025  16:30:00",
  location: "Nhà Hàng Quang Lê, Ngã 3 Ngã ba Dốc Quán, thôn 1, Quốc Oai, Hà Nội",

  // link mở ngoài (mở app Google Maps trên điện thoại)
  mapUrl: "https://maps.app.goo.gl/GymzaYs85j47uRpA9",

  // link embed hiển thị trực tiếp trong trang
  mapEmbed: "https://www.google.com/maps/embed?pb=!1m17!1m11!1m3!1d610.192699220605!2d105.67300516975376!3d20.979336005999876!2m2!1f0!2f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x313451f6a4b7f10f%3A0xee89706cce4c8aac!2zTmjDoCBIw6BuZyBRdWFuZyBMw6o!5e1!3m2!1svi!2s!4v1763313638450!5m2!1svi!2s",

  heroImage: "assets/hero-cover.jpg",
  doorLeft: "assets/A.png",
  doorRight: "assets/B.png",

  music: "assets/Music.mp3",

  effectImage: "assets/effect.png",
  effectEnabled: true,

  videoUrl: "https://www.youtube.com/embed/5NTnvM4IZ-A",

  gallery: [
    {src:"assets/g1.jpg"},
    {src:"assets/g2.jpg"},
    {src:"assets/g3.jpg"},
    {src:"assets/g4.jpg"},
    {src:"assets/g5.jpg"},
    {src:"assets/g6.jpg"},
    {src:"assets/g7.jpg"},
    {src:"assets/g8.jpg"},
    {src:"assets/g9.jpg"},
    {src:"assets/g10.jpg"},
	{src:"assets/g11.jpg"},
    {src:"assets/g12.jpg"},
    {src:"assets/g13.jpg"},
    {src:"assets/g14.jpg"},
	{src:"assets/g15.jpg"},
    {src:"assets/g16.jpg"}
  ],

  invitation: {
    groomSide: {
      avatar: "assets/g1.jpg",
      name: " Việt Anh",
      parents: "Bố: Lê Xuân Ngọc<br>Mẹ: La Thị Tươi",
      address: "Địa chỉ: Ngã ba thị trấn Liên Quan- Thạch Thất- Hà Nội"
    },
    brideSide: {
      avatar: "assets/g2.jpg",
      name: "Yến Nhi ",
      parents: "Bố: Nguyễn Đăng Cường<br>Mẹ: Sỹ Thị Hoàn",
      address: "Địa chỉ:Số nhà 38- đường 72- hưng đạo -quốc oai- hà nội"
    }
  },

  qr: [
    {src: "assets/QR01.jpg", title: "NGUYEN THI YEN NHI", info: "Chân thành cảm ơn"}
  ],
};
