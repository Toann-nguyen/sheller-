import { Dropdown, Modal, Tabs } from "antd";
import classNames from "classnames";
import { EXCULDE_REFERENCES_TO_EXPORT_BILL, INVENTORY_EXPORT_STATUS, REFERENCE_SUBTAB } from "core-model";
import { ListExportWarehouseTransferProvider, MultipleSelectExportBillProvider, useCreateImportWarehousesContext } from "core-modules";
import { debounce } from "debounce";
import { observer } from "mobx-react";
import moment from "moment";
import { useEffect, useMemo, useReducer, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { BaseListProvider, ButtonBase, ButtonIcon, IconBase, Loading } from "web-components";
import { ModalMutipleExportBillChosen } from "../modal-multiple-choose-export-bill/modal-export-bill-chosen";
interface IProps {
    onSelect?: (item: any[]) => void;
    onRemove?: (item: any) => void;
    excludeIds?: number[];
    label?: string;
    ids?: number[];
    disabled?: boolean;
    toWarehouseId?: number;
    selectType?: REFERENCE_SUBTAB;
}
export const SelectBillExportWarehouse = observer(({ label, onSelect, onRemove, ids, disabled, toWarehouseId, selectType }: IProps) => {
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' })
    const { data } = useCreateImportWarehousesContext()
    const [isActiveDropdonw, setActiveDropdonw] = useState(false);
    const [keyword, setKeyword] = useState("");
    const inputRef = useRef<any>();
    const [indexTab, setActiveIndex] = useState(selectType || REFERENCE_SUBTAB.TRANSFER_REASON_TYPE_PRODUCT);
    const [closeModel, setCloseModel] = useState(false)
    const onChangeKeyword = debounce((value) => {
        setKeyword(value)
    }, 500)

    const onSelectItem = (items: any[]) => {
        onSelect && onSelect(items)
    }
    const onRemoveItem = (items: any) => {
        onRemove && onRemove(items)
    }

    const handleChangeImputRef = () => {
        inputRef.current.value = ""
        setKeyword("")
    }


    const dataTab = [
        {
            key: REFERENCE_SUBTAB.TRANSFER_REASON_TYPE_PRODUCT,
            label: t('product'),
        },
        {
            key: REFERENCE_SUBTAB.TRANSFER_REASON_TYPE_PACKAGE,
            label: t('package'),
        },
    ]

    const handleDisableTabSelect = (tabKey) => {
        let isDisable = false
        if (selectType != tabKey && data.export_list && data.export_list?.length > 0) {
            isDisable = true
        }
        return isDisable
    }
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
                onChange={(value) => {
                    setActiveIndex(Number(value))
                    handleChangeImputRef()
                }
                }
            >
                {dataTab.map((item, index) =>
                    <Tabs.TabPane
                        disabled={handleDisableTabSelect(item.key)}
                        tab={
                            <span className={classNames('font-medium px-3', { "text-blue-600": item.key === indexTab })}>{item.label}</span>
                        }
                        key={item.key}
                    >
                        <ListData ids={ids} toWarehouseId={toWarehouseId} isActiveDropdonw={isActiveDropdonw} onRemoveItem={onRemoveItem} onSelectItem={onSelectItem} keyword={keyword} type={indexTab} selectType={selectType} />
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
                placement='bottomLeft'
                trigger={['click']}
                dropdownRender={() => renderDropdown()}
                open={isActiveDropdonw}
                onOpenChange={(value) => {
                    setActiveDropdonw(value);
                    if (value == false) {
                        setKeyword("")
                    }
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
            {closeModel && <Modal
                closable={false}
                open={closeModel}
                footer={null}
                onCancel={() => {
                    setCloseModel(false);
                }}
                className='ant-mutiple-export-bill'
            >
                <MultipleSelectExportBillProvider toWarehouseId={toWarehouseId}>
                    <ModalMutipleExportBillChosen
                        onCloseModal={(value) => setCloseModel(value)}
                        onSelected={onSelectItem}
                        selectType={indexTab}
                    />
                </MultipleSelectExportBillProvider>
            </Modal>}
        </div >
    );
})

const ListData = ({ ids, onSelectItem, onRemoveItem, isActiveDropdonw, keyword, toWarehouseId, type, selectType }) => {
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });
    const [, forceUpdate] = useReducer(x => x + 1, 0);
    const [isFetch, setFetch] = useState(false)
    let provider = useMemo(() => {
        let instance = new ListExportWarehouseTransferProvider();
        return instance;
    }, [])

    useEffect(() => {
        if (isActiveDropdonw) {
            provider.setFilter({
                include: "items",
                status: INVENTORY_EXPORT_STATUS.STATUS_FINISHED,
                reference_exculde: EXCULDE_REFERENCES_TO_EXPORT_BILL.REFERENCE_EXCULDE_IMPORT,
                transfer_to_warehouse_id: toWarehouseId,
                reference_subtab: type,
                query: keyword ? keyword : "",
            })
            setFetch(true)
            provider.refreshData()
            setTimeout(() => {
                setFetch(false)
                forceUpdate();
            }, 2000)
        }
    }, [type, keyword, isActiveDropdonw])

    const renderItem = (item, index) => {
        return <div key={index} className={classNames("group2 px-3 w-full border-b flex flex-row justify-between items-center py-1 hover:bg-blue-50",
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
                        <span>{moment(item.transfer_date).format('DD/MM/YYYY')}</span>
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
        {provider.data.length > 0 ?
            <div className="h-[300px] flex flex-col overflow-y-auto" id="table-select-availabel-data">
                <BaseListProvider<any> data_provider={provider}
                    delegate={renderItem}
                />

                {isFetch &&
                    <div className="h-[300px] flex flex-col justify-center items-center" >
                        <Loading />
                    </div>
                }
            </div>
            :
            isFetch ?
                <div className="h-[300px] flex flex-col justify-center items-center" >
                    <Loading />
                </div>
                :
                <div className="h-[300px] flex flex-col justify-center items-center overflow-y-auto" >
                    <span>{t("product_not_found")}</span>
                </div>
        }
    </>
}



