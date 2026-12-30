# Bản Sắc — 100 con người, ngàn câu chuyện

Thư viện nhân vật nguyên bản bằng tiếng Việt. Mỗi nhân vật có tên riêng, đặc điểm nhận diện nhất quán giữa ảnh vector 2D và mô hình 3D thực sự.

- **Website:** https://shirmtry.github.io/ban-sac-100/
- **Mã nguồn:** https://github.com/shirmtry/ban-sac-100
- **Tải toàn bộ tài nguyên:** https://github.com/shirmtry/ban-sac-100/releases/latest

## Bộ tài nguyên

| Nội dung | Số lượng | Định dạng |
| --- | ---: | --- |
| Nhân vật có tên riêng | 100 | JSON |
| Nhân vật nam / nữ | 50 / 50 | 5–84 tuổi, 5 nhóm tuổi |
| Biểu cảm mỗi người | 8 | Tự nhiên, vui vẻ, buồn, giận dỗi, ngạc nhiên, cười lớn, nháy mắt, buồn ngủ |
| Ảnh vector 2D | 800 | SVG, viewBox 512 × 600 |
| Ảnh raster 2D | 800 | PNG 512 × 600 |
| Ảnh render 3D | 800 | PNG 512 × 589, nền trong suốt |
| Bảng biểu cảm | 100 | SVG 2048 × 1280 |
| Mô hình 3D | 100 | GLB / glTF 2.0, biểu cảm tự nhiên |

Tổng cộng **2.600 tệp hình ảnh và mô hình**, cùng danh mục `catalog.json`. Website còn xuất GLB theo **biểu cảm đang chọn** và PNG 3D ở góc máy đang xem. Mỗi GLB chứa hình học, vật liệu và thông tin nhân vật; có thể mở trong Blender hoặc các phần mềm hỗ trợ glTF.

Các nhân vật mang phong cách đồ chơi hoạt hình; đây là nhân vật hư cấu, không mô phỏng người thật. Toàn bộ hình học, nét vẽ và biểu cảm được dựng bằng mã, không phụ thuộc API tạo ảnh.

## Chức năng website

- Tìm kiếm tiếng Việt có hoặc không dấu theo tên, nghề nghiệp, tính cách hoặc mã.
- Kết hợp bộ lọc giới tính và 5 nhóm tuổi.
- Chuyển cả thư viện giữa ảnh 2D và ảnh 3D; đổi biểu cảm đồng loạt.
- Xem và xoay mô hình 3D, phóng to, đặt lại góc nhìn.
- Lưu yêu thích trên trình duyệt, không cần đăng nhập.
- Tải SVG, PNG, bảng 8 biểu cảm và mô hình GLB.
- Liên kết trực tiếp, ví dụ `/#nhan-vat/bs-042`.
- Giao diện responsive, hỗ trợ bàn phím và trình đọc màn hình. `Ctrl/Cmd + K` mở ô tìm kiếm; `Esc` đóng cửa sổ nhân vật.
- Tự chuyển sang ảnh render nếu thiết bị không có WebGL.

## Chạy cục bộ

Yêu cầu Node.js 24 trở lên.

```sh
npm ci
npm run dev
```

Các tài nguyên đã được lưu đầy đủ trong repo; không cần xuất lại để chạy hoặc deploy.

```sh
npm run verify       # Kiểm tra đủ 100 nhân vật, 2.600 tệp, header PNG/GLB và 8 biểu cảm khác nhau
npm run build        # Tạo dist/ để triển khai tĩnh
npx playwright install chromium
npm test             # Kiểm tra tìm kiếm, bộ lọc, yêu thích, 3D, tải GLB và điện thoại
```

## Tạo lại tài nguyên

```sh
npx playwright install chromium
npm run assets
# Hoặc tiếp tục một lần xuất bị gián đoạn:
npm run assets -- --resume
```

`src/data/characters.js` là nguồn nhận diện chung. `src/art/portrait.js` vẽ SVG. `src/art/model.js` tạo mô hình Three.js. `scripts/export-assets.mjs` xuất vector, GLB và render PNG bằng Chromium/WebGL; không gửi dữ liệu đến dịch vụ tạo ảnh. Cần trình duyệt hỗ trợ WebGL hoặc bộ render phần mềm.

```text
public/characters/
  catalog.json
  bs-001/
    2d/{neutral,happy,sad,angry,surprised,laugh,wink,sleepy}.{svg,png}
    3d/{neutral,happy,sad,angry,surprised,laugh,wink,sleepy}.png
    expressions.svg
    model.glb
  ... bs-100/
```

## Triển khai

Push lên `main` sẽ chạy GitHub Actions: cài dependencies, kiểm tra tài nguyên, build Vite, rồi triển khai GitHub Pages. Trong Settings → Pages, chọn nguồn **GitHub Actions**. `base: './'` cho phép phục vụ dưới đường dẫn repo hoặc một máy chủ tĩnh khác. Thư mục `dist` có thể deploy độc lập.

## Giấy phép

- Hình vẽ, PNG, mô hình GLB và dữ liệu nhân vật: **CC0 1.0**, xem [ASSET-LICENSE.txt](ASSET-LICENSE.txt). Được chỉnh sửa và dùng thương mại; không bắt buộc ghi nguồn.
- Mã nguồn: **MIT**, xem [LICENSE](LICENSE).
- Three.js: MIT. Be Vietnam Pro và Space Grotesk: SIL Open Font License, được tải từ Google Fonts; có font hệ thống dự phòng.

Xem [VALIDATION.md](VALIDATION.md) để biết kết quả kiểm tra và phạm vi bàn giao.
