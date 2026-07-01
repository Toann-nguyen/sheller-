import { Dropdown } from "antd";
import { LeadLevelStatusHandleModel } from "core-server";
import { debounce } from "debounce";
import { lowerCase } from "lodash";
import { observer } from "mobx-react";
import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { IconBase } from "web-components";

interface IProps {
    onSelect?: (item?: any) => void;
    isFirstSearch?: boolean;
    onBlur?: () => void;
    placeholder?: string;
    levels: LeadLevelStatusHandleModel[]
    excludeIds?: number[];
    metaData?: any;
    id?: string | number;
    value?: any
    disabled?: boolean;
}

export const SelectStatusLevel = observer(({ placeholder, onSelect, isFirstSearch, onBlur, id, disabled, value, levels, excludeIds }: IProps) => {
    const [t, i18n, ready] = useTranslation("contact-status-level");
    const [isActiveDropdonw, setActiveDropdonw] = useState(false);
    const [keyword, setKeyword] = useState("");
    const [isActiveSearch, setActiveSearch] = useState(false)
    const inputRef = useRef<any>();
    const [data, setData] = useState<LeadLevelStatusHandleModel[]>([])

    useEffect(() => {
        setData(levels)
    }, [levels])

    useEffect(() => {
        if (isFirstSearch) {
            setActiveSearch(isFirstSearch);
            setActiveDropdonw(true);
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

    const onSelectItem = (item?: any) => {
        if (!item) {
            onSelect && onSelect(undefined)
        }
        onSelect && onSelect(item)
    }

    const renderDropdown = () => {
        let dataTemp = excludeIds ? data.filter(x => !excludeIds?.includes(x.id!)) : data;
        if (keyword) {
            dataTemp = dataTemp.filter(x => lowerCase(x.name).includes(lowerCase(keyword).trim()))
        }
        return <div className=" z-[999999] w-[400px] flex rounded-b flex-col max-h-[300px] bg-white border 
        shadow-lg shadow-cyan-500/50 relative"
        >
            <div className="overflow-y-auto h-[calc(100%-38px)] w-full">
                {dataTemp.map((item, index) =>
                    <button
                        onClick={() => onSelectItem(item)}
                        key={index}
                        className="w-full h-[40px] flex flex-row items-center border-b border-gray-100 space-x-2 px-2">
                        <span className="text-lmd font-medium">{item?.short_name} - {item.name}</span>
                    </button>
                )}
                {dataTemp.length == 0 &&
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
            item = data?.find(x => x.id == id);
        }

        return (
            <div className='w-full justify-between flex flex-row items-center border-b border-gray-100'>
                <span className="text-black">{item?.short_name} - {item?.name}</span>
                {
                    item?.name ?
                        <button
                            onClick={(e) => {
                                e.stopPropagation()
                                onSelectItem(undefined)
                            }}
                        >
                            <IconBase icon="close-outline" size={"16px"} color={Colors.gray[500]} />
                        </button>
                        :
                        <IconBase icon="arrowdown" size={"16px"} color={Colors.gray[500]} />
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
                        {id || value ? (
                            renderView()
                        ) :
                            <button className='w-full justify-between flex flex-row items-center border-b border-gray-100'>
                                <span className="text-gray-400">{t("select")}</span>
                                <IconBase icon="arrowdown" size={"16px"} color={Colors.gray[500]} />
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
                            placeholder={placeholder || t("select") || ""}
                            ref={inputRef}
                            onBlur={onBlurChange}
                            onChange={(e) => {
                                onChangeKeyword(e.target.value)
                            }}
                            className={`focus:outline-none bg-transparent text-black text-md
                            border-b-[1px] border-blue-600 w-full hover:none`}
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



