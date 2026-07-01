import { Dropdown, Modal } from "antd";
import { useCreatePackingWarehousesContext } from "core-modules";
import { PackingStatus, ProductComBoExtends, ProductInCombo, Quantity } from "core-server";
import { observer } from "mobx-react";
import { useReducer } from "react";
import { useTranslation } from "react-i18next";
const { confirm } = Modal;

export const ToolbarCheckCombo = observer(() => {
    const [t] = useTranslation("common");
    const [tCreate, i18n, ready] = useTranslation('warehouse-packing', { keyPrefix: 'create_packing' });
    const { data, packingOnePackage } = useCreatePackingWarehousesContext();
    const [, forceUpdate] = useReducer(x => x + 1, 0);

    const dataPackingStatus = [
        {
            key: PackingStatus.STATUS_NEW,
            label: tCreate("no_packing")
        },
        {
            key: PackingStatus.STATUS_IN_PROGRESS,
            label: tCreate("in_packing")
        },
        {
            key: PackingStatus.STATUS_COMPLETED,
            label: tCreate("packed")
        },
        {
            key: PackingStatus.STATUS_CANCELED,
            label: tCreate("reject_package")
        },
    ]
    const onToggleSelect = (newValue) => {
        if (data.step === 3) {
            let temp = data.dataComboProduct.map(item => {
                item.products = item.products.map((obj) => {
                    obj.ingredient_products = obj.ingredient_products.map((obj2) => {
                        obj2.selected = newValue;
                        return obj2;
                    })
                    return obj;
                })
                return item;
            })
            data.dataComboProduct = [...temp];
            console.log('data.dataComboProduct', data.dataComboProduct);
            // forceUpdate();
        }
        if (data.step === 4) {
            let temp = data.dataComboProduct.map(item => {
                item.products = item.products.map((obj) => {
                    obj.selected = newValue
                    return obj;
                })
                return item;
            })
            data.dataComboProduct = [...temp];
        }
    }

    let isSelect = false;
    let selectAll = false;

    if (data.step == 3) {
        let products: ProductInCombo[] = [];
        data.dataComboProduct?.forEach((item) => {
            item.products.forEach(obj => {
                products = products.concat(obj.ingredient_products || []);
            })
        })
        if (products?.filter(x => x.selected).length > 0 && products?.filter(x => x.selected).length < products.length) {
            isSelect = true;
        }
        if (products?.filter(x => x.selected).length == products.length) {
            selectAll = true;
        }
    }

    if (data.step == 4) {
        let products: ProductComBoExtends[] = [];
        let temp = data.dataComboProduct.map(item => {
            products = products.concat(item.products)
            return item;
        })
        if (products?.filter(x => x.selected).length > 0 && products?.filter(x => x.selected).length < products.length) {
            isSelect = true;
        }
        if (products?.filter(x => x.selected).length == products.length) {
            selectAll = true;
        }
    }

    const onSelectOption1 = () => {
        let temp = data.dataComboProduct.map(item => {
            item.products = item.products.map((obj) => {
                obj.ingredient_products = obj.ingredient_products.map((obj2) => {
                    if (obj2.selected) {
                        obj2.real_qty = obj2.expected_qty.map(item => {
                            const realQtyItem = new Quantity();
                            realQtyItem.qty = item.qty;
                            realQtyItem.counting_unit_id = item.counting_unit_id;
                            realQtyItem.counting_unit_name = item.counting_unit_name;
                            return realQtyItem;
                        });
                        obj2.quality = t("quantity_quality_good")!
                    }
                    return obj2;
                })
                return obj;
            })
            return item;
        })
        data.dataComboProduct = [...temp];

    }

    const onSelectOption2 = () => {
        let temp = data.dataComboProduct.map(item => {
            item.products = item.products.map((obj) => {
                obj.ingredient_products = obj.ingredient_products.map((obj2) => {
                    if (obj2.selected) {
                        obj2.real_qty = obj2.expected_qty.map(item => {
                            const realQtyItem = new Quantity();
                            realQtyItem.qty = item.qty;
                            realQtyItem.counting_unit_id = item.counting_unit_id;
                            realQtyItem.counting_unit_name = item.counting_unit_name;
                            return realQtyItem;
                        });
                    }
                    return obj2;
                })
                return obj;
            })
            return item;
        })
        data.dataComboProduct = [...temp];
    }

    const onSelectOption3 = () => {
        let temp = data.dataComboProduct.map(item => {
            item.products = item.products.map((obj) => {
                obj.ingredient_products = obj.ingredient_products.map((obj2) => {
                    if (obj2.selected) {
                        obj2.quality = t("quality_good")!
                    }
                    return obj2;
                })
                return obj;
            })
            return item;
        })
        data.dataComboProduct = [...temp];
    }

    const onSelectOption4 = () => {
        let temp = data.dataComboProduct.map(item => {
            item.products = item.products.map((obj) => {
                obj.ingredient_products = obj.ingredient_products.map((obj2) => {
                    if (obj2.selected) {
                        obj2.quality = t("quality_bad")!
                    }
                    return obj2;
                })
                return obj;
            })
            return item;
        })
        data.dataComboProduct = [...temp];
    }

    const onReset = () => {
        let temp = data.dataComboProduct.map(item => {
            item.products = item.products.map((obj) => {
                obj.ingredient_products = obj.ingredient_products.map((obj2) => {
                    if (obj2.selected) {
                        obj2.real_qty = obj2.expected_qty.map(item => {
                            const realQtyItem = new Quantity();
                            realQtyItem.qty = 0;
                            realQtyItem.counting_unit_id = item.counting_unit_id;
                            realQtyItem.counting_unit_name = item.counting_unit_name;
                            return realQtyItem;
                        });
                        obj2.quality = "";
                    }
                    return obj2;
                })
                return obj;
            })
            return item;
        })
        data.dataComboProduct = [...temp];
    }

    const onSelectStep4 = (item) => {
        data.dataComboProduct.map((obj) => {
            obj.products.map((temp) => {
                temp.packing_status = Number(item.key)
            })

        })
    }
    if (data.step === 2) { return null };
    return <div className="px-3 h-10 flex-none border-b flex flex-row justify-between items-center">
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
        {data.step == 3 && (selectAll || isSelect) &&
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
                            onClick: () => {
                                onSelectOption4()
                            }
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

        {data.step == 4 && (selectAll || isSelect) &&
            <Dropdown
                trigger={["click"]}
                menu={{
                    items: dataPackingStatus,
                    onClick: (menu) => {
                        onSelectStep4(menu)
                    }
                }}
            >
                <button>
                    <span className=" text-blue-400 text-xs underline">{t('fast_select_value')}</span>
                </button>
            </Dropdown>
        }
    </div>
})