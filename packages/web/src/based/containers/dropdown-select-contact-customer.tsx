import { Dropdown, Spin } from "antd";
import classNames from "classnames";
import { getColorFromId } from "core-common";
import { ListContactProvider, ListCustomerProvider } from "core-modules";
import { debounce } from "lodash";
import { observer } from "mobx-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import InfiniteScroll from "react-infinite-scroll-component";
import { IconBase, ImageView } from "web-components";
interface IProps {
    onSelect?: (key: TAB_TYPE, item: any) => void;
    data?: any;
    isFirstSearch?: boolean;
    showButtonAdd?: boolean;
    value?: any;
    onBlur?: () => void;
    placeholder: string;
    context?: any;
    exclude_ids?: { lead: number[], customer: number[] };
}

enum TAB_TYPE {
    CONTACT = 1,
    CUSTOMER = 2
}

export const DropdownSelectContactCustomer = observer(({ onSelect, value, placeholder, showButtonAdd, exclude_ids, isFirstSearch, data }: IProps) => {
    const [t, i18n, ready] = useTranslation('real_estate', { keyPrefix: 'detail' })
    const [isActiveDropdown, setActiveDropdown] = useState(false);
    const inputRef = useRef<any>();
    const [keyword, setKeyword] = useState('');

    const onChangeKeyword = debounce((value) => {
        setKeyword(value)
    }, 500)

    useEffect(() => {
        if (isActiveDropdown && inputRef.current) {
            inputRef.current.focus();
            setKeyword('')
        }
    }, [isActiveDropdown]);

    const onBlurChange = () => {
        setTimeout(() => {
            setKeyword('')
        }, 300)
    }


    return <Dropdown
        overlay={
            <SelectContactCustomer
                onSelect={(key, item) => {
                    onSelect && onSelect(key, item)
                    setActiveDropdown(false)
                }}
                keyword={keyword}
                exclude_ids={exclude_ids}
            />
        }
        open={isActiveDropdown}
        placement='bottom'
        trigger={['click']}
        arrow={{ pointAtCenter: true }}
        onOpenChange={(value) => setActiveDropdown(value)}
    >
        {
            !isActiveDropdown ?
                <div className="w-full flex-none flex flex-col gap-0.5">
                    {showButtonAdd ?
                        <div className="h-5 flex items-start gap-2 group">
                            <div className="invisible group-hover:visible">
                                <button className="flex items-center gap-1 text-blue-400 outline-none text-lmd">
                                    <IconBase icon="add-outline" size={12} color="currentColor" />
                                    <span>{t('add')}</span>
                                </button>
                            </div>
                        </div>
                        :
                        <div className={classNames("w-full flex items-center gap-3 cursor-pointer group",
                            { 'border-b border-gray-100': !value }
                        )}>
                            <span className={classNames("h-5 w-full", { 'text-gray-500': !value })}>
                                {`${value ? `${value?.name}` : placeholder}`}
                            </span>

                            <button className={classNames("h-5 w-5 rounded-full hover:bg-gray-50 hover:text-green-500 group-hover:visible", {
                                "invisible": value
                            })}>
                                <IconBase icon="arrowdown" size={16} color={"currentColor"} />
                            </button>
                        </div>
                    }
                </div>
                :
                <div className="w-full flex items-center border-b border-blue-300">
                    <input className="outline-none w-full placeholder:text-gray-500 "
                        placeholder={placeholder}
                        ref={inputRef}
                        onBeforeInput={() => {
                            setActiveDropdown(true);
                        }}
                        onChange={(e) => {
                            // setActiveDropdown(true);
                            onChangeKeyword(e.target.value)
                        }}
                    />
                    <button className="h-5 w-5 rounded-full hover:bg-gray-50 hover:text-green-500">
                        <IconBase icon="arrowdown" size={16} color={"currentColor"} />
                    </button>
                </div>
        }
    </Dropdown >
})

