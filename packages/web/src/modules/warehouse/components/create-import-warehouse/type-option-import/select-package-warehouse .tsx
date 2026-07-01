import { Dropdown, Modal } from "antd";
import classNames from "classnames";
import { REFERENCE_RETURN_TYPE, SHIPPING_PROCESSING_TYPE } from "core-model";
import { ListPackageToTransportProvider, MultipleSelectPackageTransportProvider, useCreateImportWarehousesContext } from "core-modules";
import { PackageWarehouseModelExtend } from "core-server";
import { debounce } from "debounce";
import { observer } from "mobx-react";
import { useEffect, useMemo, useReducer, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { BaseListProvider, ButtonBase, ButtonIcon, Loading } from "web-components";
import { ModalMutipleSelectPackage } from "../modal-multiple-select-package/modal-mutiple-select-package";
interface IProps {
    onSelect?: (items: PackageWarehouseModelExtend[]) => void;
    excludeIds?: number[];
    label?: string;
    ids?: number[];
    disabled?: boolean;
}
export const SelectPackageWarehouse = observer(({ label, onSelect, ids, disabled }: IProps) => {
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });
    const [isActiveDropdonw, setActiveDropdonw] = useState(false);
    const [keyword, setKeyword] = useState("");
    const inputRef = useRef<any>();
    const [closeModel, setCloseModel] = useState(false)
    const { data } = useCreateImportWarehousesContext()
    const [, forceUpdate] = useReducer(x => x + 1, 0);

    const onChangeKeyword = debounce((value) => {
        setKeyword(value)
    }, 500)

    const onSelectItem = (items: PackageWarehouseModelExtend[]) => {
        onSelect && onSelect(items)
    }

    const onRemoveItem = (item: PackageWarehouseModelExtend) => {
        if (data.reference_return_type == REFERENCE_RETURN_TYPE.REFERENCE_TYPE_PACKAGE) {
            data.package_list = data.package_list?.filter(el => el.package_id != item.package_id)
        }
        if (data.reference_return_type == REFERENCE_RETURN_TYPE.REFERENCE_TYPE_TRANSPORT_CODE) {
            data.tramsport_code_list = data.tramsport_code_list?.filter(el => el.package_id != item.package_id)
        }
    }

    let provider = useMemo(() => {
        let p = new ListPackageToTransportProvider();
        return p;
    }, [])

    useEffect(() => {
        if (isActiveDropdonw) {
            provider.setFilter({
                status: SHIPPING_PROCESSING_TYPE.ROLLBACK,
                ship_vendor_code: data.return_by_shipping_vendor_info ? data.return_by_shipping_vendor_info.business_code : null,
                warehouse_id: data.warehouse.id,
                reference_exclude_import: 1,
                pageSize: 25,
            })
            provider.refreshData()
        }
    }, [isActiveDropdonw, data.return_by_shipping_vendor_info])

    useEffect(() => {
        if (isActiveDropdonw) {
            provider.setFilter({
                ...provider.filter,
                query: keyword ? keyword : "",
                reference_exclude_import: 1,
            })
            provider.refreshData()
        }
    }, [keyword])

    useEffect(() => {
        if (provider.isFetchData) {
            setTimeout(() => {
                forceUpdate();
            }, 2000)
        }
    }, [provider.isFetchData])

    const renderItem = (item: PackageWarehouseModelExtend, index) => {
        return <div key={index} className={classNames("group2 px-3 w-full flex flex-row border-b border-gray-100 justify-between items-center py-1 hover:bg-blue-50",
            { "bg-gray-50": ids?.find(x => x === item.id) }
        )}>
            <div>
                {data.reference_return_type == REFERENCE_RETURN_TYPE.REFERENCE_TYPE_TRANSPORT_CODE && <span>{item.transport_code}</span>}
                {data.reference_return_type == REFERENCE_RETURN_TYPE.REFERENCE_TYPE_PACKAGE && <span>{item.package_code}</span>}
                <div className="text-xs text-gray-500 flex flex-row space-x-8 items-center">
                    <div className="text-xs text-gray-500 flex flex-col items-start">
                        <div className="flex flex-row items-center space-x-1">
                            <span className="text-lxs text-gray-700">{t("order")}:</span>
                            <span className="text-lxs text-gray-700">#{item.order_info?.code}</span>
                        </div>
                        <div className="flex flex-row items-center space-x-1">
                            <span className="text-lxs text-gray-700">{t("receiver")}:</span>
                            <span className="text-lxs text-gray-700">{item.shipping_address?.name} {item.shipping_address?.phone_number}</span>
                        </div>
                        <div className="flex flex-row items-center space-x-1">
                            <span className="text-lxs text-gray-700">{t("address")} {item?.shipping_address?.ward}, {item?.shipping_address?.district}, {item?.shipping_address?.province}:</span>
                        </div>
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
        return <div className="bg-white  w-[262px] shadow border-x border-b" onClick={(e) => e.stopPropagation()}>

            {provider.data.length > 0 ?
                <div className="h-[300px] flex flex-col overflow-y-auto" id="table-select-availabel-data">
                    <BaseListProvider<any> data_provider={provider}
                        delegate={renderItem}
                    />

                    {provider.isFetchData &&
                        <div className="h-[300px] flex flex-col justify-center items-center" >
                            <Loading />
                        </div>
                    }
                </div>
                :
                provider.isFetchData ?
                    <div className="h-[300px] flex flex-col justify-center items-center" >
                        <Loading />
                    </div>
                    :
                    <div className="h-[300px] flex flex-col justify-center items-center overflow-y-auto" >
                        <span>{t("product_not_found")}</span>
                    </div>
            }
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
        </div >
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
                            onClick={(e) => {
                                e.stopPropagation();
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
                className='ant-mutiple-order-select'
            >
                <MultipleSelectPackageTransportProvider
                    ship_vendor_code={data.return_by_shipping_vendor_info?.business_code}
                    warehouse_id={data.warehouse.id}
                >
                    <ModalMutipleSelectPackage
                        onCloseModal={(value) => setCloseModel(value)}
                        onSelect={onSelectItem}
                    />
                </MultipleSelectPackageTransportProvider>
            </Modal>}
        </div >
    );
})







