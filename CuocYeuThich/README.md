# CuocYeuThich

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

- **Khám phá** hiển thị 10 loại cước Yonex. Nhấn thẻ để xem thông số và mô tả.
- Nhấn trái tim trên thẻ hoặc trong màn hình chi tiết để thêm hoặc bỏ yêu thích. Tab **Yêu thích** hiển thị các mẫu đã lưu.
- Tab **Tôi** hiển thị vợt Astrox 100ZZ, phong cách Tấn công tốc độ và số cước yêu thích.

Giá và đánh giá là dữ liệu minh họa. Danh sách yêu thích được giữ trong Context API cho phiên sử dụng hiện tại và được đặt lại khi tải lại ứng dụng.

## Cấu trúc mã nguồn

- `App.tsx` khởi tạo provider và điều hướng.
- `navigation/AppNavigator.tsx` chứa Bottom Tabs và Native Stack.
- `screens/` chứa bốn màn hình Khám phá, Chi tiết, Yêu thích và Tôi.
- `components/CafeCard.tsx` hiển thị thẻ cước.
- `context/FavoritesContext.tsx` quản lý trạng thái yêu thích.
- `data/cafes.ts` chứa dữ liệu cước.
- `theme.ts` định nghĩa design tokens và kiểu dùng chung. `types.ts` định nghĩa kiểu sản phẩm và tham số điều hướng.
