
import { Dropdown, Spin } from "antd";
import { debounce } from "debounce";
import { observer } from "mobx-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { IconBase } from "web-components";
import { Colors } from "../assets/colors";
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

export const SelectTimeZone = observer(({ excludeIds, placeholder, label, onSelect, isFirstSearch, onBlur, id, disabled, value }: IProps) => {
    const [t, i18n, ready] = useTranslation('common')
    const [isActiveDropdonw, setActiveDropdonw] = useState(false);
    const [keyword, setKeyword] = useState("");
    const [isFetchData, onFetchData] = useState<boolean>(true);
    const [isActiveSearch, setActiveSearch] = useState(false)
    const [data, setData] = useState<any[]>([])
    const inputRef = useRef<any>();

    const mock = (success, timeout = 1000) => {
        return new Promise<{ Status: boolean, data: any[] }>((resolve, reject) => {
            setTimeout(() => {
                if (success) {
                    resolve({
                        Status: true,
                        data: [
                            { id: 1, name: "GMT-12:00" },
                            { id: 2, name: "GMT-11:00" },
                            { id: 3, name: "GMT-10:00" },
                            { id: 4, name: "GMT-09:00" },
                            { id: 5, name: "GMT-08:00" },
                            { id: 6, name: "GMT-07:00" },
                            { id: 7, name: "GMT-06:00" },
                            { id: 8, name: "GMT-05:00" },
                            { id: 9, name: "GMT-04:00" },
                            { id: 10, name: "GMT-03:30" },
                            { id: 11, name: "GMT-03:00" },
                            { id: 12, name: "GMT-02:00" },
                            { id: 13, name: "GMT-01:00" },
                            { id: 14, name: "GMT±00:00" },
                            { id: 15, name: "GMT+01:00" },
                            { id: 16, name: "GMT+02:00" },
                            { id: 17, name: "GMT+03:00" },
                            { id: 18, name: "GMT+03:30" },
                            { id: 19, name: "GMT+04:00" },
                            { id: 20, name: "GMT+04:30" },
                            { id: 21, name: "GMT+05:00" },
                            { id: 22, name: "GMT+05:30" },
                            { id: 23, name: "GMT+05:45" },
                            { id: 24, name: "GMT+06:00" }
                        ]
                    });
                } else {
                    reject({ message: 'Error' });
                }
            }, timeout);
        });
    }

    useMemo(async () => {
        if (isActiveDropdonw) {
            const res: { Status: boolean, data: any[] } = await mock(true, 1000);
            if (res.Status) {
                setData(res.data);
            }
        }
    }, [isActiveDropdonw])


    useMemo(async () => {
        if (isActiveDropdonw) {
            onFetchData(true)
            const res: { Status: boolean, data: any[] } = await mock(true, 1000);
            setTimeout(() => {
                onFetchData(false)
            }, 1000)
            if (res.Status) {
                setData(res.data);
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
            dataTemp = dataTemp.filter(x => !excludeIds?.includes(Number(x.gso_id)!))
        return <div className=" z-[999999] w-[402px] flex rounded-b flex-col max-h-[300px] bg-white border 
        shadow-lg shadow-cyan-500/50 relative"
        >
            <div className="overflow-y-auto overflow-x-hidden h-[calc(100%-38px)] w-full">
                {dataTemp.map((item, index) =>
                    <button
                        onClick={() => onSelectItem(item)}
                        key={index} className="text-ellipsis items-center border-b-[1px] overflow-hidden flex-none w-full flex flex-row px-3 py-2 hover:bg-gray-100 space-x-1.5">
                        <div className="flex flex-row space-x-1">
                            <div className="flex flex-col items-start">
                                <span className="font-medium"> {item.name}</span>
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



