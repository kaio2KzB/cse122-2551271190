const oPhepTinh = document.getElementById("phep-tinh");
const oKetQua = document.getElementById("ket-qua");
const oBanPhim = document.getElementById("ban-phim");
const oThongBao = document.getElementById("thong-bao");

const TOAN_TU = ["+", "−", "×", "÷", "%"];

let bieuThuc = "";
let ketQua = "0";
let daTinh = false;
let loi = "";

function laChuSo(kyTu) {
  return kyTu >= "0" && kyTu <= "9";
}

/* ---------- Bộ tính biểu thức an toàn (không dùng eval) ---------- */

function tachToken(chuoi) {
  const tokens = [];
  let i = 0;
  while (i < chuoi.length) {
    const c = chuoi[i];
    if (laChuSo(c) || c === ".") {
      let so = "";
      let coCham = false;
      while (i < chuoi.length && (laChuSo(chuoi[i]) || chuoi[i] === ".")) {
        if (chuoi[i] === ".") {
          if (coCham) throw new Error("Số không hợp lệ");
          coCham = true;
        }
        so += chuoi[i];
        i++;
      }
      tokens.push({ loai: "so", giaTri: Number(so) });
    } else if (TOAN_TU.includes(c)) {
      tokens.push({ loai: "toanTu", kyTu: c });
      i++;
    } else if (c === "(" || c === ")") {
      tokens.push({ loai: c });
      i++;
    } else {
      throw new Error("Ký tự không hợp lệ");
    }
  }
  return tokens;
}

function tinhGiaTri(chuoi) {
  const tokens = tachToken(chuoi);
  let viTri = 0;

  function xem() {
    return tokens[viTri];
  }

  function bieuThuc() {
    let gt = soHang();
    while (xem() && xem().loai === "toanTu" && (xem().kyTu === "+" || xem().kyTu === "−")) {
      const phep = tokens[viTri++].kyTu;
      const phai = soHang();
      gt = phep === "+" ? gt + phai : gt - phai;
    }
    return gt;
  }

  function soHang() {
    let gt = thuaSo();
    while (xem() && xem().loai === "toanTu" && ["×", "÷", "%"].includes(xem().kyTu)) {
      const phep = tokens[viTri++].kyTu;
      const phai = thuaSo();
      if (phep === "×") {
        gt *= phai;
      } else {
        if (phai === 0) throw new Error("Không chia được cho 0");
        gt = phep === "÷" ? gt / phai : gt % phai;
      }
    }
    return gt;
  }

  function thuaSo() {
    const t = xem();
    if (!t) throw new Error("Thiếu số hạng");
    if (t.loai === "toanTu" && (t.kyTu === "−" || t.kyTu === "+")) {
      viTri++;
      const gt = thuaSo();
      return t.kyTu === "−" ? -gt : gt;
    }
    if (t.loai === "(") {
      viTri++;
      const gt = bieuThuc();
      if (!xem() || xem().loai !== ")") throw new Error("Thiếu dấu )");
      viTri++;
      return gt;
    }
    if (t.loai === "so") {
      viTri++;
      return t.giaTri;
    }
    throw new Error("Biểu thức không hợp lệ");
  }

  const kq = bieuThuc();
  if (viTri < tokens.length) throw new Error("Biểu thức không hợp lệ");
  if (!Number.isFinite(kq)) throw new Error("Kết quả không hợp lệ");
  return kq;
}

function dinhDangSo(n) {
  const lam = Math.round(n * 1e10) / 1e10;
  if (Object.is(lam, -0)) return "0";
  return String(lam).replace("-", "−");
}

/* ---------- Xử lý nhập liệu ---------- */

function laySoHienTai() {
  let i = bieuThuc.length - 1;
  while (i >= 0 && (laChuSo(bieuThuc[i]) || bieuThuc[i] === ".")) i--;
  return bieuThuc.slice(i + 1);
}

function demNgoac() {
  let mo = 0;
  let dong = 0;
  for (const c of bieuThuc) {
    if (c === "(") mo++;
    if (c === ")") dong++;
  }
  return { mo, dong };
}

function capNhat() {
  oPhepTinh.textContent = bieuThuc;
  if (daTinh) {
    oKetQua.textContent = ketQua;
    return;
  }
  if (bieuThuc === "") {
    ketQua = "0";
  } else {
    try {
      ketQua = dinhDangSo(tinhGiaTri(bieuThuc));
      loi = "";
    } catch (loiCan) {
      /* Biểu thức đang gõ dở: giữ nguyên kết quả hợp lệ gần nhất */
    }
  }
  oKetQua.textContent = ketQua;
}

