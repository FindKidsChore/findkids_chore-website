# Kế hoạch trang Admin quản lý dịch vụ tích hợp

- Ngày lập: 17/12/2026.
- Trạng thái: **Đề xuất — chờ duyệt, chưa triển khai**.
- Phạm vi liên quan: `FINDKIDS_CHORE-WEB`, NestJS Core/Worker và FastAPI AI trong Backend.
- Mục tiêu: quản trị cấu hình AI, LiveKit và vòng đời khóa truy cập từ một giao diện nội bộ, có phân quyền, kiểm tra kết nối và lịch sử thay đổi.

## 1. Hiện trạng đã kiểm tra

- NestJS sử dụng `ConfigService` để đọc `LIVEKIT_URL`, `LIVEKIT_API_KEY`, `LIVEKIT_API_SECRET`. Luồng cấp token và xác thực webhook đều phụ thuộc cặp key/secret.
- FastAPI có `AI_API_KEY`, `VLM_PROVIDER` và các cấu hình model. `Settings` hiện được khởi tạo khi tiến trình khởi động; provider hiện có là `gemini` hoặc `local`.
- Vì vậy, chỉ thêm form lưu khóa trên Web sẽ chưa làm cấu hình mới có hiệu lực ở các dịch vụ. Cần cơ chế đọc, kiểm tra và áp dụng phiên bản cấu hình.
- Cấu hình thực tế, môi trường triển khai và hợp đồng API hiện hành phải được kiểm tra lại khi bắt đầu thực hiện. Kế hoạch này không xác nhận đã có API Admin hoặc cơ chế đổi khóa lúc chạy.

### 1.1. Bổ sung cấu hình môi trường Web ngày 17/12/2026

Đã kiểm tra tên biến trong `.env` của Web, không sao chép giá trị vào tài liệu:

| Biến          | Vai trò dự kiến                                           | Nơi sử dụng             |
| ------------- | --------------------------------------------------------- | ----------------------- |
| `ENV`         | Chọn cấu hình kết nối Backend cho deployment Web          | Phía server của Next.js |
| `API_URL_DEV` | Địa chỉ Backend phát triển hoặc Staging được phép sử dụng | Phía server của Next.js |
| `API_URL_PRO` | Địa chỉ Backend Production                                | Phía server của Next.js |

**Quy tắc dự kiến, chưa được triển khai trong mã nguồn:**

- Đề xuất thống nhất `ENV=dev` chọn `API_URL_DEV`, `ENV=pro` chọn `API_URL_PRO`. Khi triển khai cần đối chiếu quy ước giá trị hiện có, chốt cách chuẩn hóa và cập nhật tài liệu; không tự sửa `.env` trong bước lập kế hoạch này.
- Tập trung việc đọc và kiểm tra ba biến trong một module cấu hình server; không rải điều kiện chọn URL trong từng component hoặc API handler.
- Không dùng `NODE_ENV` để suy ra Backend đích: bản build tối ưu của Preview và Production không nhất thiết sử dụng cùng Backend.
- Khi chức năng cần gọi API được khởi tạo, phải kiểm tra `ENV` hợp lệ và URL tương ứng tồn tại, có định dạng phù hợp. Không tự chuyển sang URL còn lại khi thiếu cấu hình hoặc kết nối lỗi.
- Production dùng địa chỉ HTTPS; trên Vercel không dùng `localhost` hoặc IP LAN làm Backend đích. Preview cần Backend dev/Staging mà môi trường Vercel truy cập được.
- Cấu hình môi trường được xác định phía server cho từng deployment; không cho query string, header hoặc tham số do trình duyệt gửi lên thay Backend đích.
- Giữ các tên biến hiện có ở phạm vi server. Đề xuất Next.js làm lớp trung gian cùng origin cho giao diện Admin, chuyển tiếp các yêu cầu được xác thực tới NestJS; không trả giá trị cấu hình hoặc khóa dịch vụ về trình duyệt.
- Lớp trung gian không thay thế xác thực/phân quyền của NestJS, không trở thành proxy gọi URL tùy ý và không lưu lại khóa mới khi chuyển tiếp thao tác quản trị.
- Chưa tạo thêm biến `NEXT_PUBLIC_API_URL` hoặc đổi tên ba biến hiện tại. Nếu sau này chọn phương án gọi trực tiếp Backend từ trình duyệt, cần chốt lại hợp đồng cấu hình công khai, phiên đăng nhập và CORS trước khi thực hiện.
- Landing page hiện chưa sử dụng ba biến này. Việc bổ sung kế hoạch không làm thay đổi hành vi hiện tại; build trang giới thiệu không phụ thuộc một Backend chưa được tích hợp.

