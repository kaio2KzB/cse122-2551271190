const oGioChuc = document.getElementById("img-gio-chuc");
const oGioDonVi = document.getElementById("img-gio-don-vi");
const oPhutChuc = document.getElementById("img-phut-chuc");
const oPhutDonVi = document.getElementById("img-phut-don-vi");
const oGiayChuc = document.getElementById("img-giay-chuc");
const oGiayDonVi = document.getElementById("img-giay-don-vi");
const elLoiChao = document.getElementById("loi-chao");
const elGioNoi = document.getElementById("gio-noi");

function anhChuSo(chuSo) {
  return "images/" + String(chuSo).padStart(2, "0") + ".gif";
}

function layLoiChao(gio) {
  if (gio < 12) return "Chào buổi sáng";
  if (gio < 18) return "Chào buổi chiều";
  return "Chào buổi tối";
}

function capNhat() {
  const bayGio = new Date();
  const gio = bayGio.getHours();
  const phut = bayGio.getMinutes();
  const giay = bayGio.getSeconds();

  oGioChuc.src = anhChuSo(Math.floor(gio / 10));
  oGioDonVi.src = anhChuSo(gio % 10);
  oPhutChuc.src = anhChuSo(Math.floor(phut / 10));
  oPhutDonVi.src = anhChuSo(phut % 10);
  oGiayChuc.src = anhChuSo(Math.floor(giay / 10));
  oGiayDonVi.src = anhChuSo(giay % 10);

  const loiChao = layLoiChao(gio);
  if (elLoiChao.textContent !== loiChao) {
    elLoiChao.textContent = loiChao;
  }

  const gioNoi =
    "Bây giờ là " + gio + " giờ " + phut + " phút " + giay + " giây.";
  if (elGioNoi.textContent !== gioNoi) {
    elGioNoi.textContent = gioNoi;
  }
}

capNhat();
setInterval(capNhat, 1000);
