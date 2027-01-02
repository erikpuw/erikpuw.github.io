# erikpuw

**Tiếng Việt** · [English](README.en.md)

Phần mềm Windows của erikpuw, do người Việt Nam phát triển.

Mời bạn ghé [erikpuw.github.io](https://erikpuw.github.io/) để xem từng ứng dụng, phiên bản mới nhất, số sao, lượt fork, lượt tải và tải trực tiếp từ GitHub Releases.

Trang có mười một ngôn ngữ: Việt, Anh, Trung giản thể, Nhật, Hàn, Thái, Tây Ban Nha, Bồ Đào Nha, Đức, Nga và Pháp. Lần đầu mở, trang chọn ngôn ngữ theo múi giờ của máy, không khớp thì dùng tiếng Anh. Bạn đổi lại ở nút có quả địa cầu trên đầu trang.

Cần liên hệ thì bấm nút Liên hệ ở đầu trang để gửi email.

## Cấu trúc

Website là một trang tĩnh duy nhất, không cần bước build:

- `index.html`, `styles.css`, `app.js`: giao diện và logic.
- `puwnotch.html`, `puwbar.html`, `puwpet.html`...: link riêng của từng ứng dụng, ví dụ `erikpuw.github.io/puwpet`. Mỗi tệp có ảnh và lời giới thiệu riêng khi chia sẻ link, người bấm vào thì tới đúng ứng dụng trên trang chính.
- `banner-player.js`: phát banner động khi trình duyệt chặn video tự phát.
- `snow.js`: tuyết rơi, đọng trên nút và văng ra khi chuột lướt qua, mỗi năm tự chạy từ 20/12 đến hết ngày 31/12.
- `holidays.js`: lời chúc ở Home, mỗi năm tự hiện. Giáng sinh từ 20/12 đến hết 30/12, Tết Dương từ 31/12 đến hết 1/1, Tết Âm từ mùng 1 đến hết mùng 7. Pháo hoa, con giáp và loại hoa đổi theo năm.
- `assets/fonts/`: phông viết tay của lời chúc, chỉ có đúng những chữ đang dùng. Sửa lời chúc thì phải lấy lại phông.
- `icons/`: biểu tượng từng ứng dụng.
- `media/`: banner 1280×640 của từng ứng dụng. Ảnh tĩnh là WebP, có bản Việt và Anh. Banner động gồm một MP4 và một WebP cùng tên lấy từ khung hình đầu.
- `assets/`: favicon, ảnh chia sẻ và giấy phép biểu tượng.

Trang hiện ảnh WebP trước, rồi phát MP4 của cảnh đang xem và tải sẵn các cảnh còn lại của ứng dụng đó. Thêm banner động thì đặt MP4 cạnh WebP cùng tên và khai báo `animated: true` trong `ALL_APPS`.

Thêm ngôn ngữ thì khai báo tên và múi giờ trong `LANGS`, rồi thêm bản dịch vào `UI_TEXT`, `HOME_TEXT` và từng mục của `ALL_APPS`. Mỗi cảnh khai báo `src` là banner bản Anh và cần đủ tệp cho mọi ngôn ngữ, tên tệp kết thúc bằng mã ngôn ngữ (`vi`, `en`, `ch`, `jp`, `kr`, `th`, `es`, `pt`, `de`, `ru`, `fr`).

Để ẩn hoặc hiện một ứng dụng, đổi `hidden` của mục đó trong `ALL_APPS` ở `app.js`. Ứng dụng đang hiện cần có tệp link riêng cùng tên với `id`, hoặc với `link` nếu mục đó có khai báo.

## Bản quyền

© 2026 erikpuw. Bảo lưu mọi quyền. Chi tiết trong [LICENSE](LICENSE).
