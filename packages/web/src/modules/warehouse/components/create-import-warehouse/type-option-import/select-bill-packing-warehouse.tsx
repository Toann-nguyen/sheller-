
import { Dropdown, Modal, Tabs } from "antd";
import classNames from "classnames";
import { EXCLUDE_REFERENCE_TO_PACKING_BILL, PACKING_WAREHOUSE_STATUS, WAREHOUSE_PACKING_TYPE } from "core-model";
import { ListPackingWarehouseProvider, MultipleSelectPackingBillProvider, useCreateImportWarehousesContext } from "core-modules";
import { debounce } from "debounce";
import { observer } from "mobx-react";
import moment from "moment";
import { useEffect, useMemo, useReducer, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { BaseListProvider, ButtonBase, ButtonIcon, IconBase, Loading } from "web-components";
import { ModalMutiplePackingBillChosen } from "../modal-multiple-choose-packing-bill/modal-packing-bill-chosen";

interface IProps {
    onSelect?: (item: any[]) => void;
    onRemove?: (item: any) => void;
    excludeIds?: number[];
    label?: string;
    ids?: number[];
    disabled?: boolean;
    selectType?: WAREHOUSE_PACKING_TYPE;
}
export const SelectBillPackingWarehouse = observer(({ label, onSelect, ids, disabled, selectType, onRemove }: IProps) => {
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });
    const { data } = useCreateImportWarehousesContext()
    const [isActiveDropdonw, setActiveDropdonw] = useState(false);
    const [keyword, setKeyword] = useState("");
    const inputRef = useRef<any>();
    const [indexTab, setActiveIndex] = useState<WAREHOUSE_PACKING_TYPE>(selectType || WAREHOUSE_PACKING_TYPE.ORDER);
    const [closeModel, setCloseModel] = useState(false)
    const [, forceUpdate] = useReducer(x => x + 1, 0);
    const onChangeKeyword = debounce((value) => {
        setKeyword(value)
    }, 500)

    const onSelectItem = (items: any[]) => {
        onSelect && onSelect(items)
    }
    const onRemoveItem = (item) => {
        onRemove && onRemove(item)
    }

    const handleDisableTabSelect = (tabKey) => {
        let isDisable = false
        if (selectType != tabKey && data.packing_bill_list && data.packing_bill_list?.length > 0) {
            isDisable = true
        }
        return isDisable
    }


    const dataTab = [
        {
            key: WAREHOUSE_PACKING_TYPE.ORDER,
            label: t('order'),
        },
        {
            key: WAREHOUSE_PACKING_TYPE.COMBO,
            label: t('combo'),
        },
        {
            key: WAREHOUSE_PACKING_TYPE.NEW_PRODUCT,
            label: t('combo_product'),
        }
    ]

    useEffect(() => {
        if (selectType) {
            setActiveIndex(selectType)
        }
    }, [selectType])



    const renderDropdown = () => {
        return <div className="bg-white  w-[500px] shadow border-x border-b" onClick={(e) => e.stopPropagation()}>
            <Tabs
                hideAdd
                tabBarStyle={{ marginBottom: '0', height: 30, }}
                activeKey={String(indexTab)}
                onChange={(value) => setActiveIndex(Number(value))}
            >
                {dataTab.map((item, index) =>
                    <Tabs.TabPane
                        disabled={handleDisableTabSelect(item.key)}
                        tab={
                            <span className={classNames('font-medium px-3', { "text-blue-600": item.key === indexTab })}>{item.label}</span>
                        }
                        key={item.key}
                    >
                        <ListData ids={ids} onSelectItem={onSelectItem} onRemoveItem={onRemoveItem} keyword={keyword} type={indexTab} selectType={selectType} />
                    </Tabs.TabPane>
                )}
            </Tabs>
            <div className="w-full border-t flex justify-center">
                <button
                    onClick={() => {
                        setCloseModel(true)
                        setActiveDropdonw(false)
                    }}
                    className="py-2">
                    <span className="text-blue-400">{t("multi_select")}</span>
                </button>
            </div>
        </div>
    }

    const onActiveDrop = (e) => {
        setActiveDropdonw(true)
    }

    return (
        <div className="relative w-full flex-col flex">
            <Dropdown
                disabled={disabled}
                overlayStyle={{ zIndex: 99999 }}
                placement='bottomRight'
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
                            onActiveDrop(e)
                        }}
                        className="w-full flex flex-row items-center justify-start">
                        <span className="text-lmd text-blue-400">{label}</span>
                    </button>
                    :
                    <div onClick={() => {
                        setActiveDropdonw(true)
                        setTimeout(() => {
                            inputRef.current.focus();
                        }, 300)
                    }}>
                        <input
                            autoFocus
                            placeholder={t('search_bill_transition') || ""}
                            ref={inputRef}
                            onChange={(e) => {
                                onChangeKeyword(e.target.value)
                            }}
                            onClick={(e) => {
                                e.stopPropagation()
                            }}
                            className={`focus:outline-none bg-transparent text-black text-md border-b-[1px] border-gray-100 w-full hover:none`}
                        />
                    </div>
                }
            </Dropdown>
            {closeModel &&
                <Modal
                    closable={false}
                    open={closeModel}
                    footer={null}
                    onCancel={() => {
                        setCloseModel(false);
                    }}
                    className='ant-mutiple-packing-bill'
                >
                    <MultipleSelectPackingBillProvider >
                        <ModalMutiplePackingBillChosen
                            onCloseModal={(value) => setCloseModel(value)}
                            selectType={indexTab!}
                            onSelected={onSelectItem}
                        />
                    </MultipleSelectPackingBillProvider>
                </Modal>
            }
        </div >
    );
})