interface ICustomerProps {
    onSelect?: (key: TAB_TYPE, item: any) => void;
    keyword?: string;
    isCreate?: boolean;
    exclude_ids?: { lead: number[], customer: number[] };
}
const SelectContactCustomer = observer(({ onSelect, keyword, isCreate, exclude_ids }: ICustomerProps) => {
    const [t, i18n, ready] = useTranslation('real_estate', { keyPrefix: 'detail' })
    const [tab, setTab] = useState<TAB_TYPE>(TAB_TYPE.CONTACT)

    console.log(exclude_ids)
    const dataTabs = [
        {
            id: TAB_TYPE.CONTACT,
            key: "contact"
        },
        {
            id: TAB_TYPE.CUSTOMER,
            key: "customer"
        }
    ]
    let provider = useMemo(() => {
        if (tab === TAB_TYPE.CONTACT) {
            // ListCustomerProvider
            let result = new ListContactProvider();
            result.setFilter({
                sort: "-created_at",
            })
            result.pageSize = 6;
            return result;
        } else {
            let result = new ListCustomerProvider();
            result.setFilter({
                sort: "-created_at",
            })
            result.pageSize = 6;
            return result;
        }
    }, [tab])

    useEffect(() => {
        provider.refreshData();
    }, [tab])

    useEffect(() => {
        provider?.setFilter({
            ...provider.filter,
            query: keyword
        })
        provider?.refreshData();
    }, [keyword])

    useMemo(async () => {
        await provider.refreshData()
        if (tab === TAB_TYPE.CONTACT) {
            provider.data = provider.data.filter(x => !exclude_ids?.lead.includes(x.id))
        }
        if (tab === TAB_TYPE.CUSTOMER) {
            provider.data = provider.data.filter(x => !exclude_ids?.customer.includes(x.id))
        }
    }, [keyword, tab, exclude_ids?.lead?.length, exclude_ids?.customer?.length])


    const onSelectItem = (key: TAB_TYPE, item: any) => {
        onSelect && onSelect(key, item)
    }

    return (
        <div className="w-full h-[356px] bg-white shadow-lg shadow-cyan-500/50 border">
            <div className="flex flex-none h-8 bg-white">
                {dataTabs?.map(item => (
                    <div
                        onClick={() => setTab(item.id)}
                        className={classNames("w-1/2 flex items-center justify-center text-lmd  font-medium border-b cursor-pointer",
                            { "border-blue-600 text-blue-600": item.id === tab },
                            { "border-gray-100 text-gray-500": item.id !== tab }
                        )}
                    >
                        {t(item?.key)}</div>
                ))}
            </div>
            <div className="w-full h-[318px] flex-col flex space-x-1 ">
                <div id={"scrollableSelectContactCustomer"} className="z-20 w-full flex rounded-b flex-col overflow-y-auto"
                >
                    {provider?.data?.length > 0 &&
                        <InfiniteScroll
                            dataLength={provider.data.length}
                            next={() => {
                                provider.fetchMore()
                            }}
                            scrollThreshold={-50}
                            hasMore={provider.hasMore}
                            // refreshFunction={provider.refreshData}
                            loader={null}
                            scrollableTarget="scrollableSelectContactCustomer"
                        >
                            {provider.data.map((item, index) =>
                                <button
                                    onClick={() => onSelectItem(tab, item)}
                                    key={index} className="h-[78px] text-ellipsis overflow-hidden w-full flex py-2.5 px-3 hover:bg-gray-50 space-x-1.5 border-b border-gray-100 text-lmd">
                                    {item.avatar_image_id ?
                                        <ImageView
                                            id={item.avatar_image_id}
                                            className="w-10 h-10 border rounded-full"
                                        />
                                        :
                                        <div style={{ background: getColorFromId(item?.id) }}
                                            className="w-10 h-10 text-[28px] leading-[36px] font-medium rounded-full flex flex-row items-center justify-center text-white"
                                        >
                                            {item.fullname[0]?.toUpperCase()}
                                        </div>
                                    }
                                    <div className="flex flex-col gap-0.5 mt-1">
                                        <div className="flex gap-2">
                                            <span className="font-medium">{item?.fullname}</span>
                                            <span className="border-r border-gray-200"></span>
                                            <span className="text-gray-500">{(item?.phone_list && item?.phone_list?.length > 0) ? item?.phone_list[0] : t('no_information_phone_number')}</span>
                                        </div>
                                        <div className="text-start text-gray-500">
                                            Công ty cổ phần OWS Việt Nam
                                        </div>
                                        <div className="text-start text-gray-500">
                                            Giám đốc
                                        </div>
                                    </div>
                                </button>
                            )}
                        </InfiniteScroll>
                    }
                    {provider?.isFetchData &&
                        <div className={classNames("w-full items-center justify-center flex ", { "h-[318px]": provider.data.length === 0 })}>
                            <Spin />
                        </div>
                    }
                    {!provider.isFetchData && provider.data?.length === 0 &&
                        <div className={classNames("w-full items-center justify-center flex flex-col h-[318px] gap-1")}>
                            <span className="text-lmd text-gray-500">{t('no_data')}</span>
                        </div>
                    }
                </div>
            </div >
        </div>

    );
})