**Phân biệt hai loại môi trường:** `ENV` chọn Backend mà Web kết nối. Bộ lọc môi trường AI/LiveKit trong Admin chỉ thao tác trong phạm vi Backend và quyền được cấp, không được dùng để tùy ý chuyển Web sang Backend khác.

**Trên Vercel:** khai báo ba biến trong Project Settings → Environment Variables. Dự kiến Preview dùng `ENV=dev`, Production dùng `ENV=pro`; điền URL thực tế riêng cho từng scope theo hạ tầng đã chốt. Không chép giá trị từ `.env` vào `vercel.json`, Git hoặc tài liệu. Sau khi đổi biến cần tạo deployment mới để áp dụng nhất quán.

## 2. Phạm vi phiên bản đầu

| Hạng mục          | Chức năng dự kiến                                                                                                         |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------- |
| Đăng nhập Admin   | Tài khoản quản trị hệ thống riêng, thu hồi phiên và kiểm tra quyền tại BE                                                 |
| Kết nối Backend   | Module cấu hình server dùng `ENV`, `API_URL_DEV`, `API_URL_PRO`; xác thực môi trường và chuyển tiếp API Admin qua Next.js |
| Tổng quan dịch vụ | Môi trường, trạng thái cấu hình, phiên bản đang dùng, lần kiểm tra gần nhất                                               |
| AI                | Cấu hình Gemini/local trong phạm vi engine đang hỗ trợ; model, cập nhật key khi cần, kiểm tra kết nối                     |
| LiveKit           | URL, cập nhật đồng bộ cặp API key/secret, kiểm tra kết nối và sự sẵn sàng của webhook                                     |
| Vòng đời cấu hình | Lưu nháp, kiểm tra, áp dụng, xem trạng thái đồng bộ và khôi phục phiên bản còn hợp lệ                                     |
| Nhật ký           | Người thao tác, thời điểm, dịch vụ, phiên bản, hành động và kết quả                                                       |

Giao diện có thể nằm tại `/admin` trong cùng dự án Next.js, nhưng phải tách layout khỏi landing page. Dùng tiếng Việt và tiếng Anh theo hướng Web hiện tại.

Chưa đưa vào bản đầu: quản lý toàn bộ người dùng/gia đình, can thiệp số sao, duyệt nhiệm vụ, thanh toán, quản lý AWS/Firebase/database credentials, hoặc thêm provider AI chưa được Backend hỗ trợ. Các tích hợp này có thể mở rộng sau bằng kế hoạch riêng.

## 3. Quyền truy cập

- Tách Admin hệ thống khỏi vai trò phụ huynh, bé và chủ gia đình. `isOwner` của một gia đình không cấp quyền quản trị hệ thống.
- BE xác thực và phân quyền mọi API Admin; việc ẩn route hoặc nút trên FE không phải cơ chế bảo vệ.
- Tài khoản Admin được cấp qua quy trình nội bộ, không có đăng ký công khai hoặc tự nâng quyền từ tài khoản gia đình.
- Đề xuất quyền đọc trạng thái/nhật ký và quyền thay đổi cấu hình tách biệt; Super Admin được chỉ định mới được thay khóa Production.
- Có giới hạn thử đăng nhập, thời hạn phiên và thu hồi phiên. Đề xuất bắt buộc MFA cho Admin Production và xác thực lại trước thao tác nhạy cảm.
- Chốt mô hình danh tính và cách cấp tài khoản đầu tiên trước khi thêm schema hoặc API đăng nhập.

## 4. Lưu trữ khóa bí mật

### Hướng đề xuất

- Dùng kho bí mật, ví dụ **AWS Secrets Manager** nếu phù hợp hạ tầng đang vận hành. Nhà cung cấp lưu secrets là quyết định cần chốt, chưa coi AWS Secrets Manager là dịch vụ đã được cấu hình.
- Database lưu metadata: dịch vụ, môi trường, endpoint/model công khai, tham chiếu secret, phiên bản, trạng thái kiểm tra/áp dụng, người cập nhật và thời điểm.
- Không lưu key/secret dạng rõ trong database, Git, file cấu hình công khai, bundle Web/Mobile hoặc biến `NEXT_PUBLIC_*`/`EXPO_PUBLIC_*`.
- Web gửi khóa mới qua HTTPS đến API Admin được bảo vệ. API đọc danh sách/chi tiết chỉ trả `configured`, phiên bản và metadata; không trả lại giá trị bí mật đã lưu. Không có nút xem lại toàn bộ khóa trong bản đầu.
- Không lưu khóa vào localStorage, URL, analytics, log request/response, audit diff, thông báo lỗi hoặc bản xuất dữ liệu.
- Quyền đọc kho bí mật cấp tối thiểu cho workload cần sử dụng; Admin FE không nhận quyền truy cập trực tiếp kho secrets.
- Nếu chọn phương án database mã hóa thay thế, phải có kế hoạch riêng cho quản lý khóa mã hóa ngoài database, quyền giải mã và rotation; không chỉ thêm một cột chứa chuỗi mã hóa rồi coi là hoàn tất.

