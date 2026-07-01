import { Dropdown } from "antd";
import { Country } from "core-modules";
import { debounce } from "debounce";
import { observer } from "mobx-react";
import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { IconBase } from "web-components";


interface IProps {
    onSelect: (item?: Country) => void;
    isFirstSearch?: boolean;
    onBlur?: () => void;
    placeholder?: string;
    excludeIds?: number[];
    label?: string;
    item?: Country;
    disabled?: boolean;
}
export const SelectContry = observer(({ excludeIds, placeholder, label, onSelect, isFirstSearch, onBlur, item, disabled }: IProps) => {
    const [t, i18n, ready] = useTranslation('common')
    const [isActiveDropdonw, setActiveDropdonw] = useState(false);
    const [keyword, setKeyword] = useState("");
    const [isActiveSearch, setActiveSearch] = useState(false)
    const inputRef = useRef<any>();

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

    const onSelectItem = (item: Country) => {
        onSelect && onSelect(item)
    }

    const country = [
        { id: 1, name: "Việt Nam" },
        { id: 2, name: "Trung quốc" },
        { id: 3, name: "Hàn quốc" },
        { id: 4, name: "Ấn độ " },
        { id: 5, name: "Đài loan" },
        { id: 6, name: "Thái Lan" },
        { id: 7, name: "Lào" },
    ]

    const renderDropdown = () => {
        let countryDropDown = country
        if (excludeIds)
            countryDropDown = country.filter(x => !excludeIds?.includes(x.id!))
        return <div id={"scrollableDiv1"} className=" z-[999999] w-full flex rounded-b flex-col overflow-y-auto max-h-[300px] bg-white border 
        shadow-lg shadow-cyan-500/50"
        >
            {country.filter(x => x.name?.toLocaleLowerCase().includes(keyword.toLocaleLowerCase().trim())).map((item, index) =>
                <button
                    onClick={() => onSelectItem(item)}
                    key={index + Math.random()} className="text-ellipsis items-center overflow-hidden flex-none w-full flex flex-row px-3 py-1 hover:bg-gray-100 space-x-1.5">
                    <div className="flex flex-col items-start">
                        <span className="text-lxs">{item.name}</span>
                    </div>
                </button>
            )}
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
                        {item ? (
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
                            <button className="w-full flex flex-row items-center justify-between py-[2px] border-b-[1px] border-gray-100">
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



