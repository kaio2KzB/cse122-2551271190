# CSE122 – Lập trình Web (MSSV 2551271190)

Bộ bài tập thực hành môn **CSE122 – Lập trình Web**, được xây dựng tuần tự theo đề thi của môn học.
Mỗi bài là một trang web hoàn chỉnh (HTML5, CSS3 và JavaScript thuần, không dùng thư viện ngoài),
được tổ chức thành một thư mục riêng (`ex01`–`ex08`, `ex9`–`ex24`) và có thể mở trực tiếp trên trình duyệt.

## Mô tả

- **HTML5**: cấu trúc ngữ nghĩa (`header`, `main`, `section`, `article`, `figure`, `footer`), thuộc tính `alt`, `width`/`height` cho ảnh, `aria-*` cho các thành phần tương tác.
- **CSS3**: Flexbox, CSS Grid, biến CSS (`--custom-properties`), hiệu ứng chuyển động, `@media` responsive, bộ lọc (filter) và SVG filter.
- **JavaScript**: xử lý sự kiện, thao tác DOM, kiểm tra biểu mẫu (form validation), `setInterval`, `Intl.DateTimeFormat`, `new Date()`.
- **Hình ảnh**: dùng đường dẫn tương đối `images/...`, đặt `width`/`height` để tránh nhảy bố cục (CLS).

## Danh sách bài tập

| Bài | Thư mục | Nội dung |
| --- | --- | --- |
| 01 | `ex01/` | Bốn mùa |
| 02 | `ex02/` | Hành trình Trung Hoa |
| 03 | `ex03/` | Vịnh Hạ Long – Kỳ quan thiên nhiên thế giới |
| 04 | `ex04/` | Đà Nẵng – Thành phố đáng sống |
| 05 | `ex05/` | Công ty Hoa tươi Nhân Ái |
| 06 | `ex06/` | Các món ngon Hà Nội |
| 07 | `ex07/` | Chương trình khuyến mãi dầu gội Double Rich |
| 08 | `ex08/` | Ai? Cái gì? Ở đâu? |
| 09 | `ex9/` | Hồ sơ cá nhân |
| 10 | `ex10/` | Liên hệ với chúng tôi |
| 11 | `ex11/` | Thư viện ảnh Việt Nam |
| 12 | `ex12/` | Ứng dụng In lịch tờ theo Ngày – Tháng – Năm |
| 13 | `ex13/` | Đồng hồ số điện tử thời gian thực (setInterval) |
| 14 | `ex14/` | Trang chuyên đề 6 Kỳ quan thiên nhiên Việt Nam |
| 15 | `ex15/` | Ứng dụng Máy tính bỏ túi đơn giản (Calculator) |
| 16 | `ex16/` | Ứng dụng Quản lý danh sách việc cần làm (To-do List) |
| 17 | `ex17/` | Kiểm tra dữ liệu biểu mẫu bằng JavaScript (Form Validation) |
| 18 | `ex18/` | Bài viết “Bông điên điển” & Danh sách ẩm thực 2 cột |
| 19 | `ex19/` | Trang địa danh “Mũi Né – Huyền bí và quyến rũ” |
| 20 | `ex20/` | Phòng thí nghiệm hiệu ứng ảnh với CSS3 & SVG Filter |
| 21 | `ex21/` | Bố cục cổng thông tin 4 vùng với CSS Grid Areas |
| 22 | `ex22/` | Chuyển đổi giao diện Sáng / Tối với CSS Variables & JS |
| 23 | `ex23/` | Thư viện ảnh nghệ thuật với hiệu ứng Hover Zoom |
| 24 | `ex24/` | Bảng giá dịch vụ 3 gói chuyên nghiệp (Pricing Table) |

## Xem trước

![Xem trước bài 11 – Thư viện ảnh Việt Nam](docs/screenshots/ex11-thu-vien-anh.jpg)

## Cấu trúc thư mục

```text
cse122-2551271190/
├── README.md
├── .gitignore
├── docs/
│   ├── git-btth01.md
│   └── screenshots/
├── ex01/
│   └── index.html
├── ex02/
│   ├── index.html
│   ├── css/style.css
│   └── images/
├── ...
└── ex24/
    ├── index.html
    └── css/style.css
```

Mỗi bài tuân theo cấu trúc bắt buộc của môn:

```text
exNN/
├── index.html          # trang chính
├── css/style.css       # toàn bộ CSS, nạp bằng <link rel="stylesheet" href="css/style.css">
├── js/script.js        # toàn bộ JavaScript (bài có yêu cầu), nạp bằng <script src="js/script.js"></script>
└── images/             # hình ảnh của bài (bài có yêu cầu), gọi bằng đường dẫn tương đối
```

## Cách chạy

1. Clone kho mã nguồn:

   ```bash
   git clone https://github.com/kaio2KzB/cse122-2551271190.git
   ```

2. Mở thư mục bài cần xem và nhấp đúp vào `index.html` để chạy trực tiếp bằng trình duyệt
   (Chrome, Edge, Firefox, ...).
3. Hoặc mở thư mục dự án bằng VS Code, chuột phải tệp `index.html` → **Open with Live Server**
   nếu đã cài tiện ích Live Server.
4. Khi cập nhật mã nguồn, nhấn **Ctrl + F5** để tải lại trang và xóa bộ nhớ đệm (cache) của trình duyệt.

## Quy ước đặt tên

- Một kho mã nguồn cho cả môn: `cse122-2551271190`; mỗi bài là một thư mục riêng (`ex01`–`ex08`, `ex9`–`ex24`).
- Mọi thư mục, tệp đặt bằng tiếng Anh, chữ thường, nối bằng dấu gạch ngang, không dấu cách,
  không dùng tiếng Việt (kể cả không dấu).
- Lịch sử commit chia nhỏ theo từng bước (cấu trúc HTML, CSS, JavaScript, tài nguyên, README) với
  thông điệp theo dạng conventional commit, ví dụ `feat(ex12): ...`, `style(ex12): ...`.

## Tác giả & Liên hệ

- **Họ tên / MSSV**: 2551271190
- **Email**: 2551271190@st.hu.edu.vn
- **GitHub**: [kaio2KzB](https://github.com/kaio2KzB)
- **Môn học**: CSE122 – Lập trình Web
