# Chibi 3D · THPT Lốp Trưởng

Trong Anime, chọn **Phong cách video → Chibi 3D · THPT Lốp Trưởng**. Dán bài ở bước 2 và đọc kế hoạch từng câu. Chọn **Vẽ thử** để xem ảnh tĩnh của tối đa 60 câu. Khi dựng, SonStudio đọc bằng giọng Việt hiện có và ghép phim dọc 720 × 1280 ở 24 hình/giây.

Mỗi bài trong ô tạo hàng loạt cần bắt đầu bằng một dòng `TÊN:`. Xem [kịch bản mẫu có ảnh](example.txt).

```text
TÊN: Trực nhật
VAI: Tú = Trang
CẢNH: lớp học | Tú, Huy
Tú (cười): Cậu trúng giải rồi!
[Huy: giơ tay]
Huy: Giải gì?
[Huy: quét lớp]
Tú: Giải quyết cái lớp này!
```

- Tên mẫu giữ nguyên tạo hình. Muốn đổi tên, khai báo VAI. Mã n1…n5 và g1…g5 chọn chính xác từng mẫu nam và nữ theo thứ tự bên dưới. VAI với Bạn nam hoặc Bạn nữ cho phép tự chọn mẫu.
- Tối đa hai học sinh trong một góc quay. Dòng trong ngoặc vuông áp dụng cho câu tiếp theo, kể cả khi người nói là người khác. Mỗi câu chọn một động tác. Tách câu để diễn liên tiếp.
- Với văn xuôi, máy dò từ khóa theo câu. Cảnh chưa biết mặc định về lớp học. Chỉ dẫn trong ngoặc vuông được ưu tiên hơn biểu cảm rồi đến từ khóa trong lời. Kiểm tra kế hoạch vì bộ quy tắc có thể hiểu sai phủ định, tên riêng hoặc câu nói đùa.
- Đặt dòng `CẬN: tên sản phẩm` trước một câu giới thiệu, gắn ảnh ở mục Ảnh sản phẩm và giữ mã ảnh khi sao chép. Ảnh lưu trong kho GitHub, chỉ dùng ảnh được phép chia sẻ. Ảnh thật xuất hiện ở góc cận riêng. Đạo cụ cầm tay là mô hình minh họa. Thiếu ảnh sẽ chặn dựng.
- Dòng ĐẾM và tiêu đề bảng không tạo hiệu ứng trong chế độ này. KẾT được đọc thành lời.

## Học sinh

Huy, Minh, Khánh, Dũng, Nam, Linh, Trang, My, An, Mai.

## Bối cảnh

- lớp học, phòng học, trong lớp, bảng đen
- sân trường, sân chào cờ
- cổng trường, trước cổng
- hành lang, dãy lớp
- thư viện, phòng đọc
- căng tin, căn tin, căng tin trường, nhà ăn
- sân bóng rổ, sân thể dục, nhà thi đấu
- phòng tắm, nhà tắm, nhà vệ sinh, bồn rửa
- phòng ngủ, ký túc xá, phòng trọ
- phòng khách, ghế sofa
- nhà bếp, phòng bếp, gian bếp
- cửa hàng, siêu thị, shop mỹ phẩm
- công viên, vườn hoa
- quán trà sữa, quán cà phê, quán cafe
- trạm xe buýt, bến xe, điểm chờ xe

## Hành động và cách viết tương đương

- rửa mặt, tạt nước
- xoa mặt, xoa gel, mát xa, massage, tẩy tế bào, tẩy da chết
- bôi kem, thoa kem, chấm kem
- xịt nước hoa, xịt lên cổ, xịt thơm
- chải tóc, vuốt tóc
- đánh răng, chải răng
- soi gương, nhìn gương
- lau mặt, thấm khô
- uống nước, uống trà, hút trà
- ăn bánh, ăn cơm, cắn bánh
- gọi điện, nghe điện thoại, a lô
- nhắn tin, bấm điện thoại, lướt điện thoại
- chụp ảnh, tự sướng, selfie
- đọc sách, đọc truyện, đọc bài
- viết bài, chép bài, ghi bài
- quét lớp, quét nhà, quét sân, trực nhật
- ném bóng, chơi bóng, bóng rổ
- đưa quà, tặng quà, trao quà, đưa cho
- cầm sản phẩm, cầm chai, cầm tuýp, cầm lên, giơ sản phẩm
- xem sản phẩm, ngắm sản phẩm, xem nhãn
- vẫy tay, chào bạn, xin chào
- chỉ tay, chỉ vào
- giơ tay, xung phong
- vỗ tay, hoan hô
- thả tim, bắn tim, tạo tim
- khoanh tay, giận dỗi
- nhún vai, bó tay
- suy nghĩ, đắn đo, chống cằm
- ngại ngùng, đỏ mặt, xấu hổ
- khóc, rơi nước mắt
- giật mình, ngạc nhiên, sửng sốt, hết hồn
- cười, vui vẻ, haha
- gật đầu, đồng ý
- lắc đầu, từ chối
- cúi chào, cúi đầu, xin lỗi
- nhảy lên, nhảy cẫng, bật nhảy
- chạy bộ, chạy tới, chạy vào, chạy đi
- đi bộ, bước vào, đi tới, bước đi
- quay đầu, ngoảnh lại, quay lại
- nói chuyện, kể chuyện, trò chuyện

## Kiểm tra từ thư mục gốc

Dùng Node 20+, Python 3.11+, Mesa EGL, DejaVu Sans Bold, FFmpeg và môi trường dựng Anime hiện có. Cài thêm các gói trong requirements.txt của thư mục này.

```sh
node anime/chibi/test.cjs
PYTHONPATH=anime python -m chibi.check
node -e "const script=require('fs').readFileSync('anime/chibi/example.txt','utf8');console.log(JSON.stringify({script,style:'chibi4',che:'duhoc'}))" > /tmp/job4.json
python anime/lam_phim.py --xem /tmp/job4.json /tmp/preview4
python anime/lam_phim.py /tmp/job4.json /tmp/movie4
```

Bảng ảnh thử ở /tmp/poses.jpg. Web và máy dựng cần cùng phiên bản. Worker chèn bộ phân tích từ web/src/chibi.html. Máy dựng chạy cùng tệp bằng Node. Các workflow anime.yml và xem-thu.yml cài gói bổ sung khi style là chibi4.

Các mô-đun core, camera và lighting dùng mã NoCodeHack Animation Engine với đường dẫn import điều chỉnh cho gói này. Xem [NOTICE](NOTICE) và [LICENSE](LICENSE).
