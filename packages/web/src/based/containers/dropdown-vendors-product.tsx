import { Dropdown } from "antd";
import { VendorModel } from "core-model";
import { ListVendorProvider } from "core-modules";
import { debounce } from "debounce";
import { observer } from "mobx-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { IconBase } from "web-components";

interface IProps {
    onSelect?: (item: VendorModel) => void;
    isFirstSearch?: boolean;
    onBlur?: () => void;
    placeholder?: string;
    excludeIds?: number[];
    label?: string;
    item?: VendorModel;
    disabled?: boolean;

}
export const SelectVendorsProductContainer = observer(({ placeholder, label, onSelect, isFirstSearch, onBlur, item, disabled }: IProps) => {
    const [t, i18n, ready] = useTranslation('common')
    const [isActiveDropdonw, setActiveDropdonw] = useState(false);
    const [keyword, setKeyword] = useState("");
    const [isActiveSearch, setActiveSearch] = useState(false)
    const inputRef = useRef<any>();
    let provider = useMemo(() => {
        let p = new ListVendorProvider()
        p.setFilter({ pageSize: 1000 });
        return p;
    }, [])

    useEffect(() => {
        if (keyword) {
            provider.filter.query = keyword;
        }
        provider.refreshData();
    }, [keyword])

    useEffect(() => {
        if (isFirstSearch)
            setActiveSearch(isFirstSearch);
    }, [isFirstSearch])

    const onChangeKeyword = debounce((value) => {
        setKeyword(value)
    }, 500)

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
        return <div id={"scrollableDiv1"} className=" z-[999999] w-full flex rounded-b flex-col max-h-[300px] bg-white border 
        shadow-lg shadow-cyan-500/50"
        >
            <div className="w-full h-full overflow-y-auto">
                {provider.data.map((item, index) =>
                    <button
                        onClick={() => onSelectItem(item)}
                        key={index} className="text-ellipsis overflow-hidden flex-none w-full flex flex-col px-3 py-1 hover:bg-gray-100
                border-b-[1px] border-gray-100">
                        <span className="text-md font-normal text-black">{item?.name}</span>
                    </button>
                )}
            </div>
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
                        {(item && item.id) ? (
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
                                <span className="text-lmd font-normal text-gray-500">{label || ''}</span>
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



