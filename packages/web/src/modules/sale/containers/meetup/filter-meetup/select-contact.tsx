import { Dropdown, Spin } from "antd";
import { ContactAPI } from "core-server";
import { debounce } from "debounce";
import { observer } from "mobx-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { IconBase } from "web-components";
interface IProps {
    onSelect?: (item: any) => void;
    isFirstSearch?: boolean;
    onBlur?: () => void;
    placeholder?: string;
    excludeIds?: number[];
    label?: string;
    id?: number;
    value?: any
    disabled?: boolean;
}
export const SelectContactMeetup = observer(({ excludeIds, placeholder, label, onSelect, isFirstSearch, onBlur, id, disabled, value }: IProps) => {
    const [t, i18n, ready] = useTranslation('common')
    const [isActiveDropdonw, setActiveDropdonw] = useState(false);
    const [keyword, setKeyword] = useState("");
    const [isFetchData, onFetchData] = useState<boolean>(true);
    const [isActiveSearch, setActiveSearch] = useState(false)
    const [data, setData] = useState<any[]>([])
    const inputRef = useRef<any>();

    useMemo(async () => {
        if (isActiveDropdonw) {
            const res = await ContactAPI.listContact({
                page_size: 100,
                page: 1
            })
            if (res.Status) {
                setData(res.Data.data);
            }
        }
    }, [isActiveDropdonw])


    useMemo(async () => {
        if (isActiveDropdonw) {
            onFetchData(true)
            const res = await ContactAPI.listContact({
                query: keyword,
                page_size: 100,
                page: 1
            })
            setTimeout(() => {
                onFetchData(false)
            }, 1000)
            if (res.Status) {
                setData(res.Data.data);
            }
        }
    }, [keyword])


    useEffect(() => {
        if (isFirstSearch) {
            setActiveSearch(isFirstSearch)
            setActiveDropdonw(true)
        }
    }, [isFirstSearch])

    const onChangeKeyword = debounce((value) => {
        setKeyword(value)
    }, 500)

    const onBlurChange = () => {
        setTimeout(() => {
            setActiveSearch(false)
            setActiveDropdonw(false)
            setKeyword("")
            onBlur && onBlur()
        }, 300)
    }

    const onSelectItem = (item: any) => {
        onSelect && onSelect(item)
    }

    const renderDropdown = () => {
        let dataTemp = data;
        if (excludeIds)
            dataTemp = dataTemp.filter(x => !excludeIds?.includes(Number(x.id)!))
        return <div className=" z-[999999] w-[402px] flex rounded-b flex-col max-h-[300px] bg-white border 
        shadow-lg shadow-cyan-500/50 relative"
        >
            <div className="overflow-y-auto h-[calc(100%-38px)] w-full">
                {dataTemp.map((item, index) =>
                    <button
                        onClick={() => onSelectItem(item)}
                        key={index} className="text-ellipsis border-b-[1px] overflow-hidden flex-none w-full flex flex-col px-3 py-2 hover:bg-gray-100 space-x-1.5">
                        <span className="font-medium"> {item.fullname}</span>
                        <div className=" w-full flex flex-row space-x-1">
                            <div className="w-1/2 text-start">
                                {item.phone_number && <span className="  font-medium text-gray-500"> <IconBase icon={"call-outline"} size={14} color={"currentColor"} /> {item.phone_number}</span>}
                            </div>
                            <div className="w-1/2 text-start">
                                {item.email && <span className="  font-medium text-gray-500"> <IconBase icon={"mail-outline"} size={14} color={"currentColor"} /> {item.email && item.email}</span>}
                            </div>
                        </div>
                    </button>
                )}
                {dataTemp.length == 0 && isFetchData &&
                    <div className="flex flex-col items-center justify-center w-[402px] h-[300px]">
                        <Spin />
                    </div>
                }
                {dataTemp.length == 0 && !isFetchData &&
                    <div className="flex flex-col items-center justify-center w-[402px] h-[300px]">
                        <span>{t("data_not_found")}</span>
                    </div>
                }
            </div>
        </div>
    }

    const renderView = () => {
        let item = value;
        if (!value) {
            item = data.find(x => x.id === id);
        }
        return <div className="w-full group2 flex flex-col items-start" >
            <div className="text-md font-normal flex flex-col text-black w-full py-[8px]" onClick={e => e.stopPropagation()}>
                <div className="flex flex-row items-center space-x-2 mb-1">
                    <div className="flex flex-col">
                        {/* <span className="">{item?.name}</span> */}
                    </div>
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
                    className="underline text-blue-400 text-lsm"
                >
                    {/* {t("select_other_shipping_partner")} */}
                </button>
            }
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
                    setActiveDropdonw(value)
                    if (value) setActiveSearch(true)
                }}
            >
                {(!isActiveSearch) ? (
                    <div className="w-full">
                        {id || value ? (
                            renderView()
                        ) :
                            <button className="items-center flex" onClick={() => setActiveSearch(true)}>
                                <IconBase icon="add-outline" size={'16px'} color={Colors.blue[600]} />
                            </button>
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
                            className={`focus:outline-none bg-transparent text-black text-md
                    border-b-[1px] border-blue-600 w-full hover:none`}
                            // onFocus={() => {
                            //     setActiveDropdonw(true);
                            // }}
                            onClick={(e) => {
                                e.stopPropagation();
                            }}
                        />
                    </div>

                }
            </Dropdown >
        </div >
    );
})

