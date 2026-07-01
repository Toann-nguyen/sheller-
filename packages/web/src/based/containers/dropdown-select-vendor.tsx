import { Dropdown, Spin } from "antd";
import { VendorModel } from "core-model";
import { ProductAPI } from "core-server";
import { debounce } from "debounce";
import { observer } from "mobx-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { IconBase } from "../components/common";
import { ImageView } from "../components/custom";

interface IProps {
    disabled?: boolean
    onSelect?: (item: VendorModel) => void;
    clear?: () => void;
    isFirstSearch?: boolean;
    onBlur?: () => void;
    placeholder?: string;
    excludeIds?: number[]
}
export const DropdownSelectVendor = observer(({ clear, disabled, placeholder, onSelect, onBlur, isFirstSearch }: IProps) => {
    const [isActiveDropdonw, setActiveDropdonw] = useState(false);
    const [isFetchData, onFetchData] = useState<boolean>(true);
    const [t] = useTranslation("common");
    const [data, setData] = useState<VendorModel[]>([])
    const [keyword, setKeyword] = useState();
    const [isActiveSearch, setActiveSearch] = useState(false)
    const inputRef = useRef<any>();

    useMemo(async () => {
        onFetchData(true)
        let res = await ProductAPI.getVendorLists({
            query: keyword ? keyword : ""
        });
        setTimeout(() => {
            onFetchData(false)
        }, 1000)
        if (res.Status) {
            setData(res.Data.data);
        }
    }, [keyword])

    useEffect(() => {
        setTimeout(() => {
            inputRef.current.focus();
        }, 300)
    }, [])

    useEffect(() => {
        if (isFirstSearch) {
            setActiveDropdonw(true)
            setActiveSearch(isFirstSearch);
        }

    }, [isFirstSearch])

    const onChangeKeyword = debounce((value) => {
        setKeyword(value)
    }, 500)

    const onBlurChange = () => {
        setTimeout(() => {
            setActiveSearch(false)
            setActiveDropdonw(false)
            onBlur && onBlur()
        }, 500)
    }

    const onSelectItem = (item: VendorModel) => {
        onSelect && onSelect(item)
        setActiveSearch(false)
        setActiveDropdonw(false)
    }

    const onOpenChange = (value) => {
        setActiveDropdonw(value)
        setActiveSearch(value)
    }

    const renderDropdown = () => {
        let vendors = data
        return <div id={"scrollableDiv1"} className=" z-[999999] w-[600px] h-[288px] flex rounded-b flex-col overflow-y-auto bg-white border 
        shadow-lg shadow-cyan-500/50"
        >
            {vendors.length > 0 && vendors.map((item, index) =>
                <button
                    key={index}
                    onClick={() => {
                        onSelectItem(item)
                    }}
                    className="w-full h-[72px] flex flex-row px-3 py-2 space-x-2 hover:bg-gray-100 border-b border-gray-100"
                >
                    <div className='w-[91px] h-[52px] flex-none bg-gray-50 border border-gray-200 flex flex-row justify-center items-center'>
                        {item?.image_ids && item?.image_ids.length > 0 ?
                            <ImageView id={item.image_ids[0]} className="w-full h-full object-cover" />
                            :
                            <img className="w-full h-full"
                                src="/images/logo.png"
                            />
                        }
                    </div>
                    <div className='w-full flex flex-col items-start'>
                        <span className="text-lmd font-medium mb-1 text-left">{item.name}</span>
                        <span className="text-lmd text-left">{item.address} {item.ward} {item.district} {item.province}</span>
                    </div>
                </button>
            )}
            {
                vendors.length == 0 && isFetchData &&
                <div className="flex flex-col items-center justify-center w-full h-full">
                    <Spin />
                </div>
            }
            {
                vendors.length == 0 && !isFetchData &&
                <div className="flex flex-col items-center justify-center w-full h-full">
                    <span>{t("data_not_found")}</span>
                </div>
            }
        </div >
    }

    return <div className="relative  flex-col flex text-start">
        <Dropdown
            disabled={disabled}
            overlayStyle={{ zIndex: 99999 }}
            placement='bottomRight'
            trigger={['click']}
            dropdownRender={() => renderDropdown()}
            open={isActiveDropdonw}
            onOpenChange={(value) => {
                setActiveDropdonw(value)
            }}
        >
            {(!isActiveSearch) ?
                <button className="items-center flex" onClick={() => setActiveSearch(true)}>
                    <IconBase icon="add-outline" size={'12px'} color={Colors.blue[400]} />
                    <span className="text-blue-400">{t('add')}</span>
                </button>
                :
                <input
                    autoFocus
                    placeholder={placeholder || t('choice') || ""}
                    ref={inputRef}
                    onBlur={onBlurChange}
                    onChange={(e) => {
                        onChangeKeyword(e.target.value)
                    }}
                    className={`focus:outline-none bg-transparent focus:ring-2 
                focus:ring-transparent text-black text-md
                border-b-[1px] border-gray-100
                h-6 w-full hover:none`}
                    onFocus={() => {
                        // setActiveDropdonw(true);
                    }}
                />
            }
        </Dropdown>
    </div>

})