## 5. Luồng Lưu → Kiểm tra → Áp dụng

1. Admin chọn rõ môi trường và dịch vụ, nhập cấu hình hoặc khóa mới.
2. **Lưu nháp:** tạo một phiên bản chờ; phiên bản đang phục vụ không bị thay thế.
3. **Kiểm tra:** BE kiểm tra đúng phiên bản nháp, quyền truy cập, endpoint và khả năng xác thực. Không dùng dữ liệu thật của trẻ để thử dịch vụ.
4. Hiển thị kết quả, thời điểm kiểm tra và ảnh hưởng dự kiến. Khi sửa nháp, kết quả kiểm tra cũ hết hiệu lực.
5. **Áp dụng:** chỉ phiên bản hợp lệ và đúng quyền mới được chuyển sang quy trình áp dụng. Chặn áp dụng khi phiên bản nền đã bị Admin khác thay đổi.
6. Các dịch vụ nhận phiên bản mới và báo kết quả. Chỉ hiển thị “Đã áp dụng” khi các thành phần bắt buộc đã xác nhận.
7. Nếu lỗi: giữ hoặc khôi phục cấu hình còn hợp lệ, hiển thị thành phần chưa đồng bộ và cho phép thử lại an toàn. Không báo thành công khi mới lưu được metadata.

### Trạng thái đề xuất

- Cấu hình: `DRAFT`, `ACTIVE`, `SUPERSEDED`.
- Kiểm tra: `NOT_TESTED`, `PASSED`, `FAILED`; gắn với đúng phiên bản nháp.
- Áp dụng: `PENDING`, `APPLYING`, `APPLIED`, `FAILED`, `ROLLED_BACK`; lưu kết quả từng dịch vụ/replica.
- Phân biệt cấu hình đang hoạt động với bản nháp hoặc lần áp dụng thất bại để không mất dấu cấu hình thực tế.

## 6. Áp dụng cấu hình giữa các dịch vụ

- NestJS là cổng REST Admin; giao tiếp nghiệp vụ với AI tiếp tục qua gRPC hiện có. Không để trình duyệt gọi trực tiếp FastAPI để ghi secrets.
- Xây lớp đọc cấu hình có phiên bản cho những thành phần thật sự tiêu thụ cấu hình; kiểm kê Core, Worker, FastAPI và các replica trước khi tích hợp.
- Nếu dùng sự kiện Redis hoặc tác vụ nền, payload chỉ mang tham chiếu/phiên bản, không mang khóa bí mật. Phải có trạng thái, retry, idempotency, kiểm tra quyền và thông báo kết quả trên Admin.
- Khi tiến trình khởi động lại hoặc bỏ lỡ sự kiện, đối soát phiên bản đang hoạt động. Chống sự kiện cũ ghi đè phiên bản mới.
- Không cần khởi động lại toàn bộ hệ thống cho mọi thay đổi. Phân loại rõ cấu hình hỗ trợ nạp lại lúc chạy và cấu hình cần restart/deploy; UI hiển thị đúng loại.
- Xác định thứ tự ưu tiên giữa cấu hình được quản lý và biến môi trường. Biến môi trường phục vụ bootstrap/fallback theo quy tắc rõ ràng, không âm thầm ghi đè phiên bản đã áp dụng.
- Kho secrets và database không có một transaction chung: cần cơ chế đối soát các lần lưu/áp dụng dở dang và thu gom phiên bản nháp không còn dùng.

## 7. Quy tắc riêng cho AI

