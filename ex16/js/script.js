const formThem = document.getElementById("form-them");
const oNhap = document.getElementById("o-nhap");
const loiNhap = document.getElementById("loi-nhap");
const danhSach = document.getElementById("danh-sach");
const soViec = document.getElementById("so-viec");

const CONG_VIEC = [
  { ten: "Đọc chương HTML5 cơ bản", xong: true },
  { ten: "Làm bài tập CSS Grid", xong: false },
  { ten: "Quay video OBS nộp bài", xong: false }
];

const demChuaXong = () => CONG_VIEC.filter((viec) => !viec.xong).length;

let soViecChua = -1;

function capNhatSoViec() {
  const hienTai = demChuaXong();
  if (hienTai !== soViecChua) {
    soViecChua = hienTai;
    soViec.textContent = "Còn " + hienTai + " việc chưa hoàn thành";
  }
}

function taoMuc(viec, chiSo) {
  const li = document.createElement("li");
  if (viec.xong) li.classList.add("done");

  const nutKiem = document.createElement("button");
  nutKiem.type = "button";
  nutKiem.className = "o-kiem";
  nutKiem.setAttribute("aria-pressed", String(viec.xong));
  nutKiem.setAttribute("aria-label", "Đánh dấu hoàn thành: " + viec.ten);

  const ten = document.createElement("span");
  ten.className = "ten-viec";
  ten.textContent = viec.ten;

  const nutXoa = document.createElement("button");
  nutXoa.type = "button";
  nutXoa.className = "nut-xoa";
  nutXoa.textContent = "Xoá";
  nutXoa.setAttribute("aria-label", "Xoá công việc: " + viec.ten);

  li.append(nutKiem, ten, nutXoa);

  nutKiem.addEventListener("click", () => {
    viec.xong = !viec.xong;
    nutKiem.setAttribute("aria-pressed", String(viec.xong));
    li.classList.toggle("done", viec.xong);
    capNhatSoViec();
  });

  nutXoa.addEventListener("click", () => {
    CONG_VIEC.splice(chiSo, 1);
    hienThiDanhSach({ focusTen: viec.ten });
    capNhatSoViec();
  });

  return li;
}

function hienThiDanhSach(tuyChon = {}) {
  danhSach.textContent = "";
  CONG_VIEC.forEach((viec, chiSo) => {
    danhSach.appendChild(taoMuc(viec, chiSo));
  });
  capNhatSoViec();

  if (tuyChon.focusTen) {
    const muc = [...danhSach.children].find((li) => li.querySelector(".ten-viec").textContent === tuyChon.focusTen);
    if (muc) {
      muc.querySelector(".o-kiem").focus();
      return;
    }
  }
  oNhap.focus();
}

formThem.addEventListener("submit", (suKien) => {
  suKien.preventDefault();
  const tenMoi = oNhap.value.trim();

  if (tenMoi === "") {
    loiNhap.textContent = "Vui lòng nhập tên công việc.";
    oNhap.setAttribute("aria-invalid", "true");
    oNhap.focus();
    return;
  }

  loiNhap.textContent = "";
  oNhap.removeAttribute("aria-invalid");
  CONG_VIEC.push({ ten: tenMoi, xong: false });
  oNhap.value = "";
  hienThiDanhSach();
  oNhap.focus();
});

oNhap.addEventListener("input", () => {
  loiNhap.textContent = "";
  oNhap.removeAttribute("aria-invalid");
});

hienThiDanhSach();
oNhap.focus();
