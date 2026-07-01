import { SHIPPING_INTERGRATE, ShippingPartnerModel } from "core-model";
import { ShippingPartnerContextType } from "core-modules";
import { observer } from "mobx-react";
import { useContext } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { CheckBoxRadius, IconBase, ImageView } from "web-components";

interface IProps {
    item: ShippingPartnerModel
    context: any
}

export const ItemSelectShippingPartner = observer(({ item, context }: IProps) => {
    const { dataSelect, setDataSelect } = useContext(context) as ShippingPartnerContextType
    const [t, i18n, ready] = useTranslation('shipping', { keyPrefix: 'shipping_process_and_quoting' });

    const onModifyFee = (fee) => {
        if (!isNaN(fee)) {
            return fee
        } else {
            return "0"
        }
    }

    return (
        <div className="h-[94px] flex-none flex flex-col px-4 py-1 space-y-4 border-b border-gray-100">
            <div className="flex flex-row justify-between">
                <div className="w-[144px] h-[42px] flex flex-row justify-center relative items-center">
                    {item?.image_ids && item?.image_ids.length > 0 ?
                        <ImageView id={item.image_ids[0]} className="w-[144px] h-[42px]" />
                        :
                        <img className="w-[144px] h-[42px] object-cover"
                            src="/images/logo.png"
                        />
                    }
                    {item.is_integrated == SHIPPING_INTERGRATE.ALREADY_INTERGRATED && <IconBase
                        className="absolute top-0 right-0"
                        icon="integration-outline"
                        size={15}
                        color={Colors.green[400]}
                    />}
                </div>
                <CheckBoxRadius
                    checked={dataSelect.includes(item)}
                    primary
                    onChange={() => setDataSelect([item])}
                />
            </div>
            <div className="flex flex-row justify-between">
                <div className="flex-1 flex-row space-x-1 items-center">
                    <IconBase
                        icon="shippingcost-outline"
                        size={20}
                    />
                    <span>{t("tranport")}:</span>
                    <input
                        className="outline-none border-b border-gray-100 w-[100px]"
                        value={item.shipping_fee}
                        onChange={(e) => item.shipping_fee = onModifyFee(e.target.value)}
                    />
                </div>
                <div className="flex-[0.5]">
                    <input
                        placeholder={t("transport_code") || ""}
                        className="outline-none border-b border-gray-100 w-full"
                        value={item.transport_code}
                        onChange={(e) => item.transport_code = e.target.value}
                    />
                </div>
            </div>
        </div>
    )
})