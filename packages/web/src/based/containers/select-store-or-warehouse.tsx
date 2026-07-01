import { Dropdown, Spin, Tabs } from "antd";
import classNames from "classnames";
import { IPOS, IWarehouseAddress } from "core-model";
import { PosAPI, WarehouseAPI } from "core-server";
import { debounce } from "debounce";
import { observer } from "mobx-react";
import React, { useEffect, useMemo, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { IconBase } from "web-components";
interface IProps {
    onSelect?: (item: any, type: "pos" | "warehouse") => void;
    isFirstSearch?: boolean;
    onBlur?: () => void;
    placeholder?: string;
    excludeIds?: number[];
    label?: string;
    item?: any;
    id?: number;
    disabled?: boolean;
    children?: React.ReactNode;
}
export const SelectStoreOrWarehouseContainer = observer(({ children, excludeIds, id, placeholder, label, onSelect, isFirstSearch, onBlur, item, disabled }: IProps) => {
    const [t, i18n, ready] = useTranslation('common')
    const [isActiveDropdonw, setActiveDropdonw] = useState(false);
    const [isFetchData, onFetchData] = useState<boolean>(true);
    const [keyword, setKeyword] = useState("");
    const [isActiveSearch, setActiveSearch] = useState(false)
    const inputRef = useRef<any>();
    const [warehouse, setWarehouse] = useState<IWarehouseAddress[]>([])
    const [pos, setPos] = useState<IPOS[]>([])

    useMemo(async () => {
        if (isActiveDropdonw) {
            WarehouseAPI.getWarehouses({ page_size: 100, is_active: 1 }).then((res) => {
                if (res.Status) {
                    setWarehouse(res.Data.data)
                }
            })
        }
    }, [isActiveDropdonw])

    useMemo(async () => {
        if (isActiveDropdonw) {
            PosAPI.listAddress({ page_size: 100, is_active: 1 }).then((res) => {
                if (res.Status) {
                    setPos(res.Data.data)
                }
            })
        }
    }, [isActiveDropdonw])


    useMemo(async () => {
        if (isActiveDropdonw) {
            onFetchData(true)
            let res = await WarehouseAPI.getWarehouses({ query: keyword, page_size: 100, is_active: 1 })
            setTimeout(() => {
                onFetchData(false)
            }, 1000)
            if (res.Status) {
                setWarehouse(res.Data.data);
            }
        }
    }, [keyword])

    useMemo(async () => {
        if (isActiveDropdonw) {
            onFetchData(true)
            let res = await PosAPI.listAddress({ query: keyword, page_size: 100, is_active: 1 })
            setTimeout(() => {
                onFetchData(false)
            }, 1000)
            if (res.Status) {
                setPos(res.Data.data);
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

    const onSelectItem = (item, type: "pos" | "warehouse") => {
        if (type === "warehouse") {
            onSelect && onSelect(item, "pos")
        } else {
            onSelect && onSelect(item, "warehouse")
        }

        setActiveSearch(false)
        setActiveDropdonw(false)
    }

    const renderViewLocal = () => {
        let object = item;
        // if (!item) {
        //     object = customer.find(x => x.id === id);
        // }
        // if (!object) {
        //     object = contact.find(x => x.id === id);
        // }
        return (
            <div className="w-full group2 flex flex-col items-start space-y-2">
                <div className="text-md font-normal flex flex-col bg-gray-50 text-black w-full py-[8px] px-[12px]" onClick={(e) => e.stopPropagation()}>
                    <span className="font-medium text-lmd">{object?.name}</span>
                    <span className="font-normal text-lmd">{object?.phone_number}</span>
                    <span className="font-normal text-lmd">{object?.address}</span>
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
                        {t("select_other_customer")}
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
                dropdownRender={()=>
                    <RenderDrop
                        warehouse={warehouse}
                        excludeIds={excludeIds}
                        pos={pos}
                        onSelectItem={onSelectItem}
                        isFetchData={isFetchData}
                    />}
                open={isActiveDropdonw}
                onOpenChange={(value) => {
                    setActiveDropdonw(value)
                    setActiveSearch(value)
                }}
            >
                {(!isActiveSearch) ? (
                    children ? children :
                        <div className="w-full">
                            {item || id ? (
                                renderViewLocal()
                            ) : (
                                <button className="w-[156px] h-[48px] flex flex-row items-center justify-center gap-2 py-[2px] border border-gray-100">
                                    <IconBase icon="handover-outline" size={"16px"} />
                                    <span className="font-normal text-md text-black">{label || ''}</span>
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
                            // onBlur={onBlurChange}
                            onChange={(e) => {
                                onChangeKeyword(e.target.value)
                            }}
                            className={`focus:outline-none bg-transparent text-black text-md
                    border-b-[1px] border-gray-100 w-full hover:none`}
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

const RenderDrop = observer(({ warehouse, excludeIds, pos, onSelectItem, isFetchData }) => {
    const [t, i18n, ready] = useTranslation('common')
    const [activeIndex, setActiveIndex] = useState("0");
    let dataTab = [
        {
            key: "0",
            label: t("store"),
        },
        {
            key: "1",
            label: t('warehouse'),
        }
    ]
    let dataTemp = warehouse;
    if (excludeIds)
        dataTemp = dataTemp.filter(x => !excludeIds?.includes(x.id!))
    let dataContactTemp = pos;
    if (excludeIds)
        dataContactTemp = dataContactTemp.filter(x => !excludeIds?.includes(x.id!))

    return <div onClick={(e) => e.stopPropagation()} className="w-[396px] h-[300px] bg-white shadow-lg shadow-cyan-500/50">
        <Tabs
            hideAdd
            style={{ minHeight: 0 }}
            tabBarStyle={{ marginBottom: 0, paddingInline: 0, paddingBottom: 0, height: 32 }}
            onChange={(index) => {

                setActiveIndex(index);
            }}
            renderTabBar={() =>
                <div className="flex flex-row items-center">
                    {dataTab.map((item, index) =>
                        <button
                            key={index}
                            className={classNames("w-full flex flex-col justify-center  items-center ", { "border-b border-blue-600": item.key === activeIndex })}
                            onClick={(e) => {
                                setActiveIndex(item.key)
                                e.stopPropagation()
                            }}>
                            <div className={classNames(" space-y-3 px-3 py-2 flex flex-col justify-center  items-center  font-medium text-llg", { "text-blue-600": item.key === activeIndex }, { "text-gray-500": item.key !== activeIndex })}>
                                <span className="w-full  flex flex-col justify-center">{item.label}</span>
                            </div>
                        </button>
                    )}
                </div>
            }
            activeKey={activeIndex}
            moreIcon={false}
        >

            <Tabs.TabPane
                tab={t("contact")}
                key={"0"}
            >
                <div className=" z-[999999] w-full flex rounded-b flex-col overflow-y-auto h-[300px] bg-white  
        "
                >
                    {dataContactTemp.map((obj, index) =>
                        <button
                            onClick={() => onSelectItem(obj, "lead")}
                            key={index} className="h-[50px] text-ellipsis items-center overflow-hidden border-b border-gray-100 flex-none w-full flex flex-row px-3 py-1 hover:bg-gray-100 space-x-1.5">
                            <div className="flex flex-col items-start">
                                <span className="font-medium">{obj?.name}</span>
                                <span className="">{obj?.address}</span>
                            </div>
                        </button>
                    )}
                    {dataContactTemp.length == 0 && !isFetchData &&
                        <div className="flex flex-col items-center justify-center h-[300px]">
                            <span>{t("data_not_found")}</span>
                        </div>
                    }
                    {dataContactTemp.length == 0 && isFetchData &&
                        <div className="flex flex-col items-center justify-center h-[300px]">
                            <Spin />
                        </div>
                    }
                </div>
            </Tabs.TabPane >
            <Tabs.TabPane
                tab={t("customer")}
                key={"1"}
            >
                <div className=" z-[999999] w-full flex rounded-b flex-col overflow-y-auto h-[300px] bg-white"
                >
                    {dataTemp.map((obj, index) =>
                        <button
                            onClick={() => onSelectItem(obj, "customer")}
                            key={index} className="h-[50px] text-ellipsis items-center overflow-hidden border-b border-gray-100 flex-none w-full flex flex-row px-3 py-1 hover:bg-gray-100 space-x-1.5">
                            <div className="flex flex-col items-start">
                                <span className="font-medium">{obj?.name}</span>
                                <span className="">{obj?.address}</span>
                            </div>
                        </button>
                    )}
                    {dataTemp.length == 0 && !isFetchData &&
                        <div className="flex flex-col items-center justify-center h-[300px]">
                            <span>{t("data_not_found")}</span>
                        </div>
                    }
                    {dataTemp.length == 0 && isFetchData &&
                        <div className="flex flex-col items-center justify-center h-[300px]">
                            <Spin />
                        </div>
                    }
                </div>
            </Tabs.TabPane >
        </Tabs>
    </div >
})