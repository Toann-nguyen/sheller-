import { Dropdown } from "antd";
import { IWarehouseAddress } from "core-model";
import { useCoreStores } from "core-store";
import { debounce } from "debounce";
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
    disabledButtonAdd?: boolean;
    excludeIds?: number[]
}
export const SelectWarehouseVariant3 = observer(({ excludeIds, placeholder, onSelect, disabledButtonAdd, isFirstSearch, onBlur }: IProps) => {
    const [t, i18n, ready] = useTranslation('common')
    const [isActiveDropdonw, setActiveDropdonw] = useState(false);
    const [keyword, setKeyword] = useState("");
    const [isActiveSearch, setActiveSearch] = useState(false)
    const inputRef = useRef<any>();
    const { cacheStore } = useCoreStores()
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

    const onSelectItem = (item: IWarehouseAddress) => {
        onSelect && onSelect(item)
        setActiveSearch(false)
        setActiveDropdonw(false)
    }

    const onOpenChange = (value) => {
        setActiveDropdonw(value)
        setActiveSearch(value)
    }
    const renderDropdown = () => {
        let warehouses = cacheStore.warehouses;
        if (excludeIds)
            warehouses = warehouses.filter(x => !excludeIds?.includes(x.id!))
        return <div id={"scrollableDiv1"} className=" z-[999999] w-[350px] flex rounded-b flex-col overflow-y-auto max-h-[300px] bg-white border 
        shadow-lg shadow-cyan-500/50"
        >
            {warehouses.filter(x => x.name?.toLocaleLowerCase().includes(keyword.toLocaleLowerCase().trim())).map((item, index) =>
                <div
                    onClick={() => onSelectItem(item)}
                    key={index} className="text-ellipsis items-center overflow-hidden flex-none w-full flex flex-row px-3 py-1 hover:bg-gray-100 space-x-1.5">
                    {item.image_ids && item.image_ids.length > 0 ?
                        <ImageView id={item.image_ids[0]} className="w-9 h-9" />
                        :
                        <img src={"/images/app/avatar-default.png"} className="w-9 h-9" />
                    }

                    <span className="line-clamp-1">{item.name}</span>
                </div>
            )}
        </div>
    }
    if (cacheStore.warehouses.filter(x => !excludeIds?.includes(x.id!)).length === 0)
        return null;
    return (
        <div className="relative w-full flex-col flex">
            <Dropdown
                overlayStyle={{ zIndex: 99999 }}
                placement='bottomLeft'
                trigger={['click']}
                dropdownRender={() => renderDropdown()}
                open={isActiveDropdonw}
                onOpenChange={onOpenChange}
            >
                {(!isActiveSearch && !disabledButtonAdd) ?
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
        </div >
    );
})

