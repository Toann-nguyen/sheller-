import { Dropdown, Spin, Tooltip } from "antd";
import classNames from "classnames";
import { ListProductProvider } from "core-modules";
import { IProduct } from "core-server";
import { debounce } from "debounce";
import { observer } from "mobx-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import InfiniteScroll from 'react-infinite-scroll-component';
import { Colors } from "web-assets";
import { IconBase } from "web-components";
interface IProps {
    onSelect?: (item: IProduct) => void;
    isFirstSearch?: boolean;
    onBlur?: () => void;
    label?: string;
}
export const SelectProductPromotionContainer = observer(({ onSelect, isFirstSearch, onBlur, label }: IProps) => {
    const [t, i18n, ready] = useTranslation('promotion')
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
                    keyword={keyword}
                    onSelect={onSelect} />}
                open={isActiveDropdonw}
                onOpenChange={(value) => setActiveDropdonw(value)}
            >
                {!isActiveSearch ?
                    <button className="items-center flex" onClick={() => setActiveSearch(true)}>
                        {/* <IconBase icon="add-outline" size={'12px'} color={Colors.blue[400]} /> */}
                        <div className="border-b-[1px] w-[500px] border-gray-300  flex flex-row items-center space-x-2">
                            <IconBase icon="search-outline" size={16}  color={Colors.gray[500]}/>
                            <input
                                // autoFocus
                                placeholder={t('search_product_scan')!}
                                ref={inputRef}
                                // onBlur={onBlurChange}
                                onChange={(e) => {
                                    onChangeKeyword(e.target.value);
                                    e.stopPropagation();
                                }}
                                className={`focus:outline-none bg-transparent focus:ring-2 
                    focus:ring-transparent text-black text-md
                    h-6 w-full hover:none`}
                            // onFocus={() => {
                            //     setActiveDropdonw(true);
                            // }}
                            />
                        </div>
                        <span className="text-blue-400">{label}</span>
                    </button>
                    : <div className="border-b-[1px] w-[500px] border-gray-300 flex flex-row items-center space-x-2">
                        <IconBase icon="search-outline" size={16}  color={Colors.gray[500]}/>
                        <input
                            // autoFocus
                            placeholder={t('search_product_scan')!}
                            ref={inputRef}
                            // onBlur={onBlurChange}
                            onChange={(e) => {
                                onChangeKeyword(e.target.value);
                                e.stopPropagation();
                            }}
                            className={`focus:outline-none bg-transparent focus:ring-2 
            focus:ring-transparent text-black text-md
            h-6 w-full hover:none`}
                            onFocus={() => {
                                setActiveDropdonw(true);
                            }}
                        />
                    </div>
                }
            </Dropdown>
        </div >
    );
})

interface ISelectProductProps {
    onSelect?: (item: IProduct) => void;
    keyword?: string;
}

const SelectProduct = observer(({ onSelect, keyword }: ISelectProductProps) => {

    let provider = useMemo(() => {
        let p = new ListProductProvider();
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

    return <div onClick={(e) => e.stopPropagation()} className="w-[700px] h-[300px] bg-white flex flex-col rounded-b  border shadow-lg shadow-cyan-500/50 ">
        <div id={"scrollableComboToolbar"} className="flex flex-col w-full overflow-y-auto">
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
                    scrollableTarget="scrollableComboToolbar"
                >
                    {provider.data.map((item, index) =>
                        <div
                            onClick={() => onSelectItem(item)}
                            key={index} className="text-ellipsis overflow-hidden justify-between w-full flex px-3 py-2 hover:bg-gray-100 space-x-1.5 border-b border-gray-100">
                            <div className="flex space-x-2 items-center">
                                <img src={item.logo} className="w-20 h-12 object-cover" />
                                <div>
                                    <Tooltip title={item.name} overlayClassName="text-xs">
                                        <span className="text-lmd font-medium text-black line-clamp-1">{item.name}</span>
                                    </Tooltip>
                                    <span className="text-lxs block">SKU: {item.sku}</span>
                                </div>

                            </div>
                        </div>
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