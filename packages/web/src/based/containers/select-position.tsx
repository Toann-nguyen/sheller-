import { Dropdown } from "antd";
import { IWarehouseAddress } from "core-model";
import { WarehouseAPI } from "core-server";
import { observer } from "mobx-react";
import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { IconBase } from "web-components";
interface IProps {
    onSelect?: (item: IWarehouseAddress) => void;
    isFirstSearch?: boolean;
    onBlur?: () => void;
    placeholder?: string;
    label?: string;
    disabled?: boolean;
    object_id?: number;
    object_type?: "warehouse" | "pose"
    item?: any;
}
export const SelectPositionContainer = observer(({ object_type, object_id, placeholder, item, label, onSelect, isFirstSearch, onBlur, disabled, }: IProps) => {
    const [t, i18n, ready] = useTranslation('common')
    const [isActiveDropdonw, setActiveDropdonw] = useState(false);
    const [keyword, setKeyword] = useState("");
    const [isActiveSearch, setActiveSearch] = useState(false)
    const inputRef = useRef<any>();
    const [data, setData] = useState<any[]>([])

    useEffect(() => {
        WarehouseAPI.getPositionInStoreOrWarehouse({ object_id, object_type, page_size: 100, is_active: 1 }).then((res) => {
            if (res.Status) {
                setData(res.Data.data)
            } else {
                setData([])
            }
        })
    }, [object_id, object_type])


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
        let warehousesTemp = data;
        if (keyword) {
            warehousesTemp = warehousesTemp.filter(x => x.name?.toLocaleLowerCase()?.includes(keyword?.toLocaleLowerCase().trim()))
        }
        return <div id={"scrollableDiv1"} className=" z-[999999] w-full flex rounded-b flex-col overflow-y-auto max-h-[300px] bg-white border 
        shadow-lg shadow-cyan-500/50"
        >
            {warehousesTemp.map((item, index) =>
                <button
                    onClick={() => onSelectItem(item)}
                    key={index} className="text-ellipsis items-center overflow-hidden flex-none w-full flex flex-row px-3 py-1 hover:bg-gray-100 space-x-1.5">
                    <span className="line-clamp-1">{item.name}</span>
                </button>
            )}
            {warehousesTemp.length === 0 &&
                <div className="h-[200px] text-gray-500 flex flex-col w-full justify-center items-center">
                    <span>{t("data_not_found")}</span>
                </div>
            }
        </div>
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
                    setActiveDropdonw(value)
                    if (value) setActiveSearch(true)
                }}
            >
                {(!isActiveSearch) ? (
                    <div className="w-full">
                        {item && item.name ? (
                            <div className="w-full group2 flex flex-row items-center space-x-2">
                                <span className="text-md font-normal text-black">{item.name}</span>
                                {!disabled &&
                                    <button
                                        onClick={() => {
                                            setActiveSearch(true)
                                            setTimeout(() => {
                                                inputRef.current?.focus()
                                            }, 200)
                                        }}
                                        className='group2-hover:visible group2-hover:text-baseGray-60 group2-focus-within:visible invisible '
                                    >
                                        <IconBase icon='edit-outline' color={Colors.gray[800]} size={"16px"} />
                                    </button>
                                }
                            </div>
                        ) : (
                            <button className="w-full flex flex-row items-center justify-between border-b-[1px] border-gray-100 py-[2px]">
                                <span className="text-lmd font-normal text-gray-500">{label}</span>
                                <IconBase icon="arrowdown" size={"16px"} color={Colors.gray[500]} />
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
                    border-b-[1px] border-blue-600 w-full hover:none`}
                        onFocus={() => {
                            setActiveDropdonw(true);
                        }}
                    />
                }
            </Dropdown>
        </div >
    );
})



