const formDangKy = document.getElementById("form-dang-ky");
const thongBao = document.getElementById("thong-bao");
const nutDangKy = document.getElementById("nut-dang-ky");

const hoTen = document.getElementById("ho-ten");
const email = document.getElementById("email");
const matKhau = document.getElementById("mat-khau");
const xacNhan = document.getElementById("xac-nhan");

const TRUONG = [
  {
    input: hoTen,
    tb: document.getElementById("tb-ho-ten"),
    kiemTra: (giaTri) => {
      const ten = giaTri.trim();
      if (ten === "") return { ok: false, thongBao: "Họ và tên không được để trống" };
      if (ten.length < 2) return { ok: false, thongBao: "Họ và tên phải có ít nhất 2 ký tự" };
      return { ok: true, thongBao: "Hợp lệ" };
    }
  },
  {
    input: email,
    tb: document.getElementById("tb-email"),
    kiemTra: (giaTri) => {
      const diaChi = giaTri.trim();
      if (diaChi === "") return { ok: false, thongBao: "Email không được để trống" };
      if (!email.validity.valid) return { ok: false, thongBao: "Email không hợp lệ" };
      return { ok: true, thongBao: "Hợp lệ" };
    }
  },
  {
    input: matKhau,
    tb: document.getElementById("tb-mat-khau"),
    kiemTra: (giaTri) => {
      if (giaTri === "") return { ok: false, thongBao: "Mật khẩu không được để trống" };
      if (giaTri.trim().length === 0) return { ok: false, thongBao: "Mật khẩu không được chỉ gồm khoảng trắng" };
      if (giaTri.length < 6) return { ok: false, thongBao: "Mật khẩu phải có ít nhất 6 ký tự" };
      return { ok: true, thongBao: "Hợp lệ" };
    }
  },
  {
    input: xacNhan,
    tb: document.getElementById("tb-xac-nhan"),
    kiemTra: (giaTri) => {
      if (giaTri === "") return { ok: false, thongBao: "Vui lòng nhập lại mật khẩu" };
      if (giaTri !== matKhau.value) return { ok: false, thongBao: "Mật khẩu xác nhận không khớp" };
      return { ok: true, thongBao: "Hợp lệ" };
    }
  }
];

function hienTrangThai(truong) {
  const ketQua = truong.kiemTra(truong.input.value);
  truong.input.classList.toggle("ok", ketQua.ok);
  truong.input.classList.toggle("loi", !ketQua.ok);
  truong.input.setAttribute("aria-invalid", String(!ketQua.ok));
  truong.tb.className = "tb " + (ketQua.ok ? "ok" : "loi");
  truong.tb.textContent = (ketQua.ok ? "✓ " : "✗ ") + ketQua.thongBao;
  return ketQua.ok;
}

function anThongBao() {
  thongBao.textContent = "";
  thongBao.classList.remove("thanh-cong", "loi");
}

TRUONG.forEach((truong) => {
  truong.input.addEventListener("input", () => {
    anThongBao();
    hienTrangThai(truong);
    if (truong.input === matKhau) hienTrangThai(TRUONG[3]);
  });

  truong.input.addEventListener("blur", () => {
    hienTrangThai(truong);
  });
});

formDangKy.addEventListener("submit", (suKien) => {
  suKien.preventDefault();
  anThongBao();

  let hopLe = true;
  let oLoiDauTien = null;

  TRUONG.forEach((truong) => {
    const dung = hienTrangThai(truong);
    if (!dung) {
      hopLe = false;
      if (!oLoiDauTien) oLoiDauTien = truong.input;
    }
  });

  if (hopLe) {
    thongBao.textContent = "Đăng ký thành công!";
    thongBao.classList.add("thanh-cong");
  } else {
    thongBao.textContent = "Biểu mẫu chưa hợp lệ, vui lòng kiểm tra lại các ô được đánh dấu.";
    thongBao.classList.add("loi");
    oLoiDauTien.focus();
  }
});
