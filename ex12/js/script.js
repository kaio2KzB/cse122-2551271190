const oNgay = document.getElementById("ip-ngay");
const oThang = document.getElementById("ip-thang");
const oNam = document.getElementById("ip-nam");
const formLich = document.getElementById("form-lich");
const elNam = document.getElementById("nam");
const elThang = document.getElementById("thang");
const elNgay = document.getElementById("ngay");
const elThu = document.getElementById("thu");
const elChao = document.getElementById("loi-chao");

const dinhDangThu = new Intl.DateTimeFormat("vi-VN", { weekday: "long" });

function vietHoaDau(chuoi) {
  return chuoi.charAt(0).toUpperCase() + chuoi.slice(1).toLowerCase();
}

function inLich() {
  const ngay = parseInt(oNgay.value, 10);
  const thang = parseInt(oThang.value, 10);
  const nam = parseInt(oNam.value, 10);
  if (Number.isNaN(ngay) || Number.isNaN(thang) || Number.isNaN(nam)) return;

  const ngayChon = new Date(nam, thang - 1, ngay);
  if (Number.isNaN(ngayChon.getTime())) return;

  elNam.textContent = ngayChon.getFullYear();
  elThang.textContent = "Tháng " + (ngayChon.getMonth() + 1);
  elNgay.textContent = ngayChon.getDate();
  elThu.textContent = vietHoaDau(dinhDangThu.format(ngayChon));
}

function capNhatLoiChao() {
  const gio = new Date().getHours();
  let loiChao = "Chào buổi tối!";
  if (gio < 12) {
    loiChao = "Chào buổi sáng!";
  } else if (gio < 18) {
    loiChao = "Chào buổi chiều!";
  }
  elChao.textContent = loiChao;
}

formLich.addEventListener("submit", function (event) {
  event.preventDefault();
  inLich();
});

inLich();
capNhatLoiChao();
