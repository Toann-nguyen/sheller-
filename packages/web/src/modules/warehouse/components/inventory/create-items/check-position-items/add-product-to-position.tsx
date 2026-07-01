import { Dropdown, Spin, Tooltip } from "antd";
import classNames from "classnames";
import { ListProductVariantOnlyProvider } from "core-modules";
import { IProduct } from "core-server";
import { debounce } from "debounce";
import { observer } from "mobx-react";
import { useEffect, useMemo, useRef, useState } from "react";
import Barcode from "react-barcode";
import { useTranslation } from "react-i18next";
import InfiniteScroll from 'react-infinite-scroll-component';
import { v4 as uuid4 } from "uuid";
import { Colors } from "web-assets";
import { IconBase, ImageView } from "web-components";
// import "./modal-choice-quick-products/modal-choice-quick-products.css";
interface IProps {
    onSelect: (value: IProduct) => void
    placeholder: string
}
export const AddProductToPosition = observer(({ onSelect, placeholder }: IProps) => {
    const [t, i18n, ready] = useTranslation('common')
    const [isActiveDropdonw, setActiveDropdonw] = useState(false);
    const [keyword, setKeyword] = useState();
    const inputRef = useRef<any>();
    const divRef = useRef<HTMLDivElement>(null)
    const [isActiveSearch, setActiveSearch] = useState(false)
    const onChangeKeyword = debounce((value) => {
        setKeyword(value)
    }, 500)

    const onSelectItem = (items: IProduct) => {
        onSelect && onSelect(items)
        setActiveDropdonw(false);
    }

    useEffect(() => {
        const handleKeyDown = (event) => {
            if (event.key === 'F1') {
                inputRef.current.focus();
                setActiveDropdonw(true);
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        window.eventEmiter.on("add_product", () => {
            inputRef.current.focus();
            setActiveDropdonw(true);
            divRef.current?.scrollIntoView({ block: 'center', behavior: 'smooth' });
        });
        return () => {
            window.removeEventListener('keydown', handleKeyDown);
            window.eventEmiter.off("add_product", () => {
                inputRef.current.focus();
                setActiveDropdonw(true);
                divRef.current?.scrollIntoView({ block: 'center', behavior: 'smooth' });
            });
        };
    }, []);

    return <div
        ref={divRef}
        onClick={(e) => e.stopPropagation()} className="flex flex-row justify-between px-3">
        <Dropdown
            overlayStyle={{ zIndex: 99999 }}
            placement='bottomLeft'
            trigger={['click']}
            dropdownRender={()=><SelectProduct
                keyword={keyword}
                onSelect={onSelectItem} />}
            open={isActiveDropdonw}
            onOpenChange={(value) => setActiveDropdonw(value)}
        >
            {!isActiveSearch ?
                <button className="h-6 items-center flex" onClick={() => setActiveSearch(true)}>
                    <IconBase icon="add-outline" size={'12px'} color={Colors.blue[400]} />
                    <span className="text-blue-400 text-lxs">{t('add_product')}</span>
                </button>
                :
                <input
                    autoFocus
                    onBlur={() => setActiveSearch(false)}
                    placeholder={placeholder || t('choice') || ""}
                    ref={inputRef}
                    onChange={(e) => {
                        onChangeKeyword(e.target.value)
                        e.stopPropagation();
                    }}
                    className={`focus:outline-none w-[500px] bg-transparent focus:border-blue-400
                    text-black text-md
                    border-b-[1px] border-gray-100
                    h-6 hover:none`
                    }
                    onFocus={() => {
                        setActiveDropdonw(true);
                    }}
                />
            }
        </Dropdown>
    </div>
})

interface ISelectProductProps {
    onSelect?: (item: IProduct) => void;
    keyword?: string;
}

const SelectProduct = observer(({ onSelect, keyword }: ISelectProductProps) => {
    const [t, i18n, ready] = useTranslation('common')

    const srcollId = useMemo(() => {
        return uuid4()
    }, [])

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

    return <div onClick={(e) => e.stopPropagation()} className="w-[700px] h-[300px] bg-white flex flex-col rounded-b  border shadow-lg shadow-cyan-500/50 ">
        <div id={srcollId} className="flex flex-col w-full overflow-y-auto">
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
                    scrollableTarget={srcollId}
                >
                    {provider.data.map((item, index) =>
                        <button
                            onClick={() => onSelectItem(item)}
                            key={index}
                            className="text-ellipsis h-[64px] overflow-hidden w-full justify-between flex flex-row px-3 py-2 hover:bg-gray-100 border-b-[1px] border-gray-100">
                            <div className="flex flex-row space-x-1.5">
                                <ImageView className="w-[72px] h-[40px]" id={item.image_ids && item?.image_ids[0]} />
                                <div className="flex flex-col text-left">
                                    <Tooltip title={"none"} overlayClassName="text-xs">
                                        <span className="text-lmd font-medium text-black line-clamp-1">{item.name}</span>
                                    </Tooltip>
                                    <span className="text-lxs">SKU: {item.sku}</span>
                                    <span className="text-lxs">{t('barcode')}: {item.barcode}</span>
                                </div>
                            </div>
                            <div className="min-w-[165px] h-full flex flex-col items-center">
                                <Barcode value={item.barcode} width={0.8} height={44} displayValue={false} margin={0} marginLeft={undefined} marginRight={undefined} />
                                <span className="text-lsm font-normal">{item.barcode}</span>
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