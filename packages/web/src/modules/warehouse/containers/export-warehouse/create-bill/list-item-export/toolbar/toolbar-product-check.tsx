import { Dropdown } from "antd";
import { useCreateExportWarehousesContext } from "core-modules";
import { IQuantityExportCompound, ProductExportExtends } from "core-server";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
interface IProps {
}
export const ToolbarListProductCheck = observer(({ }: IProps) => {
    const [t] = useTranslation("common");
    const { data } = useCreateExportWarehousesContext()

    const onToggleSelect = (newValue) => {
        data.products.map((item) => {
            item.selected = newValue;
        })
    }

    let isSelect = false;
    let selectAll = false;

    if (data.products?.filter(x => x.selected).length > 0 && data.products?.filter(x => x.selected).length < data.products?.length) {
        isSelect = true;
    }
    if (data.products.filter(x => x.selected).length == data.products?.length) {
        selectAll = true;
    }

    const onSelectOption1 = () => {
        data.products = data.products.map((item: ProductExportExtends) => {
            if (item.selected) {
                item.real_qty_export = item.qty_export?.map((object) => {
                    let newOject = new IQuantityExportCompound()
                    newOject.quantity = object.quantity,
                        newOject.unit = object.unit
                    return newOject
                })
                item.quality_export = t("quantity_quality_good")!
            }
            return item
        })
    }

    const onSelectOption2 = () => {
        data.products = data.products.map((item: ProductExportExtends) => {
            if (item.selected) {
                item.real_qty_export = item.qty_export?.map((object) => {
                    let newOject = new IQuantityExportCompound()
                    newOject.quantity = object.quantity,
                        newOject.unit = object.unit
                    return newOject
                })
            }
            return item
        })
    }

    const onSelectOption3 = () => {
        data.products = data.products.map((item: ProductExportExtends) => {
            if (item.selected) {
                item.quality_export = t("quality_good")!
            }
            return item
        })
    }

    const onSelectOption4 = () => {
        data.products = data.products.map((item: ProductExportExtends) => {
            if (item.selected) {
                item.quality_export = t("quality_bad")!
            }
            return item
        })
    }

    const onReset = () => {
        data.products = data.products.map((item: ProductExportExtends) => {
            item.real_qty_export = item.real_qty_export?.map((object) => {
                let newOject = new IQuantityExportCompound()
                newOject.quantity = 0,
                    newOject.unit = object.unit
                return newOject
            })
            item.quality_export = undefined;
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