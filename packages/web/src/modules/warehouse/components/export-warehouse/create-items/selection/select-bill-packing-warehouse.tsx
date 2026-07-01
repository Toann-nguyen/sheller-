import { Dropdown, Modal, Tabs } from "antd";
import classNames from "classnames";
import { EXCLUDE_REFERENCE_TO_PACKING_BILL, PACKING_WAREHOUSE_STATUS, REFERENCE_SUBTAB, WAREHOUSE_PACKING_TYPE, WarehousePackingBillModel } from "core-model";
import { ListPackingWarehouseProvider, useCreateExportWarehousesContext } from "core-modules";
import { debounce } from "debounce";
import { observer } from "mobx-react";
import moment from "moment";
import { useEffect, useMemo, useReducer, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { BaseListProvider, ButtonBase, ButtonIcon, IconBase, Loading } from "web-components";
import { ModalSelectPackingBillForExport } from "../../modals/modal-select-mutiple-packing-bill/modal-select-packing-billt";
interface IProps {
    onSelect?: (items: WarehousePackingBillModel[]) => void;
    onRemove?: (items: WarehousePackingBillModel) => void;
    excludeIds?: number[];
    label?: string;
    ids?: number[];
    disabled: boolean;
}
export const SelectBillPackingWarehouse = observer(({ label, onSelect, ids, disabled, onRemove }: IProps) => {
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });
    const [tlist] = useTranslation('warehouse-packing', { keyPrefix: 'create_packing' });
    const { data } = useCreateExportWarehousesContext()
    const [isActiveDropdonw, setActiveDropdonw] = useState(false);
    const [keyword, setKeyword] = useState("");
    const inputRef = useRef<any>();
    const [indexTab, setActiveIndex] = useState<REFERENCE_SUBTAB>(data.reference_subtab || REFERENCE_SUBTAB.PACKING_REASON_TYPE_ORDER);
    const [, forceUpdate] = useReducer(x => x + 1, 0);
    const [closeModel, setCloseModel] = useState(false)

    const onChangeKeyword = debounce((value) => {
        setKeyword(value)
    }, 500)

    const convertToReason = (type) => {
        let reason;
        if (type === REFERENCE_SUBTAB.PACKING_REASON_TYPE_ORDER) {
            reason = WAREHOUSE_PACKING_TYPE.ORDER
        }
        if (type === REFERENCE_SUBTAB.PACKING_REASON_TYPE_COMBO) {
            reason = WAREHOUSE_PACKING_TYPE.COMBO
        }
        if (type === REFERENCE_SUBTAB.PACKING_REASON_TYPE_NEW_PRODUCT) {
            reason = WAREHOUSE_PACKING_TYPE.NEW_PRODUCT
        }
        return reason
    }

    const onSelectItem = (items: WarehousePackingBillModel[]) => {
        onSelect && onSelect(items)
    }
    const onRemoveItem = (items: WarehousePackingBillModel) => {
        onRemove && onRemove(items)
    }
    const handleDisableTabSelect = (tabKey) => {
        let isDisable = false
        if (data.reference_subtab != tabKey && data.data_packing_bill && data.data_packing_bill?.length > 0) {
            isDisable = true
        }
        return isDisable
    }

    const dataTab = [
        {
            key: REFERENCE_SUBTAB.PACKING_REASON_TYPE_ORDER,
            label: tlist('order'),
        },
        {
            key: REFERENCE_SUBTAB.PACKING_REASON_TYPE_COMBO,
            label: tlist('to_combo'),
        },
        {
            key: REFERENCE_SUBTAB.PACKING_REASON_TYPE_NEW_PRODUCT,
            label: tlist('new_product'),
        },
    ]

    let provider = useMemo(() => {
        let p = new ListPackingWarehouseProvider();
        return p;
    }, [])

    useEffect(() => {
        if (isActiveDropdonw || keyword) {
            provider.setFilter(
                {
                    reason_type: convertToReason(indexTab),
                    query: keyword ? keyword : "",
                    include: "packages,groups_bundles,redundant_products",
                    status: [
                        PACKING_WAREHOUSE_STATUS.STATUS_PACKING,
                    ].join(","),
                    reference_exculde: EXCLUDE_REFERENCE_TO_PACKING_BILL.REFERENCE_EXCULDE_EXPORT,
                })
            provider.refreshData()
        }
    }, [keyword, isActiveDropdonw, indexTab])

    useEffect(() => {
        if (provider.isFetchData) {
            setTimeout(() => {
                forceUpdate();
            }, 2000)
        }
    }, [provider.isFetchData])

    useEffect(() => {
        if (data.reference_subtab) {
            setActiveIndex(data.reference_subtab)
        }
    }, [data.reference_subtab])

    const renderItem = (item, index) => {
        return <div key={index} className={classNames("group2 px-3 space-x-2 w-full flex flex-row justify-between items-center py-1 border-b hover:bg-blue-50",
            { "bg-gray-50": ids?.find(x => x === item.id) }
        )}>
            <div>
                <span className="font-medium text-lmd">{item.code}</span>
                <div className="text-xs text-gray-500 flex flex-row space-x-4 items-center">
                    <div className="flex flex-row items-center space-x-1">
                        <IconBase icon="clock-outline" size={12} color={Colors.gray[500]} />
                        <span className="text-xs">{tlist("created_at")}</span>
                        <span className="text-xs">{moment(item.created_at).format('DD/MM/YYYY')}</span>
                    </div>
                    <div className="flex flex-row items-center space-x-1">
                        <IconBase icon="profile-outline" size={12} color={Colors.gray[500]} />
                        <span className="text-xs">{tlist("person_create")}</span>
                        <span className="text-xs">{item.created_by.fullname}</span>
                    </div>
                    <div className="flex flex-row items-center space-x-1">
                        <IconBase icon="clock-outline" size={12} color={Colors.gray[500]} />
                        <span className="text-xs">{tlist("packing_due_date")}</span>
                        <span className="text-xs">{moment(item.transfer_date).format('DD/MM/YYYY')}</span>
                    </div>
                </div>
            </div>
            {ids?.find(x => x === item.id) ?
                <ButtonIcon
                    icon="delete-outline"
                    onClick={() => onRemoveItem(item)}
                    size="xs"
                />
                :
                <div className="group2-hover:visible invisible">
                    <ButtonBase
                        onClick={() => onSelectItem([item])}
                        label={t("add")!}
                        template="ActionBlueNoBorder"
                        size="xxs"
                    />
                </div>
            }
        </div>
    }

    const renderDropdown = () => {
        return <div className="bg-white  min-w-[540px] shadow border-x border-b" onClick={(e) => e.stopPropagation()}>
            <Tabs
                hideAdd
                tabBarStyle={{ marginBottom: '0', height: 30, }}
                activeKey={String(indexTab)}
                onChange={(value) => {
                    setActiveIndex(Number(value))
                }}
            >
                {dataTab.map((item, index) =>
                    <Tabs.TabPane
                        disabled={handleDisableTabSelect(item.key)}
                        tab={
                            <span className={classNames('font-medium px-3', { "text-blue-600": item.key === indexTab })}>{item.label}</span>
                        }
                        key={item.key}
                    >
                        {provider.data.length > 0 &&
                            <div className="h-[300px] flex flex-col overflow-y-auto" id="table-select-availabel-data">
                                <BaseListProvider<any> data_provider={provider}
                                    delegate={renderItem}
                                />
                            </div>
                        }
                        {provider.data.length === 0 && !provider.isFetchData &&
                            <div className="h-[300px] flex flex-col justify-center items-center overflow-y-auto" >
                                <span>{t("product_not_found")}</span>
                            </div>
                        }
                        {provider.isFetchData && provider.data.length === 0 &&
                            <div className="h-[300px] flex flex-col justify-center items-center" >
                                <Loading />
                            </div>
                        }

                    </Tabs.TabPane>
                )}
            </Tabs>
            <div className="w-full border-t flex justify-center">
                <button className="py-2" onClick={() => {
                    setCloseModel(true)
                    setActiveDropdonw(false)
                }}>
                    <span className="text-blue-400">{t("multi_select")}</span>
                </button>
            </div>

        </div>
    }

    return (
        <div className="relative w-full flex-col flex">
            <Dropdown
                disabled={disabled}
                overlayStyle={{ zIndex: 99999 }}
                placement='bottomLeft'
                trigger={['click']}
                dropdownRender={() => renderDropdown()}
                open={isActiveDropdonw}
                onOpenChange={(value) => {
                    setActiveDropdonw(value);
                }}
            >
                {!isActiveDropdonw ?
                    <button
                        onClick={(e) => {
                        }}
                        className="w-full flex flex-row items-center justify-start">
                        <span className="text-lmd text-blue-400 underline">{label}</span>
                    </button>
                    :
                    <div onClick={() => {
                        setActiveDropdonw(true)
                        setTimeout(() => {
                            inputRef.current?.focus();
                        }, 300)
                    }}>
                        <input
                            onClick={(e) => {
                                e.stopPropagation()
                            }}
                            autoFocus
                            placeholder={t('search_bill_transition') || ""}
                            ref={inputRef}
                            onChange={(e) => {
                                onChangeKeyword(e.target.value)
                            }}
                            className={`focus:outline-none bg-transparent text-black text-md border-b-[1px] border-gray-100 w-full hover:none`}
                        />
                    </div>
                }
            </Dropdown>

            {closeModel && <Modal
                closable={false}
                open={closeModel}
                footer={null}
                onCancel={() => {
                    setCloseModel(false);
                }}
                className='ant-modal-custom'
            >
                <ModalSelectPackingBillForExport
                    packingType={convertToReason(indexTab)}
                    onCloseModal={(value) => setCloseModel(value)}
                    onSelect={onSelectItem}
                />
            </Modal>}
        </div >
    );
})



