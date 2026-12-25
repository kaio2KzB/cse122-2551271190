const nutGat = document.getElementById("cong-gat");
const chanTrang = document.getElementById("chan-trang");

const MO_TA_SANG = "Đây là giao diện ở chế độ SÁNG (đang tắt).";
const MO_TA_TOI = "Đây là giao diện ở chế độ TỐI (đang bật).";

const capNhatGiaoDien = (laCheDoToi) => {
  document.body.classList.toggle("toi", laCheDoToi);
  nutGat.setAttribute("aria-checked", String(laCheDoToi));
  chanTrang.textContent = laCheDoToi ? MO_TA_TOI : MO_TA_SANG;
};

nutGat.addEventListener("click", () => {
  capNhatGiaoDien(!document.body.classList.contains("toi"));
});

capNhatGiaoDien(document.body.classList.contains("toi"));
