import { MutipleSelectPurchaseOrderType } from "core-modules";
import { IOrder } from "core-server";
import { observer } from "mobx-react";
import moment from "moment";
import { useContext } from "react";
import { useTranslation } from "react-i18next";
import { CheckBox, IconBase } from "web-components";
interface IProps {
    item: IOrder
    context: any
}
export const ItemSelectOrder = observer(({ item, context }: IProps) => {
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });
    const { dataSelect, setDataSelect } = useContext(context) as MutipleSelectPurchaseOrderType;
    const handleChange = (item) => {
        if (dataSelect.find((x) => x === item)) {
            setDataSelect(dataSelect.filter((x) => x !== item));
        } else setDataSelect([...dataSelect, item]);
    }

    return (
        <div className="flex px-6 py-2 justify-between border-b w-full">
            <div>
                <span className="text-lmd font-medium">#{item.code}</span>
                <div className="space-x-1 flex">
                    <div><IconBase icon="clock-outline" size={12} /></div>
                    <span>{t("order_create_at")} : {moment(item.created_at).format('DD/MM/YYYY')}</span>
                </div>
            </div>
            <div className="flex items-center">
                <CheckBox onChange={() => handleChange(item)}
                    checked={!!dataSelect.find((x) => x === item)!}
                />
            </div>
        </div>
    )
})