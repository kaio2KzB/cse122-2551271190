const anhHoaHong = document.getElementById("anh-hoa-hong");
const thanhNut = document.getElementById("thanh-nut");
const cacNut = [...thanhNut.querySelectorAll(".nut-hieu-ung")];

thanhNut.addEventListener("click", (suKien) => {
  const nut = suKien.target.closest(".nut-hieu-ung");
  if (!nut) return;

  cacNut.forEach((item) => {
    item.classList.remove("active");
    item.setAttribute("aria-pressed", "false");
  });
  nut.classList.add("active");
  nut.setAttribute("aria-pressed", "true");
  anhHoaHong.dataset.hieuUng = nut.dataset.hieuUng;
});
