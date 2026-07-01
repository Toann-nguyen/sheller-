import { Dropdown } from "antd";
import { WarehouseImportProductsContextType } from "core-modules";
import { IQuantityCompound, ProductImportExtends } from "core-server";
import { observer } from "mobx-react";
import { useContext } from "react";
import { useTranslation } from "react-i18next";

interface IProps {
    context?: any
}

export const ToolbarProductCheck = observer(({ context }: IProps) => {
    const [t] = useTranslation("common");
    const { data, setData } = useContext(context) as WarehouseImportProductsContextType;

    const onToggleSelect = (newValue) => {
        data.map((item) => {
            item.products?.map((x => {
                x.selected = newValue;
            }))
        })
    }

    let isSelect = false;
    let selectAll = false;
    let products: ProductImportExtends[] = [];
    data?.forEach((item) => {
        products = products.concat(item.products || []);
    })
    if (products.filter(x => x.selected).length > 0 && products.filter(x => x.selected).length < products.length) {
        isSelect = true;
    }
    if (products.filter(x => x.selected).length == products.length) {
        selectAll = true;
    }

    const onSelectOption1 = () => {
        let temp = data?.map((item) => {
            item.products = item.products?.map((x => {
                if (x?.selected) {
                    x.real_quanity = x.expected_quantity.map((object) => {
                        let newOject = new IQuantityCompound()
                        newOject.quantity = object.quantity,
                            newOject.unit = object.unit,
                            newOject.price = object.price
                        return newOject
                    })
                    x.quality = t("quantity_quality_good")!
                }
                return x;
            }))
            return item;
        })
    }

    const onSelectOption2 = () => {
        let temp = data?.map((item) => {
            item.products = item.products?.map((x => {
                if (x?.selected) {
                    x.real_quanity = x.expected_quantity.map((object) => {
                        let newOject = new IQuantityCompound()
                        newOject.quantity = object.quantity,
                            newOject.unit = object.unit,
                            newOject.price = object.price
                        return newOject
                    })
                    x.quality = t("quantity_good")!
                }
                return x;
            }))
            return item;
        })
    }

    const onSelectOption3 = () => {
        data?.map((item) => {
            item.products?.map((x => {
                if (x?.selected) {
                    x.real_quanity = x.real_quanity.map((object) => {
                        let newOject = new IQuantityCompound()
                        newOject.quantity = object.quantity,
                            newOject.unit = object.unit,
                            newOject.price = object.price
                        return newOject
                    })
                    x.quality = t("quality_good")!
                }
            }))
        })
    }

    const onSelectOption4 = () => {
        data?.map((item) => {
            item.products?.map((x => {
                if (x?.selected) {
                    x.real_quanity = x.real_quanity.map((object) => {
                        let newOject = new IQuantityCompound()
                        newOject.quantity = object.quantity,
                            newOject.unit = object.unit,
                            newOject.price = object.price
                        return newOject
                    })
                    x.quality = t("quality_bad")!
                }
            }))
        })
    }

    const onReset = () => {
        data?.map((item) => {
            item.products?.map((x => {
                x.real_quanity = x.real_quanity.map((object) => {
                    let newOject = new IQuantityCompound()
                    newOject.quantity = 0,
                        newOject.unit = object.unit,
                        newOject.price = 0
                    return newOject
                })
                x.quality = undefined
            }))
        })
    }

    return <div className="px-3 h-10 flex-none border-b border-gray-100 flex flex-row justify-between">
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