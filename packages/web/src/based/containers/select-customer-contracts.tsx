import { Dropdown, Spin } from "antd";
import { CustomerModel } from "core-model";
import { CustomerListUseCase } from "core-modules";
import { debounce } from "debounce";
import { observer } from "mobx-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { IconBase } from "web-components";
interface IProps {
    onSelect?: (item: CustomerModel) => void;
    isFirstSearch?: boolean;
    onBlur?: () => void;
    placeholder?: string;
    excludeIds?: number[];
    label?: string;
    item?: CustomerModel;
    id?: number;
    disabled?: boolean;
}
export const SelectCreatorCustomerContractsContainer = observer(({ excludeIds, id, placeholder, label, onSelect, isFirstSearch, onBlur, item, disabled }: IProps) => {
    const [t, i18n, ready] = useTranslation('common')
    const [isActiveDropdonw, setActiveDropdonw] = useState(false);
    const [isFetchData, onFetchData] = useState<boolean>(true);
    const [keyword, setKeyword] = useState("");
    const [isActiveSearch, setActiveSearch] = useState(false)
    const inputRef = useRef<any>();
    const [customer, setCustomer] = useState<CustomerModel[]>([])


    useMemo(async () => {
        if (isActiveDropdonw) {
            const uc = new CustomerListUseCase()
            const res = await uc.getCustomerList()
            if (res.Status) {
                setCustomer(res.Data.data);
            }
        }
    }, [isActiveDropdonw])


    useMemo(async () => {
        if (isActiveDropdonw) {
            onFetchData(true)
            const uc = new CustomerListUseCase()
            const res = await uc.getCustomerList({
                query: keyword,
            })
            setTimeout(() => {
                onFetchData(false)
            }, 1000)
            if (res.Status) {
                setCustomer(res.Data.data);
            }
        }
    }, [keyword])

    useEffect(() => {
        if (isFirstSearch)
            setActiveSearch(isFirstSearch);
    }, [isFirstSearch])

    const onChangeKeyword = debounce((value) => {
        setKeyword(value)
    }, 500)

    const onBlurChange = () => {
        setTimeout(() => {
            setActiveSearch(false)
            setActiveDropdonw(false)
            onBlur && onBlur()
        }, 300)
    }

    const onSelectItem = (item: CustomerModel) => {
        onSelect && onSelect(item)
    }

    const renderDropdown = () => {
        let dataTemp = customer;
        if (excludeIds)
            dataTemp = dataTemp.filter(x => !excludeIds?.includes(x.id!))

        return (
            <div className=" z-[999999] w-full max-w-[396px] flex rounded-b flex-col overflow-y-auto h-[300px] bg-white border 
        shadow-lg shadow-cyan-500/50"
            >
                {dataTemp.map((obj, index) =>
                    <button
                        onClick={() => onSelectItem(obj)}
                        key={index} className="text-ellipsis items-center overflow-hidden border-b border-gray-100 flex-none w-full flex flex-row px-3 py-1 hover:bg-gray-100 space-x-1.5">
                        <div className="flex flex-col items-start">
                            <span className="font-medium">{obj?.fullname}</span>
                            <div className="flex flex-row space-x-1">
                                <span className="text-lxs">{obj?.phone_number ?? "Not have phone"}</span>
                                <span className="text-lxs"> - {obj?.address}</span>
                            </div>

                        </div>
                    </button>
                )}

                {dataTemp.length == 0 && isFetchData &&
                    <div className="flex flex-col items-center justify-center h-[300px]">
                        <Spin />
                    </div>
                }
                {dataTemp.length == 0 && !isFetchData &&
                    <div className="flex flex-col items-center justify-center h-[300px]">
                        <span>{t("data_not_found")}</span>
                    </div>
                }
            </div>
        )
    }

    const renderView = () => {
        let object = item;
        if (!item) {
            object = customer.find(x => x.id === id);
        }
        return (
            <div className="w-full group2 flex flex-row items-center rounded border py-[10px] px-[12px]">
                <div className="text-md font-normal flex flex-col   text-black w-full " onClick={(e) => e.stopPropagation()}>
                    <span className="font-medium text-lmd">{object?.fullname}</span>
                    <div className="pt-2 flex flex-col gap-y-1">
                        <span className=" font-normal text-lmd space-x-1 flex flex-row items-center">
                            <IconBase size={"14px"} icon="call-outline" />
                            <span> {object?.phone_number && object?.phone_number}</span>
                        </span>
                        <span className=" font-normal text-lmd space-x-1 flex flex-row items-center">
                            <IconBase size={"14px"} icon="company-outline" />
                            <span> {object?.company! && object?.company!.company_name}</span>
                        </span>
                        <span className=" font-normal text-lmd space-x-1 flex flex-row items-center">
                            <IconBase size={"14px"} icon="location-outline" />
                            <span className="font-normal text-lmd">{object?.address}</span>
                        </span>
                    </div>
                </div>
                {!disabled &&
                    <button
                        onClick={() => {
                            setActiveSearch(true)
                            setTimeout(() => {
                                inputRef.current?.focus()
                            }, 200)
                        }}
                        className="underline text-blue-400 whitespace-nowrap"
                    >
                        {t("exchange")}
                    </button>
                }
            </div>
        )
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
                    setActiveDropdonw(value)
                    if (value) setActiveSearch(true)
                }}
            >
                {(!isActiveSearch) ? (
                    <div className="w-full">
                        {item || id ? (
                            renderView()
                        ) : (
                            <button className=" rounded px-[44px] h-[120px] flex flex-row items-center justify-center gap-2 py-[2px] border border-dashed border-gray-200">
                                <IconBase icon="handover-outline" size={"40px"} color={Colors.gray[500]} />
                                <span className="font-medium text-llg text-gray-500">{label || ''}</span>
                            </button>
                        )}
                    </div>
                )
                    :
                    <div onClick={() => {
                        setActiveDropdonw(true)
                        setTimeout(() => {
                            inputRef.current.focus();
                        }, 300)
                    }}>
                        <input
                            autoFocus
                            placeholder={placeholder || t('choice') || ""}
                            ref={inputRef}
                            onBlur={onBlurChange}
                            onChange={(e) => {
                                onChangeKeyword(e.target.value)
                            }}
                            className={`focus:outline-none bg-transparent text-black text-md
                 max-w-[396px]  border-b-[1px] border-gray-100 w-full hover:none`}
                            // onFocus={() => {
                            //     setActiveDropdonw(true);
                            // }}
                            onClick={(e) => {
                                e.stopPropagation();
                            }}
                        />
                    </div>
                }
            </Dropdown>
        </div >
    );
})



