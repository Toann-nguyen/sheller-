import { ProductPriceQuoteModel } from "core-model";
import { useApproveProductQuoteContext } from "core-modules";
import { observer } from "mobx-react";
import moment from "moment";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { IconBase } from "web-components";
interface IProps {
    item: ProductPriceQuoteModel
}

export const ItemMultiRefuse = observer(({ item }: IProps) => {
    const { dataSelect, setDataSelect, onRefresh } = useApproveProductQuoteContext()
    const [t, i18n, ready] = useTranslation("product_price_quote")

    return <div className="w-full flex flex-row justify-between px-4 py-2.5 border-b">
        <div className="w-full flex flex-col space-y-1">
            <span className="font-medium text-lmd ">{item.name}</span>
            <div className="flex flex-row space-x-1 items-center text-lxs">
                <IconBase icon="detail-3" size={16} />
                <span>{t("quotation_date")}: {moment(item.start_date).format("DD/MM/YYYY")}</span>
            </div>
            <div className="flex flex-row space-x-1 items-center text-lxs">
                <IconBase icon="profile-outline" size={12} />
                <span>{item.object_name} - {item.object_phone}</span>
            </div>
        </div>
        <button
            onClick={() => setDataSelect(dataSelect.filter((i) => i.id !== item.id))}
            className="flex flex-row space-x-4 items-center justify-center cu">
            <IconBase icon="delete-outline" size={"14px"} color={Colors.gray[300]} />
        </button>
    </div>
})