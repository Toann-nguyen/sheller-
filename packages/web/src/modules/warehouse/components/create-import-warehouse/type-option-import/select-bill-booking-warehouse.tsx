import { Dropdown, Modal } from "antd";
import classNames from "classnames";
import { EXCULDE_REFERENCES_TO_ORDER_BILL, OrderWarehouseModel } from "core-model";
import { ListBookingProductWarehouseProvider, MutipleSelectPurchaseOrderProvider } from "core-modules";
import { ORDER_WAREHOUSE_STATUS } from "core-server";
import { debounce } from "debounce";
import { observer } from "mobx-react";
import moment from "moment";
import { useEffect, useMemo, useReducer, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { BaseListProvider, ButtonBase, ButtonIcon, IconBase, Loading } from "web-components";
import { ModalMutipleOrderBillChoose } from "../modal-multiple-choose-purchase-order-bill/modal-mutiple-order-choose";
interface IProps {
    onSelect?: (item: OrderWarehouseModel[]) => void;
    onRemove?: (item: OrderWarehouseModel) => void;
    excludeIds?: number[];
    label?: string;
    ids?: number[];
    disabled?: boolean;
}
export const SelectBillBookingWarehouseContainer = observer(({ label, onSelect, ids, disabled, onRemove }: IProps) => {
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });
    const [isActiveDropdonw, setActiveDropdonw] = useState(false);
    const [keyword, setKeyword] = useState();
    const inputRef = useRef<any>();
    const [closeModel, setCloseModel] = useState(false)
    const [, forceUpdate] = useReducer(x => x + 1, 0);
    const onChangeKeyword = debounce((value) => {
        setKeyword(value)
    }, 500)

    const onSelectItem = (items: OrderWarehouseModel[]) => {
        onSelect && onSelect(items)
    }
    const onRemoveItem = (items: OrderWarehouseModel) => {
        onRemove && onRemove(items)
    }

    let provider = useMemo(() => {
        let p = new ListBookingProductWarehouseProvider();
        return p;
    }, [])

    useEffect(() => {
        if (isActiveDropdonw) {
            provider.setFilter({
                status: ORDER_WAREHOUSE_STATUS.STATUS_FINISHED.toString(),
                include: "products",
                reference_exculde: EXCULDE_REFERENCES_TO_ORDER_BILL.REFERENCE_EXCULDE_IMPORT,
            })
            provider.refreshData()
        }

    }, [isActiveDropdonw])

    useEffect(() => {
        if (provider.isFetchData) {
            setTimeout(() => {
                forceUpdate();
            }, 2000)
        }
    }, [provider.isFetchData])

    useEffect(() => {
        if (isActiveDropdonw) {
            provider.setFilter({
                ...provider.filter,
                query: keyword ? keyword : "",
            })
            provider.refreshData();
        }
    }, [keyword])

    const renderItem = (item, index) => {
        return <div key={index} className={classNames("group2 border-b px-3 w-full flex flex-row justify-between items-center py-1 hover:bg-blue-50",
            { "bg-gray-50": ids?.find(x => x === item.id) }
        )}>
            <div>
                <span className="text-lmd font-medium">{item.code}</span>
                <div className="text-xs text-gray-500 flex flex-row space-x-8 items-center">
                    <div className="flex flex-row items-center space-x-1">
                        <IconBase icon="clock-outline" size={12} color={Colors.gray[500]} />
                        <span>{moment(item.created_at).format('DD/MM/YYYY')}</span>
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
        return <div className="bg-white  w-[290px] shadow border-x border-b" onClick={(e) => e.stopPropagation()}>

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
            {provider.isFetchData &&
                <div className="h-[300px] flex flex-col justify-center items-center" >
                    <Loading />
                </div>
            }
            <div className="w-full border-t flex justify-center">
                <button className="py-2"
                    onClick={() => {
                        setCloseModel(true)
                        setActiveDropdonw(false)
                    }}
                >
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
                    // if (isActiveDropdonw) return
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
                            className={`focus:outline-none bg-transparent text-black text-md border-b-[1px] border-blue-600 w-full hover:none`}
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
                className='ant-mutiple-order-bill'
            >
                <MutipleSelectPurchaseOrderProvider >
                    <ModalMutipleOrderBillChoose
                        onCloseModal={(value) => setCloseModel(value)}
                        onSelected={onSelectItem}
                    />
                </MutipleSelectPurchaseOrderProvider>
            </Modal>}
        </div >
    );
})



