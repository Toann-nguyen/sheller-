import classNames from "classnames";
import { currencyFormat } from "core-common";
import { useCreateExportWarehousesContext } from "core-modules";
import { observer } from "mobx-react";
import moment from "moment";
import { useTranslation } from "react-i18next";
import { CheckBox } from "web-components";

interface Iprop {
    item: any;
    isChecked?: boolean;
    onToggle?: () => void;
    disabled?: boolean;
}

export const OrderOfCustomerItem = observer((props: Iprop) => {
    const { data } = useCreateExportWarehousesContext()
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });

    return (
        <div className={classNames(
            "w-full p-2 flex flex-row items-center justify-between"
        )}>
            <div className="flex flex-row space-x-2">
                <CheckBox
                    disabled={props.disabled}
                    checked={props.isChecked}
                    className="" primary
                    onChange={props.onToggle}
                />
                <div className="flex flex-col justify-center">
                    <span className="text-medium text-lmd">{props.item.code}</span>
                    <span className="text-lxs font-normal">{t("order_create_at")}:{moment(props.item.created_at).format('DD/MM/YYYY')}</span>
                </div>
            </div>
            <span className="text-lmd font-normal pr-2"> {currencyFormat(props.item.value_total)}</span>
            <span className="text-lxs font-normal">{props.item.status || "check"}</span>
        </div>
    )
})