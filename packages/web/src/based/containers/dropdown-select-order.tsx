import { Dropdown, Spin } from "antd";
import classNames from "classnames";
import { CURRENCY_MONEY } from "core-assets";
import { currencyFormat } from "core-common";
import { ListOrderProvider } from "core-modules";
import { IOrder } from "core-server";
import { debounce } from "debounce";
import { observer } from "mobx-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import InfiniteScroll from "react-infinite-scroll-component";
import { Colors } from "web-assets";
import { IconBase } from "../components/common";
interface IProps {
    onSelect?: (item: IOrder) => void;
    data?: any;
    isFirstSearch?: boolean;
    showButtonAdd?: boolean;
    value?: IOrder;
    onBlur?: () => void;
    filter?: Object;
    exclude_ids?: string;
}
export const DropdownSelectOrder = ({ onSelect, onBlur, exclude_ids, isFirstSearch, showButtonAdd = false, value, filter }: IProps) => {
    const [t, i18n, ready] = useTranslation('common')
    // const [open, setOpen] = useState<boolean>(false);
    const [isActiveSearch, setActiveSearch] = useState(false)
    const [keyword, setKeyword] = useState("");
    const [isActiveDropdonw, setActiveDropdonw] = useState(false);
    const inputRef = useRef<any>();

    const onChangeKeyword = debounce((value) => {
        setKeyword(value)
    }, 500)

    const onBlurChange = () => {
        setTimeout(() => {
            // setActiveSearch(false)
            setKeyword("")
            setActiveDropdonw(false)
            onBlur && onBlur()
        }, 300)
    }

    useEffect(() => {
        if (isFirstSearch) {
            setActiveDropdonw(true)
            setActiveSearch(isFirstSearch);
        }

    }, [isFirstSearch])

    return <Dropdown
        dropdownRender={() =>
            <SelectOrder
                keyword={keyword}
                filter={filter}
                exclude_ids={exclude_ids}
                onSelect={(item) => {
                    onSelect && onSelect(item)
                    setActiveDropdonw(false)
                }} />
        }
        open={isActiveDropdonw}
        placement='bottom'
        trigger={['click']}
        arrow={{ pointAtCenter: true }}
        onOpenChange={(value) => setActiveDropdonw(value)}
    >
        {!isActiveSearch && showButtonAdd ?
            <button className="flex flex-row items-center space-x-1" onClick={() => setActiveSearch(true)}>
                <IconBase icon="add-outline" size={'12px'} color={Colors.blue[400]} />
                <span className="text-blue-400">Thêm</span>
            </button>
            :
            <div className={classNames("flex flex-row items-center",
                { "border-b-[1px] border-gray-100": !isActiveDropdonw },
                { "border-b-[1px] border-blue-600": isActiveDropdonw },
            )}>
                {!isActiveDropdonw && value ?
                    <input
                        value={value.code}
                        placeholder={t('search') || ""}
                        ref={inputRef}
                        onBlur={onBlurChange}
                        className={`focus:outline-none bg-transparent focus:ring-2 
                       focus:ring-transparent text-black text-md
                       h-6 w-full hover:none`}
                    />
                    :
                    <div className="w-full "
                        onClick={(e) => {
                            e.stopPropagation()
                            setActiveDropdonw(true);
                            inputRef.current.focus()
                        }}
                    >
                        <input
                            autoFocus
                            placeholder={t('search') || ""}
                            ref={inputRef}
                            onBlur={onBlurChange}
                            onChange={(e) => {
                                onChangeKeyword(e.target.value)
                            }}
                            className={`focus:outline-none bg-transparent focus:ring-2 
                        focus:ring-transparent text-black text-md
                        h-6 w-full hover:none`}
                        // onFocus={() => {
                        //     setActiveDropdonw(true);
                        // }}
                        />
                    </div>
                }
            </div>
        }
    </Dropdown>
}

interface ICustomerProps {
    onSelect?: (item: IOrder) => void;
    keyword?: string;
    filter?: Object;
    exclude_ids?: string;
}
const SelectOrder = observer(({ onSelect, keyword, exclude_ids, filter }: ICustomerProps) => {
    const [t, i18n, ready] = useTranslation('common')

    let provider = useMemo(() => {
        let p = new ListOrderProvider();
        p.setFilter({
            ...filter,
            is_skip_warehouse: 1,
            include: "sales_order_items"
        })
        p.pageSize = 6;
        return p;
    }, [])

    useEffect(() => {
        provider.setFilter({
            ...provider.filter,
            ...filter,
            is_skip_warehouse: 1,
            query: keyword,
        })
        provider.refreshData()
    }, [keyword, exclude_ids])

    const onSelectItem = (item: IOrder) => {
        onSelect && onSelect(item)
    }

    return (
        <div className="w-full h-[250px] ml-1 flex-col flex bg-white space-x-1 shadow-lg shadow-cyan-500/50  border">
            <div id={"scrollableSelectAssignCustomer"} className=" z-20 w-full flex rounded-b flex-col overflow-y-auto "
            >
                {provider.data.length > 0 &&
                    <InfiniteScroll
                        dataLength={provider.data.length}
                        next={() => {
                            provider.fetchMore()
                        }}
                        scrollThreshold={-50}
                        hasMore={provider.hasMore}
                        // refreshFunction={data_provider.refreshData}
                        loader={<div className="w-full items-center justify-center flex h-6">
                            <Spin />
                        </div>}
                        scrollableTarget="scrollableSelectAssignCustomer"
                    >
                        {provider.data.map((item, index) =>
                            <button
                                onClick={() => onSelectItem(item)}
                                key={index} className="text-ellipsis overflow-hidden items-center
                                 w-full flex flex-row py-2.5 px-3 border-b border-gray-100 hover:bg-gray-100 space-x-1.5">
                                <div className="flex flex-col items-start space-y-1 w-full ">
                                    <div className="flex flex-row space-x-2 items-center">
                                        <span
                                            className='text-llg font-medium'
                                        >
                                            {item.code}
                                        </span>
                                        <span>({currencyFormat(item.value_total)} {CURRENCY_MONEY.VND}) </span>
                                    </div>
                                    <div className="flex flex-row space-x-2 items-center">
                                        <IconBase icon="customer-outline" size={"16"} />
                                        <span
                                            className='text-lmd'
                                        >
                                            {item.buyer_name}
                                        </span>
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
            </div>
        </div >
    );
})

