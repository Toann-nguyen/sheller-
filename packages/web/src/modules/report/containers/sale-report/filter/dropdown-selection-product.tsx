import { Dropdown, Spin } from "antd";
import classNames from "classnames";
import { ListProductVariantOnlyProvider } from "core-modules";
import { IProduct } from "core-server";
import { debounce } from "debounce";
import { observer } from "mobx-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import InfiniteScroll from 'react-infinite-scroll-component';
import { Colors } from "web-assets";
import { IconBase, ImageView } from "web-components";
// import "./modal-choice-quick-products/modal-choice-quick-products.css";
interface IProps {
    onSelect?: (item: IProduct) => void;
    isFirstSearch?: boolean;
    onBlur?: () => void;
    placeholder?: string;
    disabledButtonAdd?: boolean;
    excludeIds?: number[]
}
export const DropDownSelectProduct = observer(({ onSelect, isFirstSearch, onBlur, placeholder, disabledButtonAdd, excludeIds }: IProps) => {
    const [t, i18n, ready] = useTranslation('common')
    const [isActiveDropdonw, setActiveDropdonw] = useState(false);
    const [keyword, setKeyword] = useState();
    const [isActiveSearch, setActiveSearch] = useState(false)
    const inputRef = useRef<any>();
    const divRef = useRef<HTMLDivElement>(null)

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

    const onSelectItem = (item: IProduct) => {
        onSelect && onSelect(item)
        setActiveSearch(false)
        setActiveDropdonw(false)
    }

    const onOpenChange = (value) => {
        setActiveDropdonw(value)
        setActiveSearch(value)
    }

    return (
        <div className="relative w-full flex-col flex">
            <Dropdown
                overlayStyle={{ zIndex: 99999 }}
                placement='bottomLeft'
                trigger={['click']}
                dropdownRender={() =>
                    <SelectProduct
                        onSelect={onSelectItem}
                        keyword={keyword}
                    />
                }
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
    )

})

interface ISelectProductProps {
    onSelect?: (item: IProduct) => void;
    keyword?: string;
}

const SelectProduct = observer(({ onSelect, keyword }: ISelectProductProps) => {
    const [t, i18n, ready] = useTranslation('common')

    let provider = useMemo(() => {
        let p = new ListProductVariantOnlyProvider();
        p.pageSize = 5;
        return p;
    }, [])

    useEffect(() => {
        provider.refreshData();
    }, [])

    useEffect(() => {
        provider.setFilter({ query: keyword })
        provider.refreshData()
    }, [keyword])

    const onSelectItem = (item: IProduct) => {
        onSelect && onSelect(item)
    }

    return <div onClick={(e) => e.stopPropagation()} className="w-[400px] h-[300px] bg-white flex flex-col rounded-b  border shadow-lg shadow-cyan-500/50 ">
        <div id={"product-fix-other-scroll"} className="flex flex-col w-full overflow-y-auto">
            {provider.data.length > 0 &&
                <InfiniteScroll
                    dataLength={provider.data.length} //This is important field to render the next data
                    next={() => {
                        provider.fetchMore()
                    }}
                    scrollThreshold={-50}
                    hasMore={provider.hasMore}
                    // refreshFunction={data_provider.refreshData}
                    loader={<div className="w-full items-center justify-center flex">
                        <Spin />
                    </div>}
                    scrollableTarget="product-fix-other-scroll"
                >
                    {provider.data.map((item, index) =>
                        <button
                            onClick={() => onSelectItem(item)}
                            key={index} className="text-ellipsis overflow-hidden w-full flex flex-row px-3 py-2 hover:bg-gray-100 space-x-1.5 border-b-[1px] border-gray-100">
                            {item?.image_ids && item?.image_ids.length > 0 ?
                                <ImageView id={item.image_ids[0]} className="w-16 h-9" />
                                :
                                <img className="w-16 h-9 border object-cover"
                                    src="/images/logo.png"
                                />
                            }
                            <div className="flex flex-col w-full text-left space-y-1">
                                <span className="text-lmd font-medium text-black line-clamp-1">{item.name}</span>
                                <span className="text-lxs">{item.sku}</span>
                                <span className="text-lxs">{t('barcode')}: {item.barcode}</span>
                            </div>
                        </button>
                    )}
                </InfiniteScroll>
            }
            {provider.isFetchData &&
                <div className={classNames("w-full items-center justify-center flex ", { "h-[300px]": provider.data.length === 0 })}>
                    <Spin />
                </div>
            }
        </div>
    </div>
})