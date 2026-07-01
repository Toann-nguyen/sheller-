
import { Dropdown, Spin } from "antd";
import { IUser, ShippingPartnerModel } from "core-model";
import { ShippingAPI } from "core-server";
import { debounce } from "debounce";
import { observer } from "mobx-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { IconBase, ImageView } from "web-components";
import { Colors } from "../assets/colors";
interface IProps {
    onSelect?: (item: ShippingPartnerModel) => void;
    isFirstSearch?: boolean;
    onBlur?: () => void;
    placeholder?: string;
    excludeIds?: number[];
    label?: string;
    id?: number;
    value?: ShippingPartnerModel
    disabled?: boolean;
}
export const SelectShippingPartnerVarient1 = observer(({ excludeIds, placeholder, label, onSelect, isFirstSearch, onBlur, id, disabled, value }: IProps) => {
    const [t, i18n, ready] = useTranslation('common')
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

    const onSelectItem = (item: IUser) => {
        onSelect && onSelect(item)
    }

    const renderDropdown = () => {
        let dataTemp = data;
        if (excludeIds)
            dataTemp = dataTemp.filter(x => !excludeIds?.includes(x.id!))
        // if (keyword) {
        //     dataTemp = dataTemp.filter(x => x.name?.toLocaleLowerCase()?.includes(keyword?.toLocaleLowerCase().trim()))
        // }

        return <div className=" z-[999999] w-[402px] flex rounded-b flex-col max-h-[300px] bg-white border 
        shadow-lg shadow-cyan-500/50 relative"
        >
            <div className="overflow-y-auto h-[calc(100%-38px)] w-full">
                {dataTemp.map((item, index) =>
                    <button
                        onClick={() => onSelectItem(item)}
                        key={index} className="text-ellipsis items-center border-b-[1px] overflow-hidden flex-none w-full flex flex-row px-3 py-1 hover:bg-gray-100 space-x-1.5">
                        <div className="flex flex-row space-x-1">
                            {item?.image_ids && item?.image_ids.length > 0 ?
                                <ImageView id={item.image_ids[0]} className="w-16 h-9" />
                                :
                                <img className="w-16 h-9 border object-cover"
                                    src="/images/logo.png"
                                />
                            }
                            <div className="flex flex-col items-start">
                                <div className="text-left">
                                    <span className="font-medium">{item.owner_name} ({item.name})</span>
                                </div>
                                <div className="flex flex-row space-x-1">
                                    <span className="text-lxs">{t("provider")}: {item.contact_name}</span>
                                    <span className="text-lxs"> - {item?.phone_number || "67A-trương định, hà nội"}</span>
                                </div>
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
                    {item?.image_ids && item?.image_ids.length > 0 ?
                        <ImageView id={item.image_ids[0]} className="w-16 h-9" />
                        :
                        <img className="w-16 h-9 border object-cover"
                            src="/images/logo.png"
                        />
                    }
                    <div className="flex flex-col">
                        <span className="font-medium text-lmd">{item?.owner_name}</span>
                        <span className="">{item?.name}</span>
                    </div>
                </div>
                <span className="font-normal text-lmd">{t("provider")}/{t("shipper")}: {item?.contact_name} - {item?.phone_number}</span>
                <span className="font-normal text-lmd">{t("email")}: {item?.email}</span>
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
                    {t("select_other_shipping_partner")}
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



