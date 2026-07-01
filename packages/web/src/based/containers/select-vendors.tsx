import { Dropdown, Spin } from "antd";
import { VendorModel } from "core-model";
import { ListVendorProvider } from "core-modules";
import { debounce } from "debounce";
import { observer } from "mobx-react";
import { useEffect, useMemo, useReducer, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { IconBase } from "web-components";
interface IProps {
    onSelect?: (item: VendorModel) => void;
    isFirstSearch?: boolean;
    onBlur?: () => void;
    placeholder?: string;
    excludeIds?: number[];
    label?: string;
    item?: VendorModel;
    disabled?: boolean;

}
export const SelectVendorsContainer = observer(({ placeholder, label, onSelect, isFirstSearch, onBlur, item, disabled }: IProps) => {
    const [t, i18n, ready] = useTranslation('common')
    const [isActiveDropdonw, setActiveDropdonw] = useState(false);
    const [keyword, setKeyword] = useState("");
    const [isActiveSearch, setActiveSearch] = useState(false)
    const [, forceUpdate] = useReducer(x => x + 1, 0);
    const inputRef = useRef<any>();
    let provider = useMemo(() => {
        let p = new ListVendorProvider()
        return p;
    }, [])

    useEffect(() => {
        if (isActiveDropdonw) {
            provider.setFilter(
                {
                    pageSize: 100
                })
            provider.refreshData()
        }
    }, [isActiveDropdonw])

    useEffect(() => {
        provider.setFilter(
            {
                pageSize: 100,
                query: keyword ? keyword : "",
            })
        provider.refreshData()
    }, [keyword])

    useEffect(() => {
        if (provider.isFetchData) {
            setTimeout(() => {
                forceUpdate();
            }, 2000)
        }
    }, [provider.isFetchData])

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
            onBlur && onBlur()
        }, 300)
    }

    const onSelectItem = (item) => {
        onSelect && onSelect(item)
        setActiveDropdonw(false)
    }

    const renderDropdown = () => {
        return <div id={"scrollableDiv1"} className=" z-[999999] w-full flex rounded-b flex-col max-h-[300px] bg-white border 
        shadow-lg shadow-cyan-500/50"
        >
            <div className="w-full overflow-y-auto max-h-[260px]">

                {provider.data.map((item, index) =>
                    <button
                        onClick={() => onSelectItem(item)}
                        key={item.id} className="text-ellipsis overflow-hidden flex-none w-full flex flex-col items-start justify-start px-3 py-1 hover:bg-gray-100
                border-b-[1px] border-gray-100">
                        <span className="text-md font-normal text-black">{item?.name}</span>
                        {(item?.address || item?.province || item?.city) &&
                            <span className="text-lxs font-normal text-gray-500">{t('address')}: {item?.address}
                                {item?.province &&
                                    <span>, {item?.province}</span>
                                }
                                {item?.province &&
                                    <span>, {item?.city}</span>
                                }
                            </span>
                        }
                        {(item?.contact_name || item?.phone_number) &&
                            <span className="text-lxs font-normal text-gray-500">{t('vendor_from')}:
                                {item?.contact_name}
                                {(item?.contact_name && item?.phone_number) &&
                                    <span>-</span>
                                }
                                {item?.phone_number}
                            </span>
                        }
                    </button>
                )}
                {provider.data.length == 0 && !provider.isFetchData &&
                    <div className="w-full h-[260px] flex justify-center items-center">
                        <span>{t("data_not_found")}</span>
                    </div>
                }
                {provider.isFetchData && provider.data.length === 0 &&
                    <div className="w-full h-[260px] flex justify-center items-center">
                        <Spin />
                    </div>
                }
            </div>
            <div className="w-full h-[40px] flex items-center justify-center border-t-[1px] border-gray-100">
                <button className="flex flex-row items-center space-x-1">
                    <IconBase icon="add-outline" size={'12px'} color={Colors.blue[400]} />
                    <span className="text-lxs font-normal text-blue-400">{t('add_vendor')}</span>
                </button>
            </div>
        </div>
    }

    return (
        <div className="relative w-full flex-col flex">
            <Dropdown
                disabled={disabled}
                overlayStyle={{ zIndex: 99999 }}
                placement='bottomRight'
                trigger={['click']}
                destroyPopupOnHide={true}
                dropdownRender={() => renderDropdown()}
                open={isActiveDropdonw}
                onOpenChange={(value) => {
                    setActiveDropdonw(value)
                    if (value) setActiveSearch(true)
                }}
            >
                {(!isActiveSearch) ? (
                    <div className="w-full">
                        {item ? (
                            <div className="w-full flex flex-col">
                                <div className="w-full flex flex-col" onClick={e => e.stopPropagation()}>
                                    <span className="text-lxs text-gray-500 font-medium mb-1">{t('vendor')}:</span>
                                    <span className="text-md font-medium text-black">{item?.name}</span>
                                    {(item?.address || item?.province || item?.city) &&
                                        <span className="text-lxs font-normal mt-1 mb-[2px]">{t('address')}: {item?.address}
                                            {item?.province &&
                                                <span>, {item?.province}</span>
                                            }
                                            {item?.province &&
                                                <span>, {item?.city}</span>
                                            }
                                        </span>
                                    }
                                    {(item?.contact_name || item?.phone_number) &&
                                        <span className="text-lxs font-normal">{t('vendor_from')}:
                                            {item?.contact_name}
                                            {(item?.contact_name && item?.phone_number) &&
                                                <span>-</span>
                                            }
                                            {item?.phone_number}
                                        </span>
                                    }
                                </div>
                                <button className="text-left">
                                    <span className="font-normal text-lxs text-blue-400 underline underline-offset-2">{label || ''}</span>
                                </button>
                            </div>
                        )
                            : (
                                <div className="w-[180px] h-[60px] px-4 flex items-center justify-center border-[1px] border-gray-200 rounded">
                                    <button className="flex flex-row items-center space-x-1">
                                        <IconBase icon="handover-outline" size={"16px"} />
                                        <span className="font-normal text-md text-black">{label || ''}</span>
                                    </button>
                                </div>
                            )
                        }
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
                            className={`focus:outline-none bg-transparent text-black text-md border-b-[1px] border-blue-600 w-full hover:none`}
                            onClick={(e) => {
                                e.stopPropagation()
                            }}
                        />
                    </div>
                }
            </Dropdown>
        </div >
    );
})