function themKyTu(kyTu) {
  if (daTinh) {
    if (loi !== "") {
      bieuThuc = "";
      daTinh = false;
      loi = "";
    } else if (TOAN_TU.includes(kyTu)) {
      bieuThuc = ketQua + kyTu;
      daTinh = false;
    } else if (kyTu === "(" || kyTu === ")") {
      bieuThuc = "";
      daTinh = false;
    } else {
      bieuThuc = "";
      daTinh = false;
    }
  }

  const cuoi = bieuThuc.slice(-1);

  if (laChuSo(kyTu)) {
    const so = laySoHienTai();
    if (so === "0") {
      bieuThuc = bieuThuc.slice(0, -1) + kyTu;
    } else {
      bieuThuc += kyTu;
    }
  } else if (kyTu === ".") {
    const so = laySoHienTai();
    if (so.includes(".")) return;
    bieuThuc += so === "" ? "0." : ".";
  } else if (TOAN_TU.includes(kyTu)) {
    if (bieuThuc === "") {
      if (kyTu === "−") bieuThuc = "−";
    } else if (TOAN_TU.includes(cuoi)) {
      if (cuoi === "−" && kyTu === "−") return;
      if (cuoi === "−") {
        bieuThuc = bieuThuc.slice(0, -1) + kyTu;
      } else if (kyTu === "−") {
        bieuThuc += "−";
      } else {
        bieuThuc = bieuThuc.slice(0, -1) + kyTu;
      }
    } else if (cuoi === "(") {
      if (kyTu === "−") bieuThuc += "−";
    } else {
      bieuThuc += kyTu;
    }
  } else if (kyTu === "(") {
    if (cuoi === ")" || laChuSo(cuoi) || cuoi === ".") {
      bieuThuc += "×(";
    } else {
      bieuThuc += "(";
    }
  } else if (kyTu === ")") {
    const { mo, dong } = demNgoac();
    if (mo > dong && (laChuSo(cuoi) || cuoi === ")" || cuoi === ".")) {
      bieuThuc += ")";
    }
  }

  capNhat();
}

function themNgoac() {
  if (daTinh) {
    bieuThuc = "";
    daTinh = false;
    loi = "";
  }
  const cuoi = bieuThuc.slice(-1);
  const { mo, dong } = demNgoac();
  const dangLaToanHang = laChuSo(cuoi) || cuoi === ")" || cuoi === ".";

  if (dangLaToanHang && mo > dong) {
    bieuThuc += ")";
  } else if (dangLaToanHang) {
    bieuThuc += "×(";
  } else {
    bieuThuc += "(";
  }
  capNhat();
}

function tinhKetQua() {
  if (bieuThuc === "") return;
  try {
    ketQua = dinhDangSo(tinhGiaTri(bieuThuc));
    loi = "";
  } catch (loiCan) {
    loi = loiCan.message;
    ketQua = "Lỗi";
  }
  daTinh = true;
  capNhat();
  oThongBao.textContent = loi ? "Lỗi: " + loi : "Kết quả: " + ketQua;
}

function xoaHet() {
  bieuThuc = "";
  ketQua = "0";
  daTinh = false;
  loi = "";
  oThongBao.textContent = "";
  capNhat();
}

function xoaMotKyTu() {
  if (daTinh) {
    daTinh = false;
    if (loi !== "") {
      loi = "";
      bieuThuc = bieuThuc.slice(0, -1);
    } else {
      bieuThuc = "";
    }
  } else if (bieuThuc.length > 0) {
    bieuThuc = bieuThuc.slice(0, -1);
  }
  oThongBao.textContent = "";
  capNhat();
}

function xuLyNut(giaTri) {
  if (giaTri === "C") {
    xoaHet();
  } else if (giaTri === "=") {
    tinhKetQua();
  } else if (giaTri === "()") {
    themNgoac();
  } else if (giaTri === "BS") {
    xoaMotKyTu();
  } else {
    themKyTu(giaTri);
  }
}

/* ---------- Gắn sự kiện chuột và bàn phím ---------- */

oBanPhim.addEventListener("click", (suKien) => {
  const nut = suKien.target.closest("button");
  if (!nut) return;
  xuLyNut(nut.dataset.giaTri);
});

const PHIM_TAT = {
  "*": "×",
  "x": "×",
  "X": "×",
  "/": "÷",
  "-": "−",
  "Enter": "=",
  "=": "=",
  "Backspace": "BS",
  "Escape": "C",
  "Delete": "C"
};

document.addEventListener("keydown", (suKien) => {
  const trenNut = suKien.target instanceof HTMLElement && suKien.target.closest("button");
  if (trenNut && (suKien.key === "Enter" || suKien.key === " ")) return;

  let giaTri = suKien.key;
  if (PHIM_TAT[giaTri]) giaTri = PHIM_TAT[giaTri];

  if (giaTri === "(" || giaTri === ")") {
    if (daTinh) {
      bieuThuc = "";
      daTinh = false;
    }
    themKyTu(giaTri);
  } else if (giaTri === "BS" || giaTri === "C" || giaTri === "=" || TOAN_TU.includes(giaTri) || laChuSo(giaTri) || giaTri === "." || giaTri === "()") {
    xuLyNut(giaTri);
  } else {
    return;
  }
  suKien.preventDefault();

  const nut = oBanPhim.querySelector('[data-gia-tri="' + giaTri + '"]');
  if (nut) {
    nut.classList.add("dang-bam");
    setTimeout(() => {
      nut.classList.remove("dang-bam");
    }, 120);
  }
});

capNhat();
