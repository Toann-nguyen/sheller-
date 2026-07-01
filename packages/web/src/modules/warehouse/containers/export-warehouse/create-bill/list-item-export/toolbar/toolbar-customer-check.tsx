import { Dropdown } from "antd";
import { useCreateExportWarehousesContext } from "core-modules";
import { ExtenSaleOrderItem, IQuantityExportCompound } from "core-server";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";

export const ToolbarListCustomerCheck = observer(() => {
    const [t] = useTranslation("common");
    const { data } = useCreateExportWarehousesContext();

    const onToggleSelect = (newValue) => {
        data.orders_selected.map((item) => {
            item.sales_order_items?.map((x => {
                x.selected = newValue;
            }))
        })
    }

    let isSelect = false;
    let selectAll = false;
    let sales_order_items: ExtenSaleOrderItem[] = [];
    data.orders_selected.forEach((item) => {
        sales_order_items = sales_order_items.concat(item.sales_order_items || []);
    })
    if (sales_order_items.filter(x => x.selected).length > 0 && sales_order_items.filter(x => x.selected).length < sales_order_items.length) {
        isSelect = true;
    }
    if (sales_order_items.filter(x => x.selected).length == sales_order_items.length) {
        selectAll = true;
    }

    const onSelectOption1 = () => {
        data.orders_selected = data.orders_selected.map((item) => {
            item.sales_order_items?.forEach((x => {
                if (x?.selected) {
                    x.real_qty_export = x.quantity?.map((object) => {
                        let newOject = new IQuantityExportCompound()
                        newOject.quantity = object.qty_ordered;
                        newOject.price = object.real_price;
                        newOject.unit = { id: object.counting_unit_id, name: object.counting_unit_name }
                        return newOject
                    })
                    x.quality_export = t("quantity_quality_good")!
                }
            }))
            return item
        })
    }

    const onSelectOption2 = () => {
        data.orders_selected = data.orders_selected.map((item) => {
            item.sales_order_items?.forEach((x => {
                if (x?.selected) {
                    x.real_qty_export = x.quantity?.map((object) => {
                        let newOject = new IQuantityExportCompound()
                        newOject.quantity = object.qty_ordered;
                        newOject.price = object.real_price;
                        newOject.unit = { id: object.counting_unit_id, name: object.counting_unit_name }
                        return newOject
                    })
                }
            }))
            return item
        })
    }
    const onSelectOption3 = () => {
        data.orders_selected = data.orders_selected.map((item) => {
            item.sales_order_items?.forEach((x => {
                if (x?.selected) {
                    x.quality_export = t("quality_good")!
                }
            }))
            return item
        })
    }

    const onSelectOption4 = () => {
        data.orders_selected = data.orders_selected.map((item) => {
            item.sales_order_items?.forEach((x => {
                if (x?.selected) {
                    x.quality_export = t("quality_bad")!
                }
            }))
            return item
        })
    }

    const onReset = () => {
        data.orders_selected = data.orders_selected.map((item) => {
            item.sales_order_items?.forEach((x => {
                if (x?.selected) {
                    x.quality_export = ""
                    x.real_qty_export = x.real_qty_export?.map((object) => {
                        let newOject = new IQuantityExportCompound()
                        newOject.quantity = 0;
                        newOject.price = object.price;
                        newOject.unit = object.unit
                        return newOject
                    })
                }
            }))
            return item
        })
    }

    return <div className="px-3 h-10 flex-none border-b flex flex-row justify-between">
        <div className="flex flex-row space-x-2 text-xs items-center">
            {!selectAll &&
                <button
                    onClick={() => onToggleSelect(true)}
                >
                    <span className=" text-blue-400">{t('select_all')}</span>
                </button>
            }
            {(isSelect) &&
                <span>{t("or").toLocaleLowerCase()}</span>
            }
            {(selectAll || isSelect) &&
                <button
                    onClick={() => onToggleSelect(false)}
                >
                    <span className=" text-blue-400">{t('unselect_all')}</span>
                </button>
            }
        </div>
        {(selectAll || isSelect) &&
            <Dropdown
                menu={{
                    items: [
                        {
                            key: "0",
                            label: t("quantity_quality_good"),
                            onClick: () => onSelectOption1()
                        },
                        {
                            key: "1",
                            label: t("quantity_good"),
                            onClick: () => onSelectOption2()
                        },
                        {
                            key: "2",
                            label: t("quality_good"),
                            onClick: () => onSelectOption3()
                        },
                        {
                            key: "3",
                            label: t("quality_bad"),
                            onClick: () => onSelectOption4()
                        },
                        {
                            key: "4",
                            label: t("reset_value"),
                            onClick: () => onReset()
                        }
                    ]
                }}
            >
                <button>
                    <span className=" text-blue-400 text-xs underline">{t('fast_select_value')}</span>
                </button>
            </Dropdown>
        }
    </div>
})