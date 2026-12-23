const KY_QUAN = [
  {
    hinh: "images/1-vinh-ha-long.jpg",
    ten: "1. Vịnh Hạ Long",
    moTa: "Gần 2.000 đảo đá vôi, Di sản thiên nhiên thế giới, thuộc Quảng Ninh.",
    moTaiAnh: "Bãi cát và hàng dừa bên bờ Vịnh Hạ Long"
  },
  {
    hinh: "images/2-son-doong.jpg",
    ten: "2. Hang Sơn Đoòng",
    moTa: "Hang động tự nhiên lớn nhất thế giới, thuộc Quảng Bình.",
    moTaiAnh: "Cửa hang Sơn Đoòng nhìn ra rừng cây xanh trong lòng hang"
  },
  {
    hinh: "images/3-thac-ban-gioc.jpg",
    ten: "3. Thác Bản Giốc",
    moTa: "Thác nước đẹp nhất Việt Nam, nằm ở Cao Bằng.",
    moTaiAnh: "Thác Bản Giốc đổ xuống dòng nước xanh giữa núi rừng Cao Bằng"
  },
  {
    hinh: "images/4-fansipan.jpg",
    ten: "4. Fansipan",
    moTa: "“Mái nhà Đông Dương”, cao 3.147 m, thuộc Lào Cai.",
    moTaiAnh: "Biển mây và núi rừng nhìn từ đỉnh Fansipan"
  },
  {
    hinh: "images/5-mekong.jpg",
    ten: "5. Đồng bằng sông Cửu Long",
    moTa: "Vựa lúa, miệt vườn sông nước trù phú miền Nam.",
    moTaiAnh: "Thuyền buôn bán trái cây trên chợ nổi miền Tây"
  },
  {
    hinh: "images/6-phong-nha.jpg",
    ten: "6. Động Phong Nha",
    moTa: "Hệ thống hang động kỳ vĩ, Di sản thiên nhiên thế giới.",
    moTaiAnh: "Thạch nhũ và lối đi bên trong Động Phong Nha"
  }
];

const luoiKyQuan = document.getElementById("luoi-ky-quan");

KY_QUAN.forEach(function (kyQuan) {
  const the = document.createElement("article");
  the.className = "the";

  const anh = document.createElement("img");
  anh.src = kyQuan.hinh;
  anh.alt = kyQuan.moTaiAnh;
  anh.width = 393;
  anh.height = 195;
  anh.loading = "lazy";

  const noiDung = document.createElement("div");
  noiDung.className = "noi-dung";

  const tieuDe = document.createElement("h2");
  tieuDe.textContent = kyQuan.ten;

  const moTa = document.createElement("p");
  moTa.textContent = kyQuan.moTa;

  noiDung.append(tieuDe, moTa);
  the.append(anh, noiDung);
  luoiKyQuan.appendChild(the);
});
