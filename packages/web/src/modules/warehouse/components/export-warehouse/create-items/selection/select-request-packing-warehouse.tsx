import { Dropdown, Modal, Tabs } from "antd";
import classNames from "classnames";
import { EXCLUDE_REFERENCE_TO_PACKING_REQUEST_SLIP, PACKING_REQUIREMENTS_WAREHOUSE_STATUS, PackingRequirementsWarehouseModel, REASON_PACKING_REQUIREMENTS_TYPE, REFERENCE_SUBTAB } from "core-model";
import { ListPackingRequirementProvider, useCreateExportWarehousesContext } from "core-modules";
import { debounce } from "debounce";
import { observer } from "mobx-react";
import moment from "moment";
import { useEffect, useMemo, useReducer, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { BaseListProvider, ButtonBase, ButtonIcon, IconBase, Loading } from "web-components";
import { ModalSelectRequestPackingBillForExport } from "../../modals/modal-select-mutiple-request-packing-bill/modal-select-request-packing";
interface IProps {
    onSelect?: (item: PackingRequirementsWarehouseModel[]) => void;
    onRemove?: (item: PackingRequirementsWarehouseModel) => void;
    excludeIds?: number[];
    label?: string;
    ids?: number[];
    disabled: boolean;
}
export const SelectRequestPackingWarehouse = observer(({ label, onSelect, ids, disabled, onRemove }: IProps) => {
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });
    const [tlist] = useTranslation('packing_requirements');
    const { data } = useCreateExportWarehousesContext()
    const [isActiveDropdonw, setActiveDropdonw] = useState(false);
    const [keyword, setKeyword] = useState("");
    const inputRef = useRef<any>();
    const [indexTab, setActiveIndex] = useState<REFERENCE_SUBTAB>(data.reference_subtab || REFERENCE_SUBTAB.REQUEST_PACKING_REASON_TYPE_BUNDLE);
    const [, forceUpdate] = useReducer(x => x + 1, 0);
    const [closeModel, setCloseModel] = useState(false)

    const onChangeKeyword = debounce((value) => {
        setKeyword(value)
    }, 500)

    const onSelectItem = (items: PackingRequirementsWarehouseModel[]) => {
        onSelect && onSelect(items)
    }
    const onRemoveItem = (items: PackingRequirementsWarehouseModel) => {
        onRemove && onRemove(items)
    }
    const convertToReason = (type) => {
        let reason;
        if (type === REFERENCE_SUBTAB.REQUEST_PACKING_REASON_TYPE_BUNDLE) {
            reason = REASON_PACKING_REQUIREMENTS_TYPE.REASON_TYPE_BUNDLE
        }
        if (type === REFERENCE_SUBTAB.REQUEST_PACKING_REASON_TYPE_GROUP) {
            reason = REASON_PACKING_REQUIREMENTS_TYPE.REASON_TYPE_GROUP
        }
        return reason
    }

    const handleDisableTabSelect = (tabKey) => {
        let isDisable = false
        if (data.reference_subtab != tabKey && data.data_request_packing && data.data_request_packing?.length > 0) {
            isDisable = true
        }
        return isDisable
    }

    const dataTab = [
        {
            key: REFERENCE_SUBTAB.REQUEST_PACKING_REASON_TYPE_BUNDLE,
            label: tlist('new_product'),
        },
        {
            key: REFERENCE_SUBTAB.REQUEST_PACKING_REASON_TYPE_GROUP,
            label: tlist('combo'),
        },
    ]

    let provider = useMemo(() => {
        let p = new ListPackingRequirementProvider();
        return p;
    }, [])

    useEffect(() => {
        if (isActiveDropdonw || keyword) {
            provider.setFilter(
                {
                    reason_type: convertToReason(indexTab),
                    query: keyword ? keyword : "",
                    include: "items",
                    status: PACKING_REQUIREMENTS_WAREHOUSE_STATUS.STATUS_ACCEPTED,
                    reference_exculde: `${EXCLUDE_REFERENCE_TO_PACKING_REQUEST_SLIP.REFERENCE_EXCULDE_EXPORT},${EXCLUDE_REFERENCE_TO_PACKING_REQUEST_SLIP.REFERENCE_EXCULDE_PACKING}`,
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
        return <div key={index} className={classNames("group2 px-3 w-full flex flex-row justify-between space-x-2 items-center py-1 hover:bg-blue-50 border-b",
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
                        <span className="text-xs">{tlist("person_requied")}</span>
                        <span className="text-xs">{item.created_by.fullname}</span>
                    </div>
                    <div className="flex flex-row items-center space-x-1">
                        <IconBase icon="clock-outline" size={12} color={Colors.gray[500]} />
                        <span className="text-xs">{tlist("packing_at")}</span>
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
                        className="rounded-lg"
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
                <ModalSelectRequestPackingBillForExport
                    reqPackingType={convertToReason(indexTab)}
                    onCloseModal={(value) => setCloseModel(value)}
                    onSelect={onSelectItem}
                />
            </Modal>}
        </div >
    );
})



