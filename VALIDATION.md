# Kiểm tra bàn giao — 30/12/2026

## Tài nguyên

`npm run verify` kiểm tra tệp thực tế trong `public/characters/`:

- Đủ 100 ID và 100 tên riêng, không trùng.
- 50 nam, 50 nữ; nhỏ nhất 5 tuổi, lớn nhất 84 tuổi; có cả 5 nhóm tuổi.
- 800 SVG 2D, 800 PNG 2D, 800 PNG 3D, 100 bảng 8 biểu cảm, 100 GLB.
- Tổng cộng 2.600 tệp hình ảnh/mô hình, khoảng 204 MiB; chưa tính catalog và mã nguồn.
- Kiểm tra chữ ký PNG, chiều rộng 512 px, header và độ dài GLB.
- Mỗi người có 8 ảnh PNG khác nhau trong cả bản 2D và bản 3D.
- Cả 100 GLB được đọc lại bằng GLTFLoader; 4.871 mesh có dữ liệu hình học và metadata đúng nhân vật.

## Trình duyệt

`npm test`: **5/5 bài kiểm tra Playwright thành công** trên Chromium:

1. Mở đủ 100 nhân vật, kết hợp bộ lọc giới tính/độ tuổi, tìm không dấu và đặt lại tìm kiếm rỗng.
2. Chuyển biểu cảm, chuyển thư viện 2D/3D và kiểm tra ảnh thực sự tải được.
3. Lưu yêu thích sau reload, lọc yêu thích và bỏ yêu thích.
4. Mở chi tiết, đổi biểu cảm, xoay mô hình bằng kéo chuột, tải GLB theo biểu cảm và kiểm tra file tải về.
5. Mở link trực tiếp nhân vật số 100; viewport 390 × 844 không tràn ngang; mở/đóng cửa sổ bằng nút và phím Escape.

Không có lỗi JavaScript trong bài kiểm tra tương tác 3D. Đã xem ảnh chụp màn hình trang máy tính, điện thoại, cửa sổ 2D và cửa sổ 3D. Ảnh minh họa kiểm tra nằm trong `artifacts/`.

## Build và xuất lại

- `npm run build`: Vite tạo thành công website tĩnh trong `dist/`.
- `npm ci`: dùng lockfile với phiên bản dependencies đã cố định.
- `npm run assets`: hoàn tất xuất cả 100 nhân vật bằng SVG, GLTFExporter và Chromium/WebGL.
- Pipeline Pages luôn kiểm tra tài nguyên trước khi build và deploy.

## Phạm vi định dạng

- GLB lưu trong repo có biểu cảm tự nhiên; nút GLB trên website xuất biểu cảm đang chọn.
- Mô hình dùng hình học và vật liệu 3D thực, có thể xoay đủ 360°; chưa có skeleton/rig hay animation timeline.
- SVG và PNG 2D chứa nền màu; PNG 3D có nền trong suốt và bóng đổ.
- PNG tĩnh: 2D 512 × 600, 3D 512 × 589. Nút PNG trong trình xem 3D xuất ảnh ở góc máy hiện tại với chiều rộng 1.200 px.
- Ảnh và mô hình là đồ họa hoạt hình dựng bằng mã theo lựa chọn của người yêu cầu.
