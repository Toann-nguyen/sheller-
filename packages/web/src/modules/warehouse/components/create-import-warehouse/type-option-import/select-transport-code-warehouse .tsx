import { Dropdown } from "antd";
import classNames from "classnames";
import { ListBookingProductWarehouseProvider } from "core-modules";
import { debounce } from "debounce";
import { observer } from "mobx-react";
import { useEffect, useMemo, useReducer, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { BaseListProvider, ButtonBase, ButtonIcon, Loading } from "web-components";
interface IProps {
    onSelect?: (item: any) => void;
    excludeIds?: number[];
    label?: string;
    ids?: number[];
    disabled?: boolean;
}
export const SelectTrnasportCodeWarehouse = observer(({ label, onSelect, ids, disabled }: IProps) => {
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });
    const [isActiveDropdonw, setActiveDropdonw] = useState(false);
    const [keyword, setKeyword] = useState("");
    const inputRef = useRef<any>();
    const [, forceUpdate] = useReducer(x => x + 1, 0);
    const onChangeKeyword = debounce((value) => {
        setKeyword(value)
    }, 500)

    const onSelectItem = (item) => {
        onSelect && onSelect(item)
    }

    let provider = useMemo(() => {
        let p = new ListBookingProductWarehouseProvider();
        p.setFilter({
            status: 3,
            include: "products",
        })
        return p;
    }, [])

    useEffect(() => {
        provider.refreshData();
        setTimeout(() => {
            forceUpdate();
        }, 2000)
    }, [])

    const renderItem = (item, index) => {
        return <div key={index} className={classNames("group2 px-3 w-full flex flex-row justify-between items-center py-1 hover:bg-blue-50",
            { "bg-gray-50": ids?.find(x => x === item.id) }
        )}>
            <div>
                <span>{item.code}</span>
                <div className="text-xs text-gray-500 flex flex-row space-x-8 items-center">
                    <div className="text-xs text-gray-500 flex flex-col items-start">
                        <div className="flex flex-row items-center space-x-1">
                            <span className="text-lxs text-gray-700">{t("order")}:</span>
                            <span className="text-lxs text-gray-700">#202304030001</span>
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
        return <div className="bg-white w-[262px] shadow border-x border-b" onClick={(e) => e.stopPropagation()}>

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
                <button className="py-2">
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

        </div >
    );
})







