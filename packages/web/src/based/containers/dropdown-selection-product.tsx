import { Dropdown, Spin, Tooltip } from "antd";
import classNames from "classnames";
import { CURRENCY_MONEY } from "core-assets";
import { currencyFormat } from "core-common";
import { ListProductProvider } from "core-modules";
import { IProduct } from "core-server";
import { debounce } from "debounce";
import { observer } from "mobx-react";
import { useEffect, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import InfiniteScroll from "react-infinite-scroll-component";
import { ImageView } from "../components/custom";
interface IProps {
    children: React.ReactChild;
    onSelect?: (item: IProduct) => void;
}
export const DropdownSelectionProduct = ({ children, onSelect }: IProps) => {
    const [open, setOpen] = useState<boolean>(false);
    return <Dropdown
        dropdownRender={()=>
            <SelectProduct onSelect={(item) => {
                onSelect && onSelect(item)
                setOpen(false)
            }} />
        }
        open={open}
        placement='bottomLeft'
        trigger={['click']}
        arrow={{ pointAtCenter: true }}
        onOpenChange={(value) => setOpen(value)}
    >
        {children}
    </Dropdown>
}

interface IProductProps {
    onSelect?: (item: IProduct) => void;
}
const SelectProduct = observer(({ onSelect }: IProductProps) => {
    const [t, i18n, ready] = useTranslation('common')
    const [keyword, setKeyword] = useState();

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

    const onChangeKeyword = debounce((value) => {
        setKeyword(value)
    }, 500)

    const onSelectItem = (item: IProduct) => {
        onSelect && onSelect(item)
    }

    return (
        <div className="w-[400px] h-[300px] flex-col flex bg-white space-x-1 shadow-lg shadow-cyan-500/50  border">
            <input
                autoFocus
                placeholder={t('search') || ""}
                onChange={(e) => {
                    onChangeKeyword(e.target.value)
                }}
                className={`focus:outline-none focus:ring-2 
                    focus:ring-transparent text-black text-md
                    border-b-[1px] border-gray-100
                    h-6 w-full hover:none px-3 py-4`}
            />
            <div id={"scrollableDiv1"} className=" z-20 w-full flex rounded-b flex-col overflow-y-auto "
            >
                {provider.data.length > 0 &&
                    <InfiniteScroll
                        dataLength={provider.data.length} //This is important field to render the next data
                        next={() => {
                            console.log('scrollfetchMore')
                            provider.fetchMore()
                        }}
                        scrollThreshold={-50}
                        hasMore={provider.hasMore}
                        // refreshFunction={data_provider.refreshData}
                        loader={<div className="w-full items-center justify-center flex h-6">
                            <Spin />
                        </div>}
                        scrollableTarget="scrollableDiv1"
                    >
                        {provider.data.map((item, index) =>
                            <button
                                onClick={() => onSelectItem(item)}
                                key={index} className="text-ellipsis overflow-hidden
                                items-center
                                 w-full flex flex-row p-3 hover:bg-gray-100 space-x-1.5">
                                {item.image_ids && item.image_ids.length > 0 ?
                                    <ImageView id={item.image_ids[0]} className="w-9 h-9 flex-none" />
                                    :
                                    <img src={item.logo} className="w-9 h-9 flex-none" />
                                }
                                <div className="flex flex-col items-start w-full ">
                                    <Tooltip title={item.name} overlayClassName="text-xs">
                                        <span className="line-clamp-1 text-left">{item.name}</span>
                                    </Tooltip>
                                    <div className="flex flex-row w-full justify-between">
                                        <span className="text-xs">{item.sku}</span>
                                        <span className="text-xs">{currencyFormat(item.price)} {CURRENCY_MONEY.VND}</span>
                                    </div>
                                </div>
                            </button>
                        )}
                    </InfiniteScroll>
                }
                {provider.isFetchData &&
                    <div className={classNames("w-full items-center justify-center flex", { "h-[300px]": provider.data.length === 0 })}>
                        <Spin />
                    </div>
                }
            </div>
        </div >
    );
})

