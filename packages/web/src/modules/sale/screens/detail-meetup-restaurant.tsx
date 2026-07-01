import { mdiCar, mdiInvoiceText } from "@mdi/js";
import { Icon } from "@mdi/react";
import { Rate } from "antd";
import { CURRENCY_MONEY } from "core-assets";
import { currencyFormat } from "core-common";
import { DetailMeetupRestaurantProvider, useDetailMeetupRestaurantContext } from "core-modules";
import { observer } from "mobx-react";
import moment from "moment";
import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { useParams } from "react-router-dom";
import { Colors } from "web-assets";
import { hideLoading, showLoading } from "web-common";
import { IconBase, SlideViewImage } from "web-components";
import { ListAddressRestaurantOther } from "../containers/detail-meetup-restaurant/list-address-restaurant";
import { ReviewRestaurant } from "../containers/detail-meetup-restaurant/review";

const DetaillMeetupRestaurantScreen = () => {
    const { id } = useParams();
    return <DetailMeetupRestaurantProvider id={Number(id)}>
        <DetailData />
    </DetailMeetupRestaurantProvider>
};

const DetailData = observer(() => {
    const [t, i18n, ready] = useTranslation('meetup-restaurant');
    const { data } = useDetailMeetupRestaurantContext();
    const dataImages = data.images?.filter(x => x !== null)

    useEffect(() => {
        showLoading()
        if (data.id) hideLoading();
    }, [data.id]);


    return <div className=" w-full flex flex-col h-full overflow-y-auto">
        <span className="p-4 font-medium text-llg border-b">{data.name}</span>
        <div className=" w-full flex flex-row p-3 gap-x-3 ">
            <div className=" w-1/2 flex flex-col ">
                {dataImages && dataImages.length > 0 &&
                    <SlideViewImage images={dataImages as number[]}
                        classNameItem="border hover:border-blue-600 bg-gray-100  h-[63px] object-cover"
                        classNamePreview="bg-gray-100  h-[353px] object-cover mb-3 " />
                }
                <div className=" py-5 flex items-center">
                    <IconBase icon="warning" color={Colors.orange[400]} size={16} />
                    <span className=" pl-1 text-orange-400">{t("report_volation")}</span>
                </div>
            </div>
            <div className=" w-1/2 flex flex-col pl-6">
                <span className=" font-medium text-xl ">{data.name}</span>
                <Rate disabled defaultValue={3} className=" py-2 text-yellow-400 text-lxs" />
                <div className=" flex flex-row space-x-2 items-center">
                    <span className=" pt-1.5">{t("restaurant_food")}
                        {/* {item.style.map(t => <>{t}</>)} */}
                        <span className=" space-x-1 pl-1">
                            {data.styles.find(x => x == 1) && <span>{t("style_us")},</span>}
                            {data.styles.find(x => x == 2) && <span>{t("style_vn")},</span>}
                            {data.styles.find(x => x == 3) && <span>{t("style_asia")},</span>}
                            {data.styles.find(x => x == 4) && <span>{t("style_other")}</span>}
                        </span>
                    </span>
                    <span className=" w-[2px] h-[2px] rounded-full bg-black" />
                    <Icon path={mdiCar} size={"16px"} color={Colors.gray[700]} />
                    <Icon path={mdiInvoiceText} size={"16px"} color={Colors.gray[700]} />
                    <span className=" w-[2px] h-[2px] rounded-full bg-black" />
                    <div className=" flex flex-row items-end gap-x-1">
                        <IconBase icon={"clock-outline"} size={16} className={""} />
                        {moment(data.open_time).format("HH:mm")} - {moment(data.end_time).format("HH:mm")}
                    </div>
                </div>
                <span>{data.address?.address}</span>
                <span className="">{data.address?.province?.name}, {data.address?.district?.name}, {data.address?.ward?.name}</span>
                <div className=" pt-2 flex flex-row space-x-7">
                    <div className=" flex flex-row items-center gap-x-1">
                        <IconBase icon="call-outline" size={16} />
                        <span className=" underline underline-offset-2">  {data.phone}</span>
                    </div>
                    <div className=" flex flex-row items-center gap-x-1">
                        <IconBase icon="website-outline" size={16} />
                        <span className=" underline underline-offset-2">  {data.website}</span>
                    </div>
                </div>
                <span className=" py-2 text-red-300 font-medium" >{currencyFormat(+String(data.price!).replace(".00", ""))} {CURRENCY_MONEY.VND}/{t("person")}</span>
                <div className=" flex flex-row gap-x-1 ">
                    <span>{t("suitable")}:</span>
                    <span >
                        {data.conformity.find(x => x == 1) && t("conformity_for_receive_guests")}
                        {data.conformity.find(x => x == 2) && t("conformity_for_having_lunch")}
                        {data.conformity.find(x => x == 3) && t("conformity_for_having_dinner")}
                        {data.conformity.find(x => x == 4) && t("conformity_for_regular_guests")}
                        {data.conformity.find(x => x == 5) && t("conformity_for_vip_guests")}
                    </span>
                </div>
                <ReviewRestaurant />

            </div>
        </div>
        <div className=" px-3 flex flex-col gap-y-2">
            <span className=" text-llg font-medium">{t("description")}</span>
            <span>
                Phố Ngũ Xã ở quận Ba Đình là nơi tập trung nhiều quán phở cuốn có hương vị chuẩn nhất. Phở cuốn Hương Mai là một trong những quán được thực khách đánh là ngon nhất.
                Phở ở đây được cuốn cùng với thịt bò xào cùng với rau sống. Nước chấm vừa phải không quá đậm cũng không quá nhạt. Thực đơn ở đây cũng rất đa dạng các món như phở chiên phồng, phở xào, phở chiên trứng,..
                Các suất ăn đều rất đầy đặn đảm bảo cho bạn có một bữa ăn no bụng. Ngoài ra, không gian quán cũng có khá rộng rãi với 2 tầng có thể phục vụ lúc đông khách nhất.
            </span>
        </div>
        <ListAddressRestaurantOther />

    </div>
})
export default DetaillMeetupRestaurantScreen;