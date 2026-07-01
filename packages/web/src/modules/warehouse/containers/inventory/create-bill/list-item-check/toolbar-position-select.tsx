import { Dropdown, Spin } from "antd";
import classNames from "classnames";
import { WarehouseLocationModel } from "core-model";
import { InventoryProductsContextType, ListWarehousePositionProvider, useCreateInventorysContext } from "core-modules";
import { debounce } from "debounce";
import { observer } from "mobx-react";
import { useContext, useEffect, useMemo, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import InfiniteScroll from 'react-infinite-scroll-component';
import { IconBase, ImageView } from "web-components";
// import "./modal-choice-quick-products/modal-choice-quick-products.css";
interface IProps {
    context: any
}
export const ToobarPositionSelect = observer(({ context }: IProps) => {
    const [t, i18n, ready] = useTranslation('inventory', { keyPrefix: "create_inventory" })
    const [isActiveDropdonw, setActiveDropdonw] = useState(false);
    const [keyword, setKeyword] = useState();
    const inputRef = useRef<any>();
    const divRef = useRef<HTMLDivElement>(null)
    const [closeModalQuick, onCloseModalQuick] = useState<boolean>(false)
    const { addPositionToList } = useContext(context) as InventoryProductsContextType
    const onChangeKeyword = debounce((value) => {
        setKeyword(value)
    }, 500)

    const onSelectItem = (items: WarehouseLocationModel[]) => {
        console.log("click")
        addPositionToList(items);
        setActiveDropdonw(false);
    }


    useEffect(() => {
        const handleKeyDown = (event) => {
            if (event.key === 'F2') {
                onCloseModalQuick(true);
            }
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
        onClick={(e) => e.stopPropagation()} className="flex flex-row w-full justify-between px-3 bg-gray-50 pb-2">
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
            <div className="border-b-[1px] w-[500px] border-gray-500 flex flex-row items-center space-x-2">
                <IconBase icon="search-outline" size={16} />
                <input
                    placeholder={t('search_position')!}
                    ref={inputRef}
                    onChange={(e) => {
                        onChangeKeyword(e.target.value);
                        e.stopPropagation();
                    }}
                    className={`focus:outline-none bg-transparent focus:ring-2 
                    focus:ring-transparent text-black text-md
                    h-6 w-full hover:none`}
                />
            </div>
        </Dropdown>
        <button
            onClick={() => onCloseModalQuick(true)}
        >
            <span className="text-lxs font-normal text-blue-400 underline">{t('choice_quick')}</span>
        </button>
    </div>
})

interface IwarehouseLocation {
    onSelect?: (item: WarehouseLocationModel[]) => void;
    keyword?: string;
}

const SelectProduct = observer(({ onSelect, keyword }: IwarehouseLocation) => {
    const [t, i18n, ready] = useTranslation('common')
    const { data } = useCreateInventorysContext()

    let provider = useMemo(() => {
        let p = new ListWarehousePositionProvider();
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

    const onSelectItem = (item: WarehouseLocationModel) => {
        onSelect && onSelect([item])
    }

    return <div onClick={(e) => e.stopPropagation()} className="w-[700px] h-[300px] bg-white flex flex-col rounded-b  border shadow-lg shadow-cyan-500/50 ">
        <div id={"scrollableDiv1"} className="flex flex-col w-full overflow-y-auto">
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
                    {provider.data.map((item: WarehouseLocationModel, index) =>
                        <button
                            onClick={() => onSelectItem(item)}
                            key={index}
                            className="text-ellipsis h-[64px] overflow-hidden w-full flex flex-row px-3 py-2 hover:bg-gray-100 border-b-[1px] border-gray-100">
                            <div className="flex flex-row space-x-1.5">
                                <ImageView className="w-[72px] h-[40px]" id={item.image_ids && item?.image_ids[0]} />
                                <div className="flex flex-col text-left">
                                    <span className="text-lmd font-medium text-black line-clamp-1">{item.name}</span>
                                    <span className="text-lxs">{item.warehouse?.name}</span>
                                </div>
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
            {provider.data.length === 0 && !provider.isFetchData &&
                <div className="w-full items-center justify-center flex h-[300px]">
                    <span className="text-lmd font-medium text-gray-400">{t('data_not_found')}</span>
                </div>
            }
        </div>
    </div>
})