- Bản đầu chỉ quản lý Gemini/local theo engine hiện có. Provider local không bị bắt nhập API key khi không cần.
- Kiểm tra model phù hợp từng chức năng đang dùng; không giả định một model duy nhất phục vụ mọi tác vụ.
- Chỉ tạo lại client cần thiết sau khi cấu hình mới hợp lệ; request đang chạy giữ snapshot của phiên bản đã nhận.
- Khi đổi khóa/model thất bại, giữ đường xử lý hiện hành; không làm mất khả năng phụ huynh duyệt nhiệm vụ thủ công.
- Endpoint cho phép phải được kiểm soát để nút kiểm tra kết nối không trở thành công cụ gọi tùy ý tới mạng nội bộ.
- Hiển thị giới hạn sử dụng hoặc chi phí chỉ khi có nguồn đo đáng tin cậy; không suy diễn quota hoặc số tiền từ việc key xác thực thành công.

## 8. Quy tắc riêng cho LiveKit

- Chốt đang dùng LiveKit Cloud hay self-host trước khi thiết kế thao tác đổi khóa.
- **Self-host:** key/secret BE sử dụng phải được server LiveKit chấp nhận. Lưu khóa ở Admin không tự thay đổi cấu hình server LiveKit. Bản đầu cần thể hiện bước hạ tầng bắt buộc nếu chưa có cơ chế tự động được ủy quyền.
- **Cloud:** chỉ tích hợp thao tác tạo/thu hồi khóa khi quyền và API quản trị tương ứng đã được kiểm chứng. Không coi việc quản lý khóa trong ứng dụng là đã thay đổi khóa ở nhà cung cấp.
- Đổi cặp key/secret và cấu hình xác thực webhook theo quy trình đồng bộ; không cập nhật từng trường rồi để hệ thống dùng cặp lệch nhau.
- Quy trình rotation phải xét token đã cấp, cuộc gọi đang diễn ra và webhook đến chậm. Thời gian chồng lấn khóa cần dựa trên TTL và hành vi nhà cung cấp thực tế.
- Chỉ thu hồi khóa cũ sau khi các thành phần cần thiết đã chuyển đổi an toàn. Khôi phục chỉ khả thi nếu khóa cũ vẫn còn hợp lệ tại nhà cung cấp/server.
- Web/Mobile chỉ nhận token có phạm vi quyền phù hợp; không nhận `LIVEKIT_API_SECRET`.

## 9. Giao diện dự kiến

1. **Đăng nhập Admin:** trạng thái đang đăng nhập, lỗi rõ ràng, MFA theo chính sách đã chốt.
2. **Dịch vụ tích hợp:** danh sách AI/LiveKit, môi trường, trạng thái và lần cập nhật gần nhất.
3. **Chi tiết dịch vụ:** cấu hình công khai, trạng thái đã có khóa, nhập thay khóa mới, lưu nháp và kiểm tra.
4. **Áp dụng thay đổi:** kết quả kiểm tra, môi trường đích, xác nhận thao tác và tiến độ từng dịch vụ.
5. **Lịch sử thay đổi:** bộ lọc theo dịch vụ/môi trường/người thao tác, xem kết quả và lựa chọn khôi phục hợp lệ.

Mọi màn cần trạng thái tải, chưa cấu hình, thiếu quyền, mất kết nối, lỗi nhà cung cấp, thay đổi đồng thời và thử lại. Không đưa chi tiết lỗi có chứa secret lên giao diện.

## 10. Hợp đồng API và dữ liệu

- Đề xuất namespace `/api/v1/admin/integrations`; đây là thiết kế dự kiến, chưa phải endpoint hiện có.
- Nhóm thao tác: đọc metadata, tạo/cập nhật nháp, kiểm tra nháp, áp dụng, xem tiến độ, đọc nhật ký và yêu cầu khôi phục.
- Request có phiên bản để chống ghi đè đồng thời; thao tác áp dụng cần khóa/idempotency tương ứng ở BE.
- Schema cụ thể sẽ chốt sau khi kiểm kê danh tính Admin và hạ tầng secrets. Nếu thay Prisma, thêm migration timestamp mới, không sửa migration đã áp dụng.
- Khi thực hiện API công khai cho Web: cập nhật validation, service, controller, Swagger và test cùng nhau; dùng client sinh từ hợp đồng khi dự án đã chọn quy trình sinh client. Không sửa tay client Orval sinh tự động ở Mobile.
- Nhật ký chỉ ghi người thao tác, mục tiêu, phiên bản, thời gian và kết quả đã lọc; không chứa secret hoặc bản so sánh giá trị bí mật.

## 11. Thứ tự triển khai

