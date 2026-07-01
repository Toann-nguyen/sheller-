
import { Dropdown, Spin } from "antd";
import { ShippingPartnerModel } from "core-model";
import { ShippingAPI } from "core-server";
import { debounce } from "debounce";
import { observer } from "mobx-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { IconBase, ImageView } from "web-components";
interface IProps {
    onSelect?: (item?: ShippingPartnerModel) => void;
    isFirstSearch?: boolean;
    onBlur?: () => void;
    placeholder?: string;
    excludeIds?: number[];
    id?: number;
    value?: ShippingPartnerModel
    disabled?: boolean;
}
export const SelectShippingPartnerToShowChart = observer(({ excludeIds, placeholder, onSelect, isFirstSearch, onBlur, id, disabled, value }: IProps) => {
    const { t, i18n, ready } = useTranslation("shipping", { keyPrefix: "shipping_overview" })
    const [isActiveDropdonw, setActiveDropdonw] = useState(false);
    const [keyword, setKeyword] = useState("");
    const [isFetchData, onFetchData] = useState<boolean>(true);
    const [isActiveSearch, setActiveSearch] = useState(false)
    const [data, setData] = useState<ShippingPartnerModel[]>([])
    const inputRef = useRef<any>();

    useMemo(async () => {
        if (isActiveDropdonw) {
            let res = await ShippingAPI.listShipping({
                page_size: 100
            });
            if (res.Status) {
                setData(res.Data.data);
            }
        }
    }, [isActiveDropdonw])


    useMemo(async () => {
        if (isActiveDropdonw) {
            onFetchData(true)
            let res = await ShippingAPI.listShipping({
                query: keyword,
                page_size: 100
            });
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

    const onSelectItem = (item?: ShippingPartnerModel) => {
        onSelect && onSelect(item)
    }

    const renderDropdown = () => {
        let dataTemp = data;
        if (excludeIds)
            dataTemp = dataTemp.filter(x => !excludeIds?.includes(x.id!))
        return <div className=" z-[999999] w-[400px] flex rounded-b flex-col max-h-[300px] bg-white border 
        shadow-lg shadow-cyan-500/50 relative"
        >
            <div className="overflow-y-auto h-[calc(100%-38px)] w-full">
                {dataTemp.map((item, index) =>
                    <button
                        onClick={() => onSelectItem(item)}
                        key={index}
                        className="w-full h-[40px] flex flex-row items-center border-b border-gray-100 space-x-2 px-2">
                        {item?.image_ids && item?.image_ids.length > 0 ?
                            <ImageView id={item.image_ids[0]} className="w-[66px] h-[22px]" />
                            :
                            <img className="w-[66px] h-[22px] border object-cover"
                                src="/images/logo.png"
                            />
                        }
                        <span className="text-lmd font-medium">{item.name}</span>
                    </button>
                )}
                <button
                    onClick={() => onSelectItem(undefined)}
                    className="w-full h-[40px] flex flex-row items-center border-b border-gray-100 space-x-2 px-2">
                    <span className=" py-1 px-1 text-lxs border font-normal rounded-sm">{t("dvvc_out")}</span>
                    <span className="text-lmd font-medium">{t("all_dvvc")}</span>
                </button>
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
        return (
            <div className="bg-gray-50 py-3">
                <div className="flex space-x-2 px-3">
                    <button className='w-full justify-between flex flex-row items-center'>
                        <div className="space-x-2 flex flex-row items-center">
                            {item?.image_ids && item?.image_ids.length > 0 ?
                                <ImageView id={item.image_ids[0]} className="w-[66px] h-[22px]" />
                                :
                                <img className="w-[66px] h-[22px] border object-cover"
                                    src="/images/logo.png"
                                />
                            }
                            <span className="text-lmd font-medium">{item?.name}</span>
                        </div>
                        <IconBase icon="arrowdown" size={"16px"} />
                    </button>
                </div>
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
                            <div className="bg-gray-50 py-3">
                                <div className="flex space-x-2 px-3">
                                    <button className='w-full justify-between flex flex-row items-center'>
                                        <div className="space-x-2 flex flex-row items-center">
                                            <span className=" py-1 px-1 text-lxs border font-normal rounded-sm">{t("dvvc_out")}</span>
                                            <span className="text-lmd font-medium">{t("all_dvvc")}</span>
                                        </div>
                                        <IconBase icon="arrowdown" size={"16px"} />
                                    </button>
                                </div>
                            </div>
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
                            placeholder={placeholder || t('search_shipping_partner') || ""}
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



