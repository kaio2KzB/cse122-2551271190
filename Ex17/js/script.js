const formDangKy = document.getElementById("form-dang-ky");
const thongBao = document.getElementById("thong-bao");

const EMAIL_RE = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}$/;

function kiemTraHoTen(giaTri) {
  const ten = giaTri.trim();
  if (ten === "") return { ok: false, thongBao: "Họ và tên không được để trống" };
  if (ten.length < 2) return { ok: false, thongBao: "Họ và tên phải có ít nhất 2 ký tự" };
  return { ok: true, thongBao: "Hợp lệ" };
}

function kiemTraEmail(giaTri) {
  const email = giaTri.trim();
  if (email === "") return { ok: false, thongBao: "Email không được để trống" };
  if (!email.includes("@")) return { ok: false, thongBao: "Email không hợp lệ (thiếu ký tự @)" };
  const phan = email.split("@");
  if (phan.length !== 2 || phan[0] === "") {
    return { ok: false, thongBao: "Email không hợp lệ (thiếu tên trước @)" };
  }
  if (phan[1] === "" || !phan[1].includes(".")) {
    return { ok: false, thongBao: "Email không hợp lệ (thiếu tên miền)" };
  }
  if (!EMAIL_RE.test(email)) {
    return { ok: false, thongBao: "Email không hợp lệ (sai định dạng)" };
  }
  return { ok: true, thongBao: "Hợp lệ" };
}

function kiemTraMatKhau(giaTri) {
  if (giaTri === "") return { ok: false, thongBao: "Mật khẩu không được để trống" };
  if (giaTri.length < 6) return { ok: false, thongBao: "Mật khẩu phải có ít nhất 6 ký tự" };
  return { ok: true, thongBao: "Hợp lệ" };
}

function kiemTraXacNhan(giaTri) {
  if (giaTri === "") return { ok: false, thongBao: "Vui lòng nhập lại mật khẩu" };
  if (giaTri !== matKhau.value) return { ok: false, thongBao: "Mật khẩu xác nhận không khớp" };
  return { ok: true, thongBao: "Hợp lệ" };
}

const hoTen = document.getElementById("ho-ten");
const email = document.getElementById("email");
const matKhau = document.getElementById("mat-khau");
const xacNhan = document.getElementById("xac-nhan");

const TRUONG = {
  hoTen: {
    input: hoTen,
    tb: document.getElementById("tb-ho-ten"),
    kiemTra: kiemTraHoTen,
    daKiemTra: false
  },
  email: {
    input: email,
    tb: document.getElementById("tb-email"),
    kiemTra: kiemTraEmail,
    daKiemTra: false
  },
  matKhau: {
    input: matKhau,
    tb: document.getElementById("tb-mat-khau"),
    kiemTra: kiemTraMatKhau,
    daKiemTra: false
  },
  xacNhan: {
    input: xacNhan,
    tb: document.getElementById("tb-xac-nhan"),
    kiemTra: kiemTraXacNhan,
    daKiemTra: false
  }
};

function hienTrangThai(truong) {
  const ketQua = truong.kiemTra(truong.input.value);
  truong.daKiemTra = true;
  truong.input.classList.toggle("ok", ketQua.ok);
  truong.input.classList.toggle("loi", !ketQua.ok);
  truong.tb.className = "tb " + (ketQua.ok ? "ok" : "loi");
  truong.tb.textContent = (ketQua.ok ? "✓ " : "✗ ") + ketQua.thongBao;
  return ketQua.ok;
}

function anThongBao() {
  thongBao.hidden = true;
  thongBao.textContent = "";
}

Object.keys(TRUONG).forEach(function (ten) {
  const truong = TRUONG[ten];

  truong.input.addEventListener("input", function () {
    anThongBao();
    if (truong.daKiemTra || truong.input.value !== "") {
      hienTrangThai(truong);
    }
    if (ten === "matKhau" && TRUONG.xacNhan.daKiemTra) {
      hienTrangThai(TRUONG.xacNhan);
    }
  });

  truong.input.addEventListener("blur", function () {
    if (!truong.daKiemTra && truong.input.value === "") return;
    hienTrangThai(truong);
  });
});

formDangKy.addEventListener("submit", function (suKien) {
  suKien.preventDefault();
  anThongBao();

  let hopLe = true;
  let oLoiDauTien = null;

  Object.keys(TRUONG).forEach(function (ten) {
    const dung = hienTrangThai(TRUONG[ten]);
    if (!dung) {
      hopLe = false;
      if (!oLoiDauTien) oLoiDauTien = TRUONG[ten].input;
    }
  });

  if (hopLe) {
    thongBao.hidden = false;
    thongBao.textContent = "Đăng ký thành công!";
  } else if (oLoiDauTien) {
    oLoiDauTien.focus();
  }
});
