import { Dropdown, Modal } from "antd";
import classNames from "classnames";
import { RETURN_OBJ_TYPE } from "core-model";
import { ListOrderInventoryProvider, MultipleSelectOrderProvider } from "core-modules";
import { IOrder } from "core-server";
import { debounce } from "debounce";
import { observer } from "mobx-react";
import moment from "moment";
import { useEffect, useMemo, useReducer, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { BaseListProvider, ButtonBase, ButtonIcon, Loading } from "web-components";
import { ModalMutipleSelectOrder } from "../modal-multiple-select-order/modal-mutiple-select-order";

type FilterType = {
    customer_id?: number
    lead_id?: number
    reference_exclude?: number
    shipping_partner_id?: number
    ship_vendor_code?: string
}
interface IProps {
    onSelect?: (item: any) => void;
    returnOptionType?: RETURN_OBJ_TYPE
    excludeIds?: number[];
    label?: string;
    ids?: number[];
    disabled?: boolean;
    filter?: FilterType;
}
export const SelectOrderWareHouse = observer(({ label, filter, onSelect, ids, disabled, returnOptionType }: IProps) => {
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });
    const [isActiveDropdonw, setActiveDropdonw] = useState(false);
    const [keyword, setKeyword] = useState("");
    const inputRef = useRef<any>();
    const [closeModel, setCloseModel] = useState(false)
    const [, forceUpdate] = useReducer(x => x + 1, 0);
    const onChangeKeyword = debounce((value) => {
        setKeyword(value)
    }, 850)

    const onSelectItem = (item: IOrder) => {
        onSelect && onSelect(item)
    }

    let provider = useMemo(() => {
        let p = new ListOrderInventoryProvider();
        return p
    }, [])

    useEffect(() => {
        if (isActiveDropdonw) {
            // if (filter) {
            provider.setFilter({
                include: "sales_order_items",
                pageSize: 25,
                ...filter
            })
            // }
            provider.refreshData()
        }

    }, [isActiveDropdonw])

    useEffect(() => {
        if (isActiveDropdonw) {
            provider.setFilter({
                ...provider.filter,
                query: keyword ? keyword : "",
                ...filter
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

    const renderItem = (item, index) => {
        return <div key={index} className={classNames("group2 px-3 w-full flex border-b flex-row justify-between items-center py-1 hover:bg-blue-50",
            { "bg-gray-50": ids?.find(x => x === item.id) }
        )}>
            <div>
                <span className="text-lmd text-gray-900 font-medium">#{item.code}</span>
                <div className="text-xs text-gray-500 flex flex-col items-start">
                    <div className="flex flex-row items-center space-x-1">
                        <span className="text-lxs text-gray-700">{t("create_at")}:</span>
                        <span className="text-lxs text-gray-700">{moment(item.created_at).format('DD/MM/YYYY')}</span>
                    </div>
                    <div className="flex flex-row items-center space-x-1">
                        <span className="text-lxs text-gray-700">{t("receiver")}:</span>
                        <span className="text-lxs text-gray-700">{item.buyer_name}</span>
                    </div>
                    <div className="flex flex-row items-center space-x-1">
                        <span className="text-lxs text-gray-700">{t("address")} {item.buyer_address}:</span>
                    </div>
                </div>
            </div>
            {ids?.find(x => x === item.id) ?
                <ButtonIcon
                    icon="delete-outline"
                    onClick={() => onSelectItem(item)}
                    size="xs"
                />
                :
                <div className="group2-hover:visible invisible">
                    <ButtonBase
                        onClick={() => onSelectItem(item)}
                        label={t("add")!}
                        template="ActionBlueNoBorder"
                        size="xxs"
                    />
                </div>
            }
        </div>
    }

    const renderDropdown = () => {
        return <div className="bg-white w-[262px] shadow border-b" onClick={(e) => e.stopPropagation()}>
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
                className='ant-mutiple-order-select'
            >
                <MultipleSelectOrderProvider
                    customer_id={filter?.customer_id}
                    lead_id={filter?.lead_id}
                >
                    <ModalMutipleSelectOrder
                        returnOptionType={returnOptionType}
                        onCloseModal={(value) => setCloseModel(value)}
                    />
                </MultipleSelectOrderProvider>
            </Modal>}
        </div >
    );
})



