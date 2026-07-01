import { Dropdown } from "antd";
import { useCreateExportWarehousesContext } from "core-modules";
import { IQuantityExportCompound, ProductExportExtends } from "core-server";
import { observer } from "mobx-react";
import { useReducer } from "react";
import { useTranslation } from "react-i18next";

export const ToolbarRequestPackingCheck = observer(() => {
    const [t] = useTranslation("common");
    const { data } = useCreateExportWarehousesContext();
    const [, forceUpdate] = useReducer(x => x + 1, 0);
    const onToggleSelect = (newValue) => {
        data.data_request_packing?.map((item) => {
            item.products?.map((x => {
                x.selected = newValue;
            }))
        })
    }

    let isSelect = false;
    let selectAll = false;
    let products: ProductExportExtends[] = [];
    data.data_request_packing?.forEach((item) => {
        products = products.concat(item.products || []);
    })
    if (products?.filter(x => x.selected).length > 0 && products?.filter(x => x.selected).length < products.length) {
        isSelect = true;
    }
    if (products?.filter(x => x.selected).length == products.length) {
        selectAll = true;
    }

    const onSelectOption1 = () => {
        data.data_request_packing = data.data_request_packing?.map((item) => {
            item.products?.map((x => {
                if (x.selected) {
                    x.real_qty_export = x.qty_export?.map((object) => {
                        let newOject = new IQuantityExportCompound()
                        newOject.quantity = object.quantity,
                            newOject.unit = object.unit
                        return newOject
                    })
                    x.quality_export = t("quantity_quality_good")!
                }
                return x
            }))
            return item
        })
    }

    const onSelectOption2 = () => {
        data.data_request_packing = data.data_request_packing?.map((item) => {
            item.products?.map((x => {
                if (x.selected) {
                    x.real_qty_export = x.qty_export?.map((object) => {
                        let newOject = new IQuantityExportCompound()
                        newOject.quantity = object.quantity,
                            newOject.unit = object.unit
                        return newOject
                    })
                }
                return x
            }))
            return item
        })
    }

    const onSelectOption3 = () => {
        data.data_request_packing = data.data_request_packing?.map((item) => {
            item.products?.map((x => {
                if (x.selected) {
                    x.quality_export = t("quality_good")!
                }
                return x
            }))
            return item
        })
    }

    const onSelectOption4 = () => {
        data.data_request_packing = data.data_request_packing?.map((item) => {
            item.products?.map((x => {
                if (x.selected) {
                    x.quality_export = t("quality_bad")!
                }
                return x
            }))
            return item
        })
    }

    const onReset = () => {
        data.data_request_packing = data.data_request_packing?.map((item) => {
            item.products?.map((x => {
                x.real_qty_export = x.real_qty_export?.map((object) => {
                    let newOject = new IQuantityExportCompound()
                    newOject.quantity = 0,
                        newOject.unit = object.unit
                    return newOject
                })
                x.quality_export = undefined;
                return x
            }))
            return item
        })
    }

    return <div className="px-3 h-10 flex-none border-b flex flex-row justify-between">
        <div className="flex flex-row space-x-2 text-xs products-center">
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