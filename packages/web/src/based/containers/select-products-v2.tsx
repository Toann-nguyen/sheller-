import { Dropdown, Spin, Tooltip } from "antd";
import classNames from "classnames";
import { CURRENCY_MONEY } from "core-assets";
import { currencyFormat } from "core-common";
import { ListProductProvider } from "core-modules";
import { IProduct } from "core-server";
import { debounce } from "debounce";
import { observer } from "mobx-react";
import React, { useEffect, useMemo, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import InfiniteScroll from 'react-infinite-scroll-component';
import { Colors } from "web-assets";
import { IconBase, ImageView } from "web-components";
interface IProps {
    onSelect?: (item: IProduct) => void;
    isFirstSearch?: boolean;
    onBlur?: () => void;
    label?: string;
    excludeIds?: number[];
    children?: React.ReactNode;
}
export const SelectProductV2 = observer(({ children, onSelect, isFirstSearch, onBlur, label, excludeIds }: IProps) => {
    const [t, i18n, ready] = useTranslation('common')
    const [isActiveDropdonw, setActiveDropdonw] = useState(false);
    const [keyword, setKeyword] = useState();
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

    return (
        <div className="relative w-full flex-col flex">
            <Dropdown
                overlayStyle={{ zIndex: 99999 }}
                placement='bottomRight'
                trigger={['click']}
                dropdownRender={()=><SelectProduct
                    excludeIds={excludeIds}
                    keyword={keyword}
                    onSelect={onSelect} />}
                open={isActiveDropdonw}
                onOpenChange={(value) => setActiveDropdonw(value)}
            >
                {!isActiveDropdonw ?
                    <div>
                        {children ? children :
                            <button className="items-center flex" onClick={() => setActiveSearch(true)}>
                                <IconBase icon="add-outline" size={'12px'} color={Colors.blue[400]} />
                                <span className="text-blue-400">{label}</span>
                            </button>
                        }
                    </div>
                    :
                    <input
                        autoFocus
                        placeholder={t('choice') || ""}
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
                            setActiveDropdonw(true);
                        }}
                    />
                }
            </Dropdown>
        </div >
    );
})

interface ISelectProductProps {
    onSelect?: (item: IProduct) => void;
    keyword?: string;
    excludeIds?: number[]
}

const SelectProduct = observer(({ onSelect, keyword, excludeIds }: ISelectProductProps) => {
    const [t, i18n, ready] = useTranslation('common')
    let provider = useMemo(() => {
        let p = new ListProductProvider();
        p.pageSize = 100;
        return p;
    }, [])

    useEffect(() => {
        provider.refreshData();
    }, [])

    useEffect(() => {
        provider.setFilter({ ...provider.filter, query: keyword })
        provider.refreshData()
    }, [keyword])

    const onSelectItem = (item: IProduct) => {
        onSelect && onSelect(item)
    }

    const renderProduct = (item, index) => {
        if (excludeIds && excludeIds.includes(item.id)) return null;
        return <button
            onClick={() => onSelectItem(item)}
            key={index} className="text-ellipsis overflow-hidden w-full flex flex-row p-3 hover:bg-gray-100 space-x-1.5">

            {item.image_ids && item.image_ids.length > 0 ?
                <ImageView id={item.image_ids[0]} className="w-9 h-9" />
                :
                <img src={item.logo} className="w-9 h-9" />
            }
            <div className="flex flex-col w-full text-left">
                <Tooltip title={item.name} overlayClassName="text-xs">
                    <span className="line-clamp-1">{item.name}</span>
                </Tooltip>
                <div className="flex flex-row w-full justify-between">
                    <span className="text-xs">{item.sku}</span>
                    {item.price_settings && item.price_settings.length > 0 &&
                        <span className="text-xs">{currencyFormat(item.price_settings[0].price)} {CURRENCY_MONEY.VND}</span>
                    }

                </div>
            </div>
        </button>
    }

    return <div className="w-[300px] h-[300px] bg-white flex flex-col rounded-b  border shadow-lg shadow-cyan-500/50 ">
        <div id={"scrollableDiv1"} className="flex flex-col w-full overflow-y-auto">

            {provider.data.length > 0 &&
                <InfiniteScroll
                    dataLength={provider.data.length} //This is important field to render the next data
                    next={() => {
                        console.log('fetchmore1111')
                        provider.fetchMore()
                    }}
                    scrollThreshold={-50}
                    hasMore={provider.hasMore}
                    // refreshFunction={data_provider.refreshData}
                    loader={<div className="w-full items-center justify-center flex">
                        <Spin />
                    </div>}
                    scrollableTarget="scrollableDiv1"
                >
                    {provider.data.map((item, index) =>
                        renderProduct(item, index)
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