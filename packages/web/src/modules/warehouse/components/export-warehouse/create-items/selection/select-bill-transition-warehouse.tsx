import { Dropdown, Modal, Tabs } from "antd";
import classNames from "classnames";
import { EXCLUDE_REFERENCE_TO_TRANSFER_REQUEST, REFERENCE_SUBTAB, TRANSFER_STATUS, TRANSFER_TYPE, TransferModel } from "core-model";
import { ListWarehouseTransferProvider, useCreateExportWarehousesContext } from "core-modules";
import { debounce } from "debounce";
import { observer } from "mobx-react";
import moment from "moment";
import { useEffect, useMemo, useReducer, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { BaseListProvider, ButtonBase, ButtonIcon, IconBase, Loading, Toast } from "web-components";
import { ModalSelectBillTransition } from "../../modals/modal-select-bill-transition/modal-select-bill-transition";
interface IProps {
    onSelect?: (item: TransferModel[]) => void;
    onRemove?: (item: TransferModel) => void;
    excludeIds?: number[];
    label?: string;
    ids?: number[];
    disabled: boolean;
    from_warehouse_id?: number;
    to_warehouse_id?: number;
}
export const SelectBillTransitionWarehouseContainer = observer(({ from_warehouse_id, to_warehouse_id, label, onRemove, onSelect, ids, disabled }: IProps) => {
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });
    const [tlist] = useTranslation('warehouse');
    const { data } = useCreateExportWarehousesContext()
    const [isActiveDropdonw, setActiveDropdonw] = useState(false);
    const [keyword, setKeyword] = useState("");
    const inputRef = useRef<any>();
    const [indexTab, setActiveIndex] = useState<number>(data.reference_subtab || REFERENCE_SUBTAB.TRANSFER_REASON_TYPE_PRODUCT);
    const [, forceUpdate] = useReducer(x => x + 1, 0);
    const [closeModel, setCloseModel] = useState(false)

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
        if (data.reference_subtab != tabKey && data.data_transfer && data.data_transfer?.length > 0) {
            isDisable = true
        }
        return isDisable
    }

    useEffect(() => {
        if (data.reference_subtab) {
            setActiveIndex(data.reference_subtab)
        }
    }, [data.reference_subtab])

    const dataTab = [
        {
            key: REFERENCE_SUBTAB.TRANSFER_REASON_TYPE_PRODUCT,
            label: t('product_name'),
        },
        {
            key: REFERENCE_SUBTAB.TRANSFER_REASON_TYPE_PACKAGE,
            label: t('package'),
        }
    ]

    const convertToReason = (type) => {
        let reason;
        if (type === REFERENCE_SUBTAB.TRANSFER_REASON_TYPE_PRODUCT) {
            reason = TRANSFER_TYPE.PRODUCT
        }
        if (type === REFERENCE_SUBTAB.TRANSFER_REASON_TYPE_PACKAGE) {
            reason = TRANSFER_TYPE.PACKAGE
        }
        return reason
    }

    let provider = useMemo(() => {
        let p = new ListWarehouseTransferProvider();
        return p;
    }, [])

    useEffect(() => {
        if (isActiveDropdonw || keyword) {
            provider.setFilter(
                {
                    reason_type: convertToReason(indexTab),
                    query: keyword ? keyword : "",
                    include: "items",
                    status: TRANSFER_STATUS.STATUS_ACCEPTED,
                    reference_exculde: EXCLUDE_REFERENCE_TO_TRANSFER_REQUEST.REFERENCE_EXCULDE_EXPORT,
                    from_warehouse_id: from_warehouse_id,
                    to_warehouse_id: to_warehouse_id,
                })
            provider.refreshData()
        }
    }, [keyword, isActiveDropdonw, from_warehouse_id, to_warehouse_id, indexTab])

    useEffect(() => {
        if (provider.isFetchData) {
            setTimeout(() => {
                forceUpdate();
            }, 2000)
        }
    }, [provider.isFetchData])

    const renderItem = (item, index) => {
        return <div key={index} className={classNames("group2 px-3 w-full flex flex-row justify-between items-center py-1.5 border-b hover:bg-blue-50",
            { "bg-gray-50": ids?.find(x => x === item.id) }
        )}>
            <div>
                <span className="font-medium text-lmd">{item.code}</span>
                <div className="text-xs text-gray-500 flex flex-row space-x-4 items-center">
                    <div className="flex flex-row items-center space-x-1">
                        <IconBase icon="clock-outline" size={12} color={Colors.gray[500]} />
                        <span>{tlist("order_created_at")}</span>
                        <span>{moment(item.created_at).format('DD/MM/YYYY')}</span>
                    </div>
                    <div className="flex flex-row items-center space-x-1">
                        <IconBase icon="profile-outline" size={12} color={Colors.gray[500]} />
                        <span>{tlist("person_create")}</span>
                        <span>{item.created_by.fullname}</span>
                    </div>
                    <div className="flex flex-row items-center space-x-1">
                        <IconBase icon="clock-outline" size={12} color={Colors.gray[500]} />
                        <span>{tlist("export_deadline")}</span>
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

    const renderDropdown = () => {
        return <div className="bg-white  w-[540px] shadow border-x border-b" onClick={(e) => e.stopPropagation()}>
            <Tabs
                hideAdd
                tabBarStyle={{ marginBottom: '0', height: 30, }}
                activeKey={String(indexTab)}
                onChange={(value) => {
                    setActiveIndex(Number(value))
                    data.reference_subtab = Number(value)
                }}
            >
                {dataTab.map((item, index) =>
                    <Tabs.TabPane
                        disabled={handleDisableTabSelect(item.key)}
                        tab={
                            <span className={classNames('px-3', { "text-blue-600": item.key === indexTab })}>{item.label}</span>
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

    const onActiveDrop = (e) => {
        if (!from_warehouse_id && !to_warehouse_id) {
            Toast(t("please_select_warehouse"), "error");
            return;
        }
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
                    if (!from_warehouse_id && !to_warehouse_id) {
                        return;
                    }
                    setActiveDropdonw(value);
                }}
            >
                {!isActiveDropdonw ?
                    <button
                        onClick={(e) => {
                            onActiveDrop(e)
                        }}
                        className="w-full flex flex-row items-center justify-start">
                        <span className="text-lmd text-blue-400 underline">{label}</span>
                    </button>
                    :
                    <div onClick={() => {
                        setActiveDropdonw(true)
                        setTimeout(() => {
                            inputRef.current.focus();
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
                <ModalSelectBillTransition
                    trasnitTionType={convertToReason(indexTab)}
                    onCloseModal={(value) => setCloseModel(value)}
                    onSelect={onSelectItem}
                />
            </Modal>}
        </div >
    );
})



