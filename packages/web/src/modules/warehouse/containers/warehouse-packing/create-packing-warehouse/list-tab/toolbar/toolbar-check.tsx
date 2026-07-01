import { Dropdown, Modal } from "antd";
import { useCreatePackingWarehousesContext } from "core-modules";
import { PackingStatus, Quantity, SaleOrderItemExtend } from "core-server";
import { runInAction } from "mobx";
import { observer } from "mobx-react";
import { useReducer } from "react";
import { useTranslation } from "react-i18next";
import { ButtonBase } from "web-components";
const { confirm } = Modal;

export const ToolbarCheck = observer(() => {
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
        if (data.step === 2) {
            data.order_selected?.map(item => {
                item.selected = newValue;
            })
        }
        if (data.step === 3) {
            let temp = data.data_package?.map(item => {
                item.products?.map((obj) => {
                    obj.selected = newValue;
                })
                return item;
            })
            data.data_package = [...temp];
            // forceUpdate();
        }
        if (data.step === 4) {
            runInAction(() => {
                data.data_package?.map(item => {
                    item.selected = newValue;
                    return item;
                })
            })
        }
    }

    let isSelect = false;
    let selectAll = false;

    if (data.step == 2) {
        if (data.order_selected?.filter(x => x.selected).length > 0 && data.order_selected?.filter(x => x.selected).length < data.order_selected.length) {
            isSelect = true;
        }
        if (data.order_selected?.filter(x => x.selected).length == data.order_selected.length) {
            selectAll = true;
        }
    }

    if (data.step == 3) {
        let products: SaleOrderItemExtend[] = [];
        data.data_package?.forEach((item) => {
            products = products.concat(item.products || []);
        })
        if (products?.filter(x => x.selected).length > 0 && products?.filter(x => x.selected).length < products.length) {
            isSelect = true;
        }
        if (products?.filter(x => x.selected).length == products.length) {
            selectAll = true;
        }
    }

    if (data.step == 4) {
        if (data.data_package?.filter(x => x.selected).length > 0 && data.data_package?.filter(x => x.selected).length < data.data_package.length) {
            isSelect = true;
        }
        if (data.data_package?.filter(x => x.selected).length == data.data_package.length) {
            selectAll = true;
        }
    }

    const onSelectOption1 = () => {
        let temp = data.data_package?.map((item) => {
            item.products?.map((x => {
                if (x.selected) {
                    x.real_qty = x.qty_in_pack.map(item => {
                        const realQtyItem = new Quantity();
                        realQtyItem.qty = item.qty;
                        realQtyItem.counting_unit_id = item.counting_unit_id;
                        realQtyItem.counting_unit_name = item.counting_unit_name;
                        return realQtyItem;
                    });
                    x.quality = t("quantity_quality_good")!
                }
            }))
            return item;
        })
        data.data_package = [...temp];
    }

    const onSelectOption2 = () => {
        let temp = data.data_package?.map((item) => {
            item.products?.map((x => {
                if (x.selected) {
                    x.real_qty = x.qty_in_pack.map(item => {
                        const realQtyItem = new Quantity();
                        realQtyItem.qty = item.qty;
                        realQtyItem.counting_unit_id = item.counting_unit_id;
                        realQtyItem.counting_unit_name = item.counting_unit_name;
                        return realQtyItem;
                    });
                }
            }))
            return item;
        })
        data.data_package = [...temp];
    }

    const onSelectOption3 = () => {
        let temp = data.data_package?.map((item) => {
            item.products?.map((x => {
                if (x.selected) {
                    x.quality = t("quality_good")!
                }
            }))
            return item;
        })
        data.data_package = [...temp];
    }

    const onSelectOption4 = () => {
        let temp = data.data_package?.map((item) => {
            item.products?.map((x => {
                if (x.selected) {
                    x.quality = t("quality_bad")!
                }
            }))
            return item;
        })
        data.data_package = [...temp];
    }

    const onReset = () => {
        let temp = data.data_package?.map((item) => {
            item.products?.map((x => {
                x.real_qty = x.qty_in_pack.map(item => {
                    const realQtyItem = new Quantity();
                    realQtyItem.qty = 0;
                    realQtyItem.counting_unit_id = item.counting_unit_id;
                    realQtyItem.counting_unit_name = item.counting_unit_name;
                    return realQtyItem;
                });
                x.quality = undefined;
            }))
            return item;
        })
        data.data_package = [...temp];
    }

    const onConfirmOnePack = () => {
        confirm({
            title: tCreate('title_confirm_fast_pack'),
            content: tCreate("content_warning_fast_pack"),
            onOk() {
                onCreatePack()
            },
            onCancel() {
                console.log('Cancel');
            },
        });
    }

    const onCreatePack = async () => {
        for (let index = 0; index < data.order_selected.length; index++) {
            const element = data.order_selected[index];
            await packingOnePackage(element);
        }
    }

    const onSelectStep4 = (item) => {
        data.data_package = data.data_package.map((pack) => {
            pack.packing_status = Number(item.key)
            return pack
        })
    }

    console.log(data.data_package, "package")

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
        {data.step == 2 && (selectAll || isSelect) &&
            <ButtonBase
                onClick={onConfirmOnePack}
                label={tCreate("all_to_one_pack")!}
                template="ActionBlueOutline"
                size="xs"
            />
        }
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