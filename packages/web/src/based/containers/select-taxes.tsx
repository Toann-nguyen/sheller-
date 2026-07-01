import { Dropdown, Spin } from "antd";
import { ITax, ProductAPI } from "core-server";
import { debounce } from "debounce";
import { observer } from "mobx-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { IconBase } from "web-components";
interface IProps {
    onSelect?: (item: ITax) => void;
    isFirstSearch?: boolean;
    onBlur?: () => void;
    placeholder?: string;
    excludeIds?: number[];
    label?: string;
}
export const SelectTaxesContainer = observer(({ excludeIds, placeholder, label, onSelect, isFirstSearch, onBlur }: IProps) => {
    const [t, i18n, ready] = useTranslation('common')
    const [isActiveDropdonw, setActiveDropdonw] = useState(false);
    const [keyword, setKeyword] = useState("");
    const [isActiveSearch, setActiveSearch] = useState(false)
    const inputRef = useRef<any>();
    const [fetching, setFetching] = useState(false)
    const [taxes, setTaxes] = useState<ITax[]>([])

    useMemo(async () => {
        if (isActiveDropdonw) {
            if (taxes.length == 0) {
                setFetching(true)
                let resApi = await ProductAPI.getTaxes({ query: keyword })
                if (resApi.Status) {
                    setTaxes(resApi.Data.data)
                }
                setFetching(false)
            }
            if (taxes.length > 0) return
        }
    }, [isActiveDropdonw, keyword])

    useEffect(() => {
        if (taxes.length > 0) {
            ProductAPI.getTaxes({ query: keyword }).then((res) => {
                if (res.Status) {
                    setTaxes(res.Data.data)
                }
            })
        }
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
            setKeyword("")
            onBlur && onBlur()
        }, 300)
    }

    const onSelectItem = (item: ITax) => {
        onSelect && onSelect(item)
    }

    const renderDropdown = () => {
        let taxesTemp = taxes;
        if (excludeIds)
            taxesTemp = taxesTemp.filter(x => !excludeIds?.includes(x.id!))
        return <div id={"scrollableDiv1"} className=" z-[999999] w-full flex rounded-b flex-col overflow-y-auto max-h-[300px] bg-white border 
        shadow-lg shadow-cyan-500/50"
        >
            {!fetching && taxesTemp.map((item, index) =>
                <button
                    onClick={() => onSelectItem(item)}
                    key={index} className="text-ellipsis items-center overflow-hidden flex-none w-full flex flex-row px-3 py-1 hover:bg-gray-100">
                    <span className="line-clamp-1">{item.name} {item.rate}</span>
                </button>
            )}
            {fetching &&
                <div className="flex flex-col justify-center items-center h-[200px]">
                    <Spin />
                </div>
            }
            {taxesTemp.length == 0 && !fetching &&
                <div className="flex flex-col justify-center items-center h-[200px]">
                    <span>{t('data_not_found') || ''}</span>
                </div>
            }
        </div>

    }
    return (
        <div className="relative w-full flex-col flex">
            <Dropdown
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
                    <button className="w-full flex flex-row items-center justify-between border-b-[1px] border-gray-100 py-[2px]">
                        <span className="text-lmd font-normal text-gray-500">{label || ''}</span>
                        <IconBase icon="arrowdown" size={"16px"} color={Colors.gray[500]} />
                    </button>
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



