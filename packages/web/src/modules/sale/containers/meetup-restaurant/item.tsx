
import { mdiCar, mdiInvoiceText } from "@mdi/js";
import Icon from "@mdi/react";
import { CURRENCY_MONEY } from "core-assets";
import { currencyFormat } from "core-common";
import { AddressType } from "core-model";
import { MeetupRestaurantContextType } from "core-modules";
import { observer } from "mobx-react";
import { useContext } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { Colors } from "web-assets";
import { ButtonBase, ImageView } from "web-components";

interface IProps {
    item: AddressType;
    context: any
}

export const ItemMeetupRestaurant = observer(({ item, context }: IProps) => {
    const [t, i18n, ready] = useTranslation('meetup-restaurant');
    const { itemUpdate, setItemUpdate, setCreate } = useContext(context) as MeetupRestaurantContextType;
    const navigate = useNavigate();

    const onUpdate = () => {
        setItemUpdate(item);
        setCreate(true)
    }

    return <div className=" group2 w-full flex flex-row  p-3  items-center hover:shadow-lg">
        <div className=" flex flex-row w-1/2 gap-x-3">

            <ImageView id={item.image_ids ? item.image_ids!.filter(x => x !== null)[0] : 0} className=" bg-gray-50 w-[146px] h-[82px] object-cover" />
            <div className=" flex flex-col">
                <button className=" self-start text-llg font-medium flex  flex-row space-x-3"
                    onClick={() => navigate(`${item.id}`)}
                >
                    <span>{item.address_name} </span>
                    <span className=" flex-row flex space-x-2">
                        {item.utilities!.includes(1) && <Icon path={mdiCar} size={"16px"} color={Colors.gray[300]} />}
                        {item.utilities!.includes(2) && <Icon path={mdiInvoiceText} size={"16px"} color={Colors.gray[300]} />}</span>
                </button>
                <div className="  pt-1.5 flex flex-row space-x-3 items-center">
                    <span className=" space-x-1">
                        {item.style?.length! > 0 && <span> {t("restaurant_food")}</span>}
                        {/* {item.style.map(t => <>{t}</>)} */}
                        {item.style!.map((style, index) => (
                            <span key={style} className=" space-x-1">
                                {style === 1 && <span>{t("style_us")}</span>}
                                {style === 2 && <span>{t("style_vn")}</span>}
                                {style === 3 && <span>{t("style_asia")}</span>}
                                {style === 4 && <span>{t("style_other")}</span>}
                                {index !== item.style!.length - 1 && <>,</>}
                            </span>
                        ))}
                    </span>
                </div>
                <span className="">{item?.address}</span>
                <span className="">{item.province}, {item.district}, {item.ward}</span>
            </div>
        </div>
        <div className=" w-1/4 flex items-center justify-center">
            <span className=" text-llg text-red-300 font-medium">{currencyFormat(String(item.price!).replaceAll('.00', '') || 0)} {CURRENCY_MONEY.VND}/{t("person")}</span>
        </div>
        <div className=" invisible group2-hover:visible w-1/4 flex items-center justify-center">
            <ButtonBase
                onClick={onUpdate}
                label={t("update")!} size="xs" template="ActionBlueOutline" />
        </div>
    </div>
})