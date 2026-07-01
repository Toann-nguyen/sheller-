import { Default } from "app-component";
import { observer } from "mobx-react";
import * as React from 'react';
import { ScrollView, View } from "react-native";
import HTML from 'react-native-render-html';
import styles from "./styles/settings";

let data = `<div class="tab-pane fade active show" id="privacy_policy" role="tabpanel" aria-labelledby="privacy_policy-tab">
<p dir="ltr" xss="removed"><span xss="removed"><strong>Ứng dụng hỗ trợ doanh nghiệp đa nền tảng ORES </strong></span></p>

<p dir="ltr"><strong><em>ORES </em> </strong> tôn trọng quyền riêng tư của người dùng. Duy trì niềm tin của bạn đối với sản phẩm <strong><em>ORES </em></strong> là ưu tiên hàng đầu của chúng tôi. Với Chính sách bảo mật thông tin này, chúng tôi công khai các hoạt động thu thập, xử lý và bảo mật thông tin trên sản phẩm <strong><em>ORES </em></strong> từ những thông tin mà <strong><em>ORES </em></strong> thu thập tới mục đích của việc thu thập các thông tin này. Chính sách bảo mật này sẽ cung cấp cho bạn các thông tin như sau:</p>

<p dir="ltr">&nbsp; &nbsp; &nbsp; &nbsp;-&nbsp; &nbsp; Nguyên tắc Bảo mật Thông tin của <strong><em>ORES </em>.</strong></p>

<p dir="ltr"><strong><em>&nbsp; &nbsp; &nbsp; &nbsp;-&nbsp; &nbsp; ORES </em></strong> thu thập những thông tin gì và mục đích thu thập.</p>

<p dir="ltr"><strong><em>&nbsp; &nbsp; &nbsp; &nbsp;-&nbsp; &nbsp; ORES </em></strong> sử dụng và chia sẻ những thông tin thu thập được như thế nào.</p>

<p dir="ltr">&nbsp; &nbsp; &nbsp; &nbsp;-&nbsp; &nbsp; Phương thức khách hàng cập nhật thông tin tài khoản trên sản phẩm <strong><em>ORES </em></strong>.</p>

<p dir="ltr">&nbsp; &nbsp; &nbsp; &nbsp;-&nbsp; &nbsp; Phương thức liên hệ để giải đáp thắc mắc, phản hồi thông tin và giải quyết khiếu nại liên quan đến Chính sách bảo mật thông tin.</p>

<p dir="ltr">Khi bạn đăng ký sử dụng sản phẩm <strong><em>ORES </em> </strong>có nghĩa là bạn đã đồng ý với Chính sách bảo mật được cung cấp công khai và chính thức trên các sản phẩm của <strong><em>ORES </em></strong>.</p>

<p dir="ltr"><strong>1. Nguyên tắc Bảo mật Thông tin</strong></p>

<p dir="ltr">&nbsp;Thông tin của người dùng được <strong><em>ORES </em></strong> bảo mật trên cơ sở các nguyên tắc sau:</p>

<p dir="ltr" xss="removed">- Chúng tôi sẽ không cung cấp hay tiết lộ các Thông tin của bạn cho bên thứ ba vì các mục tiêu thương mại mà không có sự cho phép của bạn;</p>

<p dir="ltr" xss="removed">- Chúng tôi sẽ không chia sẻ thông tin liên hệ của bạn với bất cứ người dùng nào nếu chưa được sự đồng ý của bạn;</p>

<p dir="ltr" xss="removed">- Bất kỳ thông tin nhạy cảm nào (địa chỉ, số tài khoản, lịch sử giao dịch tài chính,..) (nếu có) sẽ được bảo mật với công nghệ mã hóa và chỉ có thể tiếp cận khi có mật khẩu.</p>

<p dir="ltr"><strong>2. Thu thập Thông tin cá nhân</strong></p>

<p dir="ltr">Chúng tôi thu thập các thông tin cơ bản như: họ tên, ngày tháng năm sinh, địa chỉ thư điện tử, thông tin&nbsp; tạo ra trong quá trình sử dụng sản phẩm,.. Nhằm mục đích cung cấp các sản phẩm, dịch vụ tốt và phù hợp với nhu cầu sử dụng của người dùng.</p>

<p dir="ltr"><strong><em>ORES </em> </strong>sử dụng một số cách thức để thu thập thông tin:</p>

<p dir="ltr"><em>THÔNG TIN BẠN CUNG CẤP:</em></p>

<p dir="ltr" xss="removed">- Trong quá trình tạo tài khoản;</p>

<p dir="ltr" xss="removed">- Sử dụng một số tính năng khác của sản phẩm;</p>

<p dir="ltr" xss="removed">- Yêu cầu dịch vụ và hỗ trợ từ <em>ORES ;</em></p>

<p dir="ltr" xss="removed">- Thực hiện thanh toán đối với sản phẩm của chúng tôi;</p>

<p dir="ltr" xss="removed">- Khảo sát người dùng để nâng cao chất lượng sản phẩm; các chương trình khảo sát và thông tin người dùng mong muốn thu thập được qua các chương trình này là không bắt buộc.</p>

<p dir="ltr"><em>THÔNG TIN THU THẬP TỪ QUÁ TRÌNH SỬ DỤNG SẢN PHẨM CỦA BẠN:</em></p>

<p dir="ltr" xss="removed">- Thông tin nhật ký;</p>

<p dir="ltr" xss="removed">- Thông tin vị trí;</p>

<p dir="ltr" xss="removed">- Số ứng dụng duy nhất (Unique Application Number);</p>

<p dir="ltr" xss="removed">- Cơ sở lưu trữ dữ liệu địa phương;</p>

<p dir="ltr" xss="removed">- Cookies và Log File.</p>

<p dir="ltr"><strong>3. Sử dụng thông tin</strong></p>

<p dir="ltr"><strong><em>ORES </em></strong> sẽ sử dụng Thông tin thu thập được vào các mục đích dưới đây:</p>

<p dir="ltr" xss="removed">- Tạo lập tài khoản</p>

<p dir="ltr" xss="removed">- Gửi thông báo về những thay đổi có thể ảnh hưởng tới hiệu năng hoạt động của tài khoản bạn đang sử dụng và các hoạt động chính thức của tài khoản.</p>

<p dir="ltr" xss="removed">- Cập nhật các thông tin Quảng cáo về sản phẩm, dịch vụ hay chương trình khuyến mãi, tri ân khách hàng,..của <em>ORES </em>; đề nghị cập nhật phần mềm, nâng cấp phiên bản, các đề nghị đặc biệt và các thông tin khác với điều kiện bạn có thể chỉnh sửa quyền nhận thông tin Quảng cáo và Thông báo bất cứ khi nào.</p>

<p dir="ltr" xss="removed">- Xử lý các đơn đặt hàng của bạn và phân phối sản phẩm mà bạn đã yêu cầu.</p>

<p dir="ltr" xss="removed">- Đưa ra các báo cáo dựa trên thông tin thu thập được trong quá trình bạn sử dụng sản phẩm <em>ORES </em>.</p>

<p dir="ltr" xss="removed">- Triển khai các chương trình khảo sát để cung cấp các sản phẩm và dịch vụ tốt hơn tới người dùng của chúng tôi. Việc bạn hoàn thành bất kỳ câu hỏi nào đều hoàn toàn dựa trên tinh thần tự nguyện.</p>

<p dir="ltr"><strong>4. Chia sẻ thông tin</strong></p>

<p dir="ltr"><em>4.1. Chia sẻ Thông tin với Bên thứ ba</em></p>

<p dir="ltr"><strong><em>ORES </em></strong> cam kết không cung cấp hay chia sẻ bất cứ Thông tin thu thập được nào cho bên thứ ba vì mục tiêu lợi nhuận nếu không có sự đồng ý của người dùng. Trong quá trình cung cấp dịch vụ và xử lý các đơn hàng, <em><strong>ORES </strong> </em>được phép chia sẻ các Thông tin cá nhân của người dùng cho bên thứ ba một cách hạn chế để thực hiện các giao dịch, hỗ trợ xử lý đơn hàng và vận hành hệ thống; trong trường hợp này, Thông tin mà <strong><em>ORES </em></strong> cung cấp cho bên thứ ba là những Thông tin tối thiểu đủ để thực hiện giao dịch và không được sử dụng ngoài phạm vi mục đích ban đầu. Ví dụ: Cung cấp thông tin thẻ của người dùng cho đối tác để thực hiện giao dịch thanh toán.</p>

<p dir="ltr">Trong trường hợp có yêu cầu cung cấp thông tin người dùng để phục vụ hoạt động điều tra, giải quyết tranh chấp từ cơ quan nhà nước có thẩm quyền, <strong><em>ORES </em></strong> sẽ phối hợp thực hiện; <strong><em>ORES </em></strong> có quyền xem xét để chia sẻ một phần hoặc toàn bộ thông tin người dùng (tùy vào mức độ liên quan của Thông tin đối với vấn đề cần giải quyết) trong trường hợp cần thiết để bảo vệ quyền và lợi ích chính đáng của <strong><em>ORES </em></strong> và đơn vị chủ quản nếu có vấn đề pháp lý phát sinh.</p>

<p dir="ltr"><em>4.2. Chia sẻ Thông tin cá nhân để sử dụng dịch vụ kết hợp</em></p>

<p dir="ltr">Để mở rộng phạm vi sử dụng sản phẩm, khả năng tương tác và nâng cao tiện ích cho người dùng, <em>ORES </em> có thể hỗ trợ người dùng sử dụng dịch vụ kết hợp giữa sản phẩm, dịch vụ <em>ORES </em> với các dịch vụ khác. Việc sử dụng dịch vụ kết hợp dựa trên nhu cầu, mong muốn và lựa chọn của người dùng. Khi người dùng đồng ý sử dụng dịch vụ kết hợp, <em>ORES </em> có quyền cung cấp Thông tin tùy chọn cho bên cung cấp dịch vụ được lựa chọn. <em>ORES </em> không chịu trách nhiệm pháp lý phát sinh đối với những Thông tin khách hàng cập nhật trên hệ thống của bên cung cấp dịch vụ kết hợp.</p>

<p dir="ltr"><em>4.3. Chia sẻ Thông tin cá nhân giữa khách hàng với khách hàng</em></p>

<p dir="ltr">Ngoại trừ tên đăng nhập và địa chỉ thư điện tử luôn được hiển thị, các Thông tin khác trên trang cá nhân sẽ được hiển thị theo tùy chỉnh của người dùng.</p>

<p dir="ltr"><strong>5. Truy cập, cập nhật và tùy chỉnh Thông tin cá nhân</strong></p>

<p dir="ltr"><em>5.1. Quản trị Thông tin trên hệ thống ORES </em></p>

<p dir="ltr">Bạn có thể xem lại Thông tin bạn đã cung cấp với chúng tôi và thay đổi bất cứ thông tin nào hoặc các cài đặt trong tài khoản <strong><em>ORES </em></strong> bất cứ lúc nào bằng việc đăng&nbsp; nhập vào tài khoản <strong><em>ORES </em> </strong>của bạn và chỉnh sửa thông tin trên trang Hồ sơ.</p>

<p dir="ltr">Bạn cũng có thể xóa bỏ các Thông tin đã&nbsp; cung cấp với chúng tôi, tuy nhiên, chúng tôi sẽ xem xét và cân nhắc lưu giữ những Thông tin tối thiểu để duy trì tài khoản những Thông tin cần thiết để đảm bảo cho các thủ tục pháp lý, các yêu cầu pháp lý hoặc để xử lý yêu cầu từ tài khoản của bạn trong tương lai.</p>

<p dir="ltr"><em>5.2. Quản trị Thông tin cá nhân được cập nhật từ hệ thống của dịch vụ kết hợp</em></p>

<p dir="ltr">Nếu bạn kết hợp sử dụng dịch vụ <strong><em>ORES </em> </strong>với các dịch vụ/ứng dụng khác, khi muốn thay đổi, xóa bỏ Thông tin cá nhân đã được thiết lập và cập nhật từ tài khoản của bạn tại <strong><em>ORES </em></strong>, bạn cần truy cập vào tài khoản của mình trên dịch vụ đó. Chúng tôi không có khả năng để thay đổi hay xóa bỏ Thông tin cá nhân trên trang dịch vụ kết hợp mà bạn sử dụng.</p>

<p dir="ltr"><strong>6. Hủy đăng ký</strong></p>

<p dir="ltr"><strong><em>ORES </em> </strong>sẽ giao tiếp với bạn thông qua thư điện tử. Quá trình này bao gồm các thư chào mừng, giới thiệu về các đặc điểm đa dạng của sản phẩm, thư khuyến mãi và thư liên quan đến hoạt động chính thức tài khoản của bạn chẳng hạn như thư thông báo khi bạn đăng nhập sai mật khẩu tài khoản <strong><em>ORES </em></strong> quá số lần quy định, <em>ORES </em> sẽ gửi thư về địa chỉ Email của bạn để xác nhận Thông tin. Nếu bạn không có nhu cầu nhận thư quảng cáo và khuyến mãi từ <strong><em>ORES </em></strong>, hãy thay đổi chế độ nhận tin trên trang quản lý tài khoản của bạn.</p>

<p dir="ltr"><strong>7. Thay đổi chính sách</strong></p>

<p dir="ltr"><em>ORES </em> có thể điều chỉnh những quy định trong chính sách bảo mật thông tin này theo thời gian và vào bất cứ lúc nào khi cần thiết. Chúng tôi sẽ cập nhật thời điểm Chính sách thay đổi trên trang web chính thức. Việc bạn tiếp tục sử dụng sản phẩm, dịch vụ của <em>ORES </em> sau bất kỳ thay đổi nào cũng đồng nghĩa bạn đồng ý với những thay đổi đó.</p>

<p dir="ltr"><strong>8 Câu hỏi và bình luận</strong></p>

<p>Nếu bạn có câu hỏi hay bình luận về Chính sách bảo mật của chúng tôi, hãy gửi mail đến info@ows.vn&nbsp;</p>
</div>`

interface IProps {
    navigation: any
}
export const PrivacyScreen = observer(({ navigation }: IProps) => {

    return (
        <View style={styles.container}>
            <Default title="Quyền riêng tư" leftButton />
            <ScrollView>
                <HTML source={{ html: data }} />
            </ScrollView>
        </View>
    );
})
