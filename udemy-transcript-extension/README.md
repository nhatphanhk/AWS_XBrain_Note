# Udemy Bulk Transcript Downloader (Microsoft Edge Extension)

Extension dành cho **Microsoft Edge (Manifest V3)** giúp tải hàng loạt (bulk download) transcript/phụ đề của toàn bộ hoặc từng phần video bài giảng trên Udemy (hỗ trợ cả `www.udemy.com` và Udemy Business `*.udemy.com`).

## Tính năng chính

- **Tự động nhận diện khóa học đang mở** trên tab Edge (Course ID, Title, danh sách Section & Video Lecture).
- **Chọn lọc linh hoạt**: Tải toàn bộ khóa học, chọn theo từng Section, hoặc chọn từng Lecture cụ thể.
- **Đa dạng định dạng xuất**:
  - **Markdown (Timed — XBrain Format `.md`)**: Có metadata khóa học, link bài giảng và chia đoạn theo mốc thời gian `[MM:SS - MM:SS]` (tương thích cấu trúc `AWS_Resources/`).
  - **Markdown (Clean `.md`)**: Metadata + văn bản liền mạch không kèm timestamp.
  - **Plain Text (`.txt`)**: Văn bản thuần sạch sẽ, tự động ghép câu và loại bỏ dòng lặp.
  - **WebVTT (`.vtt`)**: Giữ nguyên phụ đề gốc từ Udemy.
  - **SubRip (`.srt`)**: Chuyển đổi chuẩn `.srt`.
- **2 chế độ tải**:
  - **Tải gộp 1 file ZIP (Khuyên dùng)**: Giữ nguyên cây thư mục `Section/Lecture.md`, không bị Edge hỏi xác nhận tải nhiều file.
  - **Tải từng file lẻ**: Tải trực tiếp vào thư mục `Downloads/<course-slug>/<section>/`.
- **Tùy chọn gộp toàn bộ khóa học**: Xuất thêm 1 file `_ALL_TRANSCRIPTS` tổng hợp toàn bộ bài giảng.
- **Chạy nền bền bỉ (Service Worker)**: Đóng popup không làm gián đoạn quá trình tải; tự động throttle & retry khi gặp rate limit `429`.

---

## Cài đặt vào Microsoft Edge (Load Unpacked)

1. Mở Microsoft Edge và truy cập: `edge://extensions/`
2. Bật **Developer mode** (Chế độ nhà phát triển) ở góc dưới bên trái (hoặc thanh bên trái).
3. Nhấn **Load unpacked** (Tải tiện ích đã giải nén).
4. Chọn thư mục `udemy-transcript-extension` trong project này.
5. Ghim icon **Udemy Bulk Transcript Downloader** lên thanh công cụ Edge.

## Cách sử dụng

1. Đăng nhập tài khoản Udemy trên Microsoft Edge và mở trang học của một khóa học bất kỳ (ví dụ: `https://www.udemy.com/course/.../learn/...`).
2. Nhấn vào icon extension trên thanh công cụ Edge.
3. Extension sẽ tự động tải danh sách chương & bài giảng của khóa học.
4. Chọn **Ngôn ngữ phụ đề**, **Định dạng file**, **Chế độ tải (ZIP hoặc từng file)** và tick chọn các chương/bài muốn tải.
5. Nhấn **Bắt đầu tải** và theo dõi tiến trình. File sẽ được lưu vào thư mục `Downloads` của trình duyệt.

## Cấu trúc thư mục

```text
udemy-transcript-extension/
├── manifest.json
├── README.md
├── icons/
│   ├── icon16.png
│   ├── icon48.png
│   └── icon128.png
└── src/
    ├── background.js          # Service Worker: điều phối tải, gọi Udemy API 2.0, quản lý state
    ├── content.js             # Content Script: lấy courseId / slug từ trang Udemy đang mở
    ├── utils/
    │   ├── vtt-parser.js      # Parse VTT, deduplicate cue, format MD/TXT/SRT
    │   └── zip-builder.js     # Pure-JS ZIP archive builder (UTF-8, CRC32)
    └── popup/
        ├── popup.html         # Giao diện điều khiển
        ├── popup.css          # Styling hiện đại (Edge Fluent-inspired)
        └── popup.js           # Logic UI, filter, đồng bộ tiến trình với Service Worker
```
