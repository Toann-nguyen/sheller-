import { Dropdown, Modal } from "antd";
import classNames from "classnames";
import { REFERENCE_EXCULDE } from "core-model";
import { ListOrderProvider, MultipleSelectOrderProvider } from "core-modules";
import { ExportOrderExtends } from "core-server";
import { debounce } from "debounce";
import { observer } from "mobx-react";
import moment from "moment";
import { useEffect, useMemo, useReducer, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { BaseListProvider, ButtonBase, ButtonIcon, IconBase, Loading } from "web-components";
import { ModalSelectMutipleOrder } from "../../modals/modal-select-order/modal-select-order";
interface IProps {
    onSelect?: (item) => void;
    onRemove?: (item) => void;
    excludeIds?: number[];
    label?: string;
    disabled?: boolean;
    orders?: ExportOrderExtends[]
}
export const SelectOrderPackingWarehouseContainer = observer(({ orders, label, onSelect, onRemove, disabled }: IProps) => {
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });
    const [isActiveDropdonw, setActiveDropdonw] = useState(false);
    const [keyword, setKeyword] = useState("");
    const [, forceUpdate] = useReducer(x => x + 1, 0);
    const inputRef = useRef<any>();
    const [closeModel, setCloseModel] = useState(false)

    const onChangeKeyword = debounce((value) => {
        setKeyword(value)
    }, 500)

    const onSelectItem = (item: ExportOrderExtends) => {
        onSelect && onSelect(item)
    }

    const onRemoveItem = (item: ExportOrderExtends) => {
        onRemove && onRemove(item)
    }

    let provider = useMemo(() => {
        let p = new ListOrderProvider();
        return p;
    }, [])

    useEffect(() => {
        if (isActiveDropdonw || keyword) {
            provider.setFilter({
                reference_exculde: REFERENCE_EXCULDE.REFERENCE_EXCULDE_EXPORT,
                query: keyword ? keyword : "",
                include: "sales_order_items",
            })
            provider.refreshData()
        }
    }, [keyword, isActiveDropdonw])

    useEffect(() => {
        if (provider.isFetchData) {
            setTimeout(() => {
                forceUpdate();
            }, 2000)
        }
    }, [provider.isFetchData])

    const renderItem = (item, index) => {
        return <div key={index} className={classNames("border-b px-3 group2 py-1.5 hover:bg-blue-50 flex flex-row justify-between items-center",
            { "bg-gray-50": orders?.find(x => x.id === item.id) }
        )}>
            <div className="flex flex-col">
                <span className="font-medium text-lmd">#{item.code}</span>
                <div className="flex flex-row items-center space-x-1">
                    <IconBase icon="clock-outline" size={12} color={Colors.gray[500]} />
                    <span className="text-xs text-gray-500">{t("created_at")}: {moment(item.created_at).format('DD/MM/YYYY')}</span>
                </div>
                <div className="flex flex-row items-center space-x-1">
                    <IconBase icon="profile-outline" size={12} color={Colors.gray[500]} />
                    <span className="text-xs text-gray-500">{t("receiver")}: {item.buyer_address}</span>
                </div>
            </div>
            {orders?.find(x => x.id === item.id) ?
                <ButtonIcon icon="delete-outline"
                    size="xxs"
                    onClick={() => onRemoveItem(item)}
                />
                :
                <div className="group2-hover:visible invisible">
                    <ButtonBase label={t("add")!}
                        size="xxs"
                        template="ActionBlueOutline"
                        onClick={() => onSelectItem(item)}
                    />
                </div>
            }

        </div>
    }


    const renderDropdown = () => {
        return <div className="bg-white flex flex-col shadow border-x border-b w-[540px]" onClick={(e) => e.stopPropagation()}>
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
                        onClick={() => setActiveDropdonw(true)}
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
                            onClick={e => e.stopPropagation()}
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
            {closeModel &&
                <Modal
                    closable={false}
                    open={closeModel}
                    footer={null}
                    onCancel={() => {
                        setCloseModel(false);
                    }}
                    className='ant-modal-custom'
                >
                    <MultipleSelectOrderProvider>
                        <ModalSelectMutipleOrder onCloseModal={(value) => setCloseModel(value)}
                        />
                    </MultipleSelectOrderProvider>
                </Modal>
            }

        </div >
    );
})



