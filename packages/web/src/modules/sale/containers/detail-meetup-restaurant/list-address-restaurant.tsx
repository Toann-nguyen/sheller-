import { mdiCar, mdiInvoiceText } from "@mdi/js";
import Icon from "@mdi/react";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { ImageView } from "web-components";

export const ListAddressRestaurantOther = observer(() => {
    const [t, i18n, ready] = useTranslation('meetup-restaurant');
    const array = [1, 2, 3, 4, 5];

    return <div className=" flex flex-col w-full pt-5 pb-10 px-3">
        <span className=" text-llg font-medium ">{t("address_other")}</span>
        <div className=" pt-4 flex flex-wrap w-full  gap-4">
            {array.map((item, index) =>
                <div className=" flex flex-col w-[252px] space-y-1" key={index}>
                    <ImageView className=" bg-gray-200 w-[252px] h-[165px]  " />
                    <span className=" pt-4 text-llg  font-medium">Elisa</span>
                    <div className=" flex flex-row items-center gap-x-2.5">
                        <span>{"Nhà hàng món Âu"}</span>
                        <span className=" w-[2px] h-[2px] rounded-full bg-black" />
                        <Icon path={mdiInvoiceText} size={"16px"} color={Colors.gray[700]} />
                        <Icon path={mdiCar} size={"16px"} color={Colors.gray[700]} />
                    </div>
                    <span>  5 Nguyễn Tất Thành </span>
                    <span>38 Nguyễn Ư Dĩ, Thảo Điền, Quận 2, Thành phố Hồ Chí Minh</span>
                </div>)}
        </div>
    </div>
})