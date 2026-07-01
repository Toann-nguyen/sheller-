import { Dropdown, Spin, Tooltip } from "antd";
import { ListProductVariantOnlyProvider } from "core-modules";
import { IProduct } from "core-server";
import { debounce } from "debounce";
import { observer } from "mobx-react";
import { useEffect, useMemo, useRef, useState } from "react";
import Barcode from "react-barcode";
import { useTranslation } from "react-i18next";
import InfiniteScroll from "react-infinite-scroll-component";
import { Colors } from "web-assets";
import { IconBase, ImageView } from "web-components";
interface IProps {
    onSelect?: (item: IProduct[]) => void;
    onBlur?: () => void;
    placeholder?: any;
}
export const AddProductToBill = observer(({ onSelect, onBlur, placeholder }: IProps) => {
    const [t, i18n, ready] = useTranslation('inventory', { keyPrefix: 'create_inventory' });
    const [isActiveDropdonw, setActiveDropdonw] = useState(false);
    const [keyword, setKeyword] = useState();
    const [isActiveSearch, setActiveSearch] = useState(false)
    const inputRef = useRef<any>();

    const onChangeKeyword = debounce((value) => {
        setKeyword(value)
    }, 500)

    const onBlurChange = () => {
        setTimeout(() => {
            setActiveDropdonw(false)
            setActiveSearch(false)
            onBlur && onBlur()
        }, 300)
    }

    return (
        <div className="relative flex-col flex">
            <Dropdown
                overlayStyle={{ zIndex: 99999 }}
                placement='bottomLeft'
                trigger={['click']}
                dropdownRender={()=><SelectProduct
                    keyword={keyword}
                    onSelect={onSelect} />}
                open={isActiveDropdonw}
                onOpenChange={(value) => setActiveDropdonw(value)}
            >
                {!isActiveSearch ?
                    <div onClick={() => setActiveSearch(true)} className="cursor-pointer flex flex-row items-center space-x-1 
                        text-gray-700 text-lxs border-b-[1px] bg-gray-50
                        w-full px-2 py-2 border-gray-700">
                        <IconBase icon="search-outline" size={'12px'} color={Colors.gray[700]} />
                        <span className=" text-gray-700 text-lxs">{placeholder}</span>
                    </div>
                    :
                    <div className="flex flex-row items-center space-x-1 border-blue-300
                        text-gray-700 text-lxs border-b-[2px] bg-gray-50
                        w-full px-2 py-2">
                        <IconBase icon="search-outline" size={'12px'} color={Colors.gray[500]} />
                        <input
                            placeholder={placeholder || ""}
                            ref={inputRef}
                            onBlur={onBlurChange}
                            onChange={(e) => {
                                onChangeKeyword(e.target.value)
                            }}
                            className={`outline-none text-gray-700 text-lxs w-full bg-gray-50`}
                        />
                    </div>}
            </Dropdown>
        </div >
    );
})

interface ISelectProductProps {
    onSelect?: (item: any) => void;
    keyword?: string;
}

const SelectProduct = observer(({ onSelect, keyword }: ISelectProductProps) => {
    const [t, i18n, ready] = useTranslation('inventory', { keyPrefix: 'create_inventory' });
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

    return (
        <div className="w-full h-full bg-white flex flex-col rounded-b  border shadow-lg shadow-cyan-500/50 ">
            <div id={"scrollableDiv1"} className="h-[260px] flex flex-col w-full overflow-y-auto">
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
                        scrollableTarget="scrollableDiv1"
                    >
                        {provider.data.map((item, index) =>
                            <button
                                onClick={() => { onSelect && onSelect([item]) }}
                                key={index}
                                className="text-ellipsis h-[64px] overflow-hidden w-full flex flex-row px-3 py-2 hover:bg-gray-100 space-x-1.5 border-b-[1px] border-gray-100">
                                <ImageView className="w-[72px] h-[40px]" id={item.image_ids && item?.image_ids[0]} />
                                <div className="flex flex-col w-full text-left">
                                    <Tooltip title={"none"} overlayClassName="text-xs">
                                        <span className="text-lmd font-medium text-black line-clamp-1">{item.name}</span>
                                    </Tooltip>
                                    <span className="text-lxs">SKU: {item.sku}</span>
                                    <span className="text-lxs">{t('barcode')}: {item.barcode}</span>
                                </div>
                                <div className="min-w-[165px] h-full flex flex-col items-center">
                                    <Barcode value={item.barcode} width={0.8} height={44} displayValue={false} margin={0} marginLeft={undefined} marginRight={undefined} />
                                    <span className="text-lsm font-normal">{item.barcode}</span>
                                </div>
                            </button>
                        )}
                    </InfiniteScroll>
                }
            </div>
        </div >
    )
})