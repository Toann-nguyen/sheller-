import classNames from "classnames"
import { currencyFormat } from "core-common"
import { ListOrderProvider, useCreateExportWarehousesContext } from "core-modules"
import { IOrder } from "core-server"
import { observer } from "mobx-react"
import moment from "moment"
import { useEffect, useMemo } from "react"
import { useTranslation } from "react-i18next"
import { BaseListProvider, CheckBox } from "web-components"

interface Iprop {
}


export const OrderOfPack = observer((props: Iprop) => {
    const { data } = useCreateExportWarehousesContext()
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });
    let provider = useMemo(() => {
        let p = new ListOrderProvider();
        p.setFilter({ include: "sales_order_items" })
        return p;
    }, [])

    useEffect(() => {
        provider.refreshData()
    }, [])

    const onToggleSelect = (item) => {
        data.products = [];
        if (data.orders_selected.find(x => x.id === item.id)) {
            data.orders_selected = data.orders_selected.filter(x => x.id !== item.id);
        } else {
            data.orders_selected = [...data.orders_selected, item];
        }
    }

    const renderItem = (item: IOrder, index: number) => {
        return <div key={index} className={classNames(
            "w-full p-2 flex flex-row items-start justify-between"
        )}>
            <div className="flex flex-row space-x-2">
                <CheckBox
                    checked={!!data.orders_selected.find(x => x.id === item.id)}
                    className="justify-start" primary
                    onChange={() => onToggleSelect(item)}
                />
                <div className="flex flex-col items-start justify-center">
                    <span className="text-medium text-lmd">{item.id}</span>
                    <span className="text-lxs font-normal">{t("order_create_at")}:{moment(item.created_at).format('DD/MM/YYYY')}</span>
                </div>
            </div>
            <span className="text-lmd font-normal pr-2"> {currencyFormat(item.value_total)}</span>
            <span className="text-lxs font-normal">{item.status || "check"}</span>
        </div>
    }

    return (
        <div className="h-[300px] overflow-y-auto" id="table-select-availabel-data">
            <BaseListProvider
                data_provider={provider}
                delegate={renderItem}
            />
        </div>
    )
})