const ListData = ({ ids, onSelectItem, keyword, type, selectType, onRemoveItem }) => {
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });
    const [, forceUpdate] = useReducer(x => x + 1, 0);
    const [isFetch, setFetch] = useState(false)
    let provider = useMemo(() => {
        let instance = new ListPackingWarehouseProvider();
        return instance;
    }, [])

    useEffect(() => {
        provider.clear()
        provider.setFilter({
            status: PACKING_WAREHOUSE_STATUS.STATUS_COMPLETED,
            reference_exculde: EXCLUDE_REFERENCE_TO_PACKING_BILL.REFERENCE_EXCULDE_IMPORT,
            include: "packages,groups_bundles,redundant_products",
            reason_type: type,
            query: keyword ? keyword : "",
        })
        setFetch(true)
        provider.refreshData()
        setTimeout(() => {
            setFetch(false)
            forceUpdate();
        }, 2000)

    }, [type, keyword, provider])

    const renderItem = (item, index) => {
        return <div key={index} className={classNames("group2 px-3 w-full flex flex-row justify-between items-center py-1 hover:bg-blue-50 border-b",
            { "bg-gray-50": ids?.find(x => x === item.id) }
        )}>
            <div>
                <span>{item.code}</span>
                <div className="text-xs text-gray-500 flex flex-row space-x-8 items-center">
                    <div className="flex flex-row items-center space-x-1">
                        <IconBase icon="clock-outline" size={12} color={Colors.gray[500]} />
                        <span>{moment(item.created_at).format('DD/MM/YYYY')}</span>
                    </div>
                    <div className="flex flex-row items-center space-x-1">
                        <IconBase icon="profile-outline" size={12} color={Colors.gray[500]} />
                        <span>{item.created_by.fullname}</span>
                    </div>
                    <div className="flex flex-row items-center space-x-1">
                        <IconBase icon="clock-outline" size={12} color={Colors.gray[500]} />
                        <span>{moment(item.packing_at, 'YYYY-MM-DD HH:mm:ss').format('DD/MM/YYYY')}</span>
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
    return <>
        {provider.data.length > 0 &&
            <div className="h-[300px] flex flex-col overflow-y-auto" id="table-select-availabel-data">
                <BaseListProvider<any> data_provider={provider}
                    delegate={renderItem}
                />
            </div>
        }
        {provider.data.length === 0 && !isFetch &&
            <div className="h-[300px] flex flex-col justify-center items-center overflow-y-auto" >
                <span>{t("product_not_found")}</span>
            </div>
        }
        {isFetch &&
            <div className="h-[300px] flex flex-col justify-center items-center" >
                <Loading />
            </div>
        }
    </>
}