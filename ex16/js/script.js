const formThem = document.getElementById("form-them");
const oNhap = document.getElementById("o-nhap");
const danhSach = document.getElementById("danh-sach");
const chanTrang = document.getElementById("chan-trang");

const CONG_VIEC = [
  { ten: "Đọc chương HTML5 cơ bản", xong: true },
  { ten: "Làm bài tập CSS Grid", xong: false },
  { ten: "Quay video OBS nộp bài", xong: false }
];

function demChuaXong() {
  return CONG_VIEC.filter(function (viec) {
    return !viec.xong;
  }).length;
}

function capNhatChanTrang() {
  chanTrang.textContent = "Còn " + demChuaXong() + " việc chưa hoàn thành";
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

  li.addEventListener("click", function (suKien) {
    if (suKien.target.closest(".nut-xoa")) {
      CONG_VIEC.splice(chiSo, 1);
    } else {
      viec.xong = !viec.xong;
    }
    hienThiDanhSach();
  });

  return li;
}

function hienThiDanhSach() {
  danhSach.textContent = "";
  CONG_VIEC.forEach(function (viec, chiSo) {
    danhSach.appendChild(taoMuc(viec, chiSo));
  });
  capNhatChanTrang();
}

formThem.addEventListener("submit", function (suKien) {
  suKien.preventDefault();
  const tenMoi = oNhap.value.trim();
  if (tenMoi === "") {
    oNhap.focus();
    return;
  }
  CONG_VIEC.push({ ten: tenMoi, xong: false });
  oNhap.value = "";
  hienThiDanhSach();
  oNhap.focus();
});

hienThiDanhSach();
