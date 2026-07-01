import { Dropdown, Spin } from "antd";
import { IWarehouseAddress } from "core-model";
import { WarehouseAPI } from "core-server";
import { observer } from "mobx-react";
import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { IconBase, ImageView } from "web-components";
interface IProps {
    onSelect?: (item: IWarehouseAddress) => void;
    isFirstSearch?: boolean;
    onBlur?: () => void;
    placeholder?: string;
    excludeIds?: number;
    label?: string;
    id?: number;
    value?: IWarehouseAddress
    disabled?: boolean;
    child?: React.ReactNode;
}
export const SelectWarehouseV2Container = observer(({ id, child, placeholder, label, onSelect, isFirstSearch, onBlur, disabled, excludeIds, value }: IProps) => {
    const [t, i18n, ready] = useTranslation('common')
    const [isActiveDropdonw, setActiveDropdonw] = useState(false);
    const [keyword, setKeyword] = useState("");
    const [isActiveSearch, setActiveSearch] = useState(false)
    const inputRef = useRef<any>();
    const [warehouses, setWarehouses] = useState<IWarehouseAddress[]>([])

    useEffect(() => {
        WarehouseAPI.getWarehouses({ page_size: 100, is_active: 1 }).then((res) => {
            if (res.Status) {
                setWarehouses(res.Data.data)
            }
        })
    }, [])

    useEffect(() => {
        if (isFirstSearch)
            setActiveSearch(isFirstSearch);
    }, [isFirstSearch])

    const onChangeKeyword = (value) => {
        setKeyword(value)
    }

    const onBlurChange = () => {
        setTimeout(() => {
            setActiveSearch(false)
            setActiveDropdonw(false)
            onBlur && onBlur()
        }, 300)
    }

    const onSelectItem = (item) => {
        onSelect && onSelect(item)
    }

    const renderDropdown = () => {
        let warehousesTemp = warehouses.filter(el => el.id !== excludeIds);
        if (keyword) {
            warehousesTemp = warehousesTemp.filter(x => x.name?.toLocaleLowerCase()?.includes(keyword?.toLocaleLowerCase().trim()))
        }
        return <div id={"scrollableDiv1"} className=" z-[999999] w-[100%] flex rounded-b flex-col overflow-y-auto max-h-[300px] bg-white border 
        shadow-lg shadow-cyan-500/50"
        >
            {warehousesTemp.map((item, index) =>
                <button
                    onClick={() => onSelectItem(item)}
                    key={index} className="text-ellipsis items-center overflow-hidden flex-none w-[100%] flex flex-row px-3 py-1 hover:bg-gray-100 space-x-1.5">
                    {item?.image_ids && item?.image_ids?.length > 0 ?
                        <ImageView id={item.image_ids[0]} className="w-12 h-12" />
                        :
                        <div className="w-12 h-12 flex justify-center items-center">
                            <IconBase icon="storehouse" size={34} color={Colors.gray[700]} />
                        </div>
                    }
                    <div className="flex flex-col items-start w-[100%]">
                        <span className="line-clamp-1 font-medium">{item.name}</span>
                        <span className="line-clamp-1">{item.address}, {item.ward?.name}, {item.district?.name}, {item.province?.name}</span>
                    </div>
                </button>
            )}
            {warehousesTemp.length == 0 && !keyword &&
                <div className="flex flex-col items-center justify-center w-full h-[300px]">
                    <Spin />
                </div>
            }
            {warehousesTemp.length == 0 && keyword != "" &&
                <div className="flex flex-col items-center justify-center w-full h-[300px]">
                    <span>{t("data_not_found")}</span>
                </div>
            }
        </div>
    }

    const renderView = () => {
        let item = value
        if (!value) {
            item = warehouses.find(x => x.id === id);
        }
        return <div onClick={(e) => e.stopPropagation()} className="w-full group2 flex flex-col items-start">
            <span className="text-gray-500">{label}:</span>
            <div className="flex flex-col items-start">
                <span className="line-clamp-1 text-black font-medium">{item?.name}</span>
                <span className="line-clamp-1 text-xs">{item?.address}, {item?.ward?.name}, {item?.district?.name}, {item?.province?.name}</span>
            </div>
            {child && child}
            {!disabled &&
                <button
                    onClick={() => {
                        setActiveSearch(true)
                        setTimeout(() => {
                            inputRef.current?.focus()
                        }, 200)
                    }}
                >
                    <span className="text-blue-400 underline">{t("select_more_warehouse")}</span>
                </button>
            }
        </div>
    }

    return (
        <div className="relative w-[100%] flex-col flex">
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
                        ) : (
                            <button className="flex flex-row items-center space-x-1 justify-between bg-white px-3 py-2 rounded border">
                                <IconBase icon="storehouse" size={16} color={Colors.black} />
                                <span className="text-black">{label}</span>
                            </button>
                        )}
                    </div>
                )
                    :
                    <input
                        autoFocus
                        placeholder={placeholder || t('choice') || ""}
                        ref={inputRef}
                        onBlur={onBlurChange}
                        onChange={(e) => {
                            onChangeKeyword(e.target.value)
                        }}
                        className={`focus:outline-none bg-transparent text-black text-md
                    border-b-[1px] border-gray-100 w-full hover:none`}
                        onFocus={() => {
                            setActiveDropdonw(true);
                        }}
                    />
                }
            </Dropdown>
        </div >
    );
})