- [ ] Chốt phạm vi, mô hình Admin, loại triển khai LiveKit, kho secrets và chính sách MFA.
- [ ] Kiểm kê toàn bộ nơi đọc cấu hình, luồng cấp token, webhook và client AI.
- [ ] Chốt giá trị hợp lệ của `ENV`; xây module cấu hình server cho `API_URL_DEV`/`API_URL_PRO`, kiểm tra URL và lớp trung gian API Admin. Đồng bộ hướng dẫn `.env`, Preview và Production trước khi tích hợp UI.
- [ ] Thiết kế dữ liệu, quyền truy cập, hợp đồng API và quy tắc môi trường.
- [ ] Xây adapter kho secrets, nhật ký và quy trình lưu nháp/đối soát.
- [ ] Xây kiểm tra kết nối, áp dụng cấu hình có phiên bản và cơ chế khôi phục.
- [ ] Tích hợp AI trước, sau đó LiveKit với quy trình rotation riêng.
- [ ] Xây giao diện Admin song ngữ và trạng thái đồng bộ.
- [ ] Kiểm thử quyền, lỗi, concurrency, restart, bảo mật log và hồi quy.
- [ ] Chạy thử Staging, viết hướng dẫn vận hành và kế hoạch triển khai Production.

## 12. Tiêu chí nghiệm thu

- Tài khoản bé/phụ huynh/chủ gia đình không truy cập được API Admin bằng token thông thường.
- `ENV` chọn đúng URL đã cấu hình; thiếu/sai `ENV`, thiếu URL hoặc URL không hợp lệ phải báo lỗi cấu hình cho chức năng cần API, không âm thầm gọi môi trường khác.
- Preview không tự gọi Production khi Backend dev lỗi. Tham số từ trình duyệt không thay được Backend đích; cấu hình server và secret không xuất hiện trong payload hoặc bundle phía client.
- Không có API đọc trả khóa đầy đủ; secret không xuất hiện trong bundle, storage trình duyệt, log hoặc audit.
- Nhập khóa sai không làm ngừng dịch vụ đang dùng khóa hợp lệ.
- Kiểm tra một bản nháp không cho phép áp dụng bản nháp khác chưa kiểm tra.
- Áp dụng đồng thời, retry và restart không tạo trạng thái kích hoạt trùng hoặc ghi đè phiên bản mới bằng phiên bản cũ.
- Một replica chưa nhận cấu hình được hiển thị rõ; hệ thống không báo đã đồng bộ hoàn toàn.
- LiveKit token/webhook hoạt động theo phiên bản hợp lệ; đánh giá ảnh hưởng tới cuộc gọi đang chạy trên Staging.
- Khôi phục chỉ dùng phiên bản còn hợp lệ, có nhật ký và được kiểm tra lại khi cần.
- Build/lint Web, build Core/Worker và test liên quan đạt. Chỉ báo kiểm thử tích hợp thật khi các dependency tương ứng có mặt và bài test đã chạy.

## 13. Các quyết định còn chờ duyệt

1. Dùng AWS Secrets Manager hay kho secrets khác phù hợp hạ tầng?
2. LiveKit đang vận hành Cloud hay self-host; ai có quyền thay cấu hình/khóa phía nhà cung cấp?
3. Ai được cấp Admin/Super Admin; dùng tài khoản nội bộ hay dịch vụ danh tính; MFA Production theo cơ chế nào?
4. Bản đầu cho phép đổi khóa Production từ UI hay chỉ thao tác trên Staging trước?
5. Chính sách giữ phiên bản cũ, thời hạn nhật ký và thời điểm thu hồi khóa sau rotation?
6. Chốt quy ước giá trị `ENV` và Backend dev/Staging có thể truy cập từ Vercel Preview; địa chỉ thực tế chỉ điền trong cấu hình môi trường, không ghi vào kế hoạch.

Các câu hỏi trên được ghi lại để chốt trước khi triển khai; chưa tạo tài khoản, migration, secrets, API Admin hoặc thay đổi khóa nào theo kế hoạch này.

## 14. Nguồn tham khảo

- [OWASP — Secrets Management](https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html): quyền tối thiểu, quản lý vòng đời, rotation và nhật ký.
- [OWASP — Cloud Secrets Management](https://cheatsheetseries.owasp.org/cheatsheets/Cloud_Secrets_Management_Cheat_Sheet.html): các kho bí mật được quản lý và tích hợp quyền workload.
- [LiveKit Server SDK](https://docs.livekit.io/reference/server-sdk-js/): sử dụng key/secret tại server và cấp token cho client.
- [LiveKit self-hosted deployment](https://docs.livekit.io/transport/self-hosting/deployment/): cấu hình server và danh sách key/secret được chấp nhận.
- [LiveKit webhooks](https://docs.livekit.io/intro/basics/rooms-participants-tracks/webhooks-events/): cấu hình và xác thực chữ ký webhook.
