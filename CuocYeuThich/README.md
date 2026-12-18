# Cửa hàng cầu lông gần tôi (CuocYeuThich)

Ứng dụng thực hành học phần IN4203 – Lập trình trên thiết bị di động. Ứng dụng dùng Expo SDK 58, React Native, TypeScript, React Navigation, Context API và StyleSheet với design tokens.

## Chạy ứng dụng

Yêu cầu Node.js 22.13+ (nhánh 22), 24.3+ (nhánh 24) hoặc 26+ và npm. Chạy từ thư mục chứa `package.json`.

```sh
npm ci
npm start
```

Mở trên thiết bị bằng Expo Go tương thích SDK 58. Có thể nhấn `w` để mở bản web, `a` để mở Android emulator hoặc `i` để mở iOS Simulator trên macOS.

```sh
npm run web
npm run typecheck
npm run lint
```

## Chức năng

- **Khám phá** tải 10 cửa hàng cầu lông giả lập tại Cao Lãnh theo từng trang. Có khung chờ, tiến độ, băng chuyền nổi bật, tìm kiếm, lọc, sắp xếp và kéo để làm mới.
- Khi được cấp quyền vị trí, ứng dụng hiển thị khoảng cách Haversine và chip **Gần tôi** để sắp xếp theo khoảng cách.
- Tab **Bản đồ** hiển thị marker cửa hàng trên điện thoại qua Expo Go. Nhấn marker rồi nhấn bong bóng thông tin để xem chi tiết. Trên trình duyệt, tab này hiển thị hướng dẫn mở bằng Expo Go.
- Nhấn trái tim trên thẻ hoặc trong màn hình chi tiết để thêm hoặc bỏ yêu thích. Tab **Yêu thích** hiển thị các cửa hàng đã lưu.
- Tab **Tôi** hiển thị vợt Astrox 100ZZ, phong cách Tấn công tốc độ và số cửa hàng yêu thích.

Tên cửa hàng, địa chỉ, tọa độ, giá, mô tả và đánh giá đều là dữ liệu giả lập dùng để minh họa. Danh sách yêu thích được giữ trong Context API cho phiên sử dụng hiện tại và được đặt lại khi tải lại ứng dụng.

## Cấu trúc mã nguồn

- `App.tsx` khởi tạo provider và điều hướng.
- `navigation/AppNavigator.tsx` chứa Bottom Tabs và Native Stack.
- `screens/` chứa các màn hình Khám phá, Chi tiết, Bản đồ, Yêu thích và Tôi.
- `components/CafeCard.tsx` hiển thị thẻ cửa hàng.
- `context/FavoritesContext.tsx` quản lý trạng thái yêu thích.
- `data/cafes.ts` chứa dữ liệu cửa hàng minh họa.
- `hooks/useUserLocation.ts` xin quyền và lấy tọa độ người dùng.
- `utils/distance.ts` tính khoảng cách Haversine.
- `services/api.ts` giả lập API tải theo trang.
- `theme.ts` định nghĩa design tokens và kiểu dùng chung. `types.ts` định nghĩa kiểu cửa hàng và tham số điều hướng.
