import { Spin, Tabs } from "antd";
import classNames from "classnames";
import { getColorFromId } from "core-common";
import { CompanyModel, ContactModel, CustomerModel, IUser, PAYMENT_ORDER_RECEIVER_TYPE, VendorModel } from "core-model";
import { ListContactProvider, ListCustomerProvider, ListEmployeeProvider, ListVendorProvider } from "core-modules";
import { observer } from "mobx-react";
import { useEffect, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import InfiniteScroll from "react-infinite-scroll-component";
import { IconBase } from "web-components";

interface IProps {
    onSelect?: (item: (ContactModel & CustomerModel & IUser & VendorModel), type: PAYMENT_ORDER_RECEIVER_TYPE) => void
    keyword?: string;
    setActiveDropdonw?: (value: boolean) => void
}

interface ISelectContactProps {
    onSelect?: (item: ContactModel, type: PAYMENT_ORDER_RECEIVER_TYPE) => void;
    keyword?: string;
}

interface ISelectCustomerProps {
    onSelect?: (item: CustomerModel, type: PAYMENT_ORDER_RECEIVER_TYPE) => void;
    keyword?: string;
}

interface ISelectUserProps {
    onSelect?: (item: IUser, type: PAYMENT_ORDER_RECEIVER_TYPE) => void;
    keyword?: string;
}

interface ISelecOrganizationProps {
    onSelect?: (item: VendorModel, type: PAYMENT_ORDER_RECEIVER_TYPE) => void;
    keyword?: string;
}

export const TabSelectBeneficiarySubjectV2 = observer((props: IProps) => {
    const [t, i18n, ready] = useTranslation('common')
    const [tlist] = useTranslation('accountant', { keyPrefix: "expenditure_bill" })
    const [indexTab, setActiveIndex] = useState(PAYMENT_ORDER_RECEIVER_TYPE.RECEIVER_TYPE_LEAD)
    const dataTab = [
        {
            key: PAYMENT_ORDER_RECEIVER_TYPE.RECEIVER_TYPE_LEAD,
            label: tlist('contact'),
        },
        {
            key: PAYMENT_ORDER_RECEIVER_TYPE.RECEIVER_TYPE_CUSTOMER,
            label: tlist('customer'),
        },
        {
            key: PAYMENT_ORDER_RECEIVER_TYPE.RECEIVER_TYPE_USER,
            label: tlist('user'),
        },
        {
            key: PAYMENT_ORDER_RECEIVER_TYPE.RECEIVER_TYPE_VENDOR,
            label: tlist('vendor'),
        },
    ]

    const renderTab = (props, id) => {
        switch (id) {
            case PAYMENT_ORDER_RECEIVER_TYPE.RECEIVER_TYPE_LEAD:
                return <SelectContact onSelect={props.onSelect} keyword={props.keyword} />
            case PAYMENT_ORDER_RECEIVER_TYPE.RECEIVER_TYPE_CUSTOMER:
                return <SelectCustomer onSelect={props.onSelect} keyword={props.keyword} />
            case PAYMENT_ORDER_RECEIVER_TYPE.RECEIVER_TYPE_USER:
                return <SelectUser onSelect={props.onSelect} keyword={props.keyword} />
            case PAYMENT_ORDER_RECEIVER_TYPE.RECEIVER_TYPE_VENDOR:
                return <SelectCompany onSelect={props.onSelect} keyword={props.keyword} />
            default:
                return null;
        }
    };

    return (
        <Tabs
            className="w-[460px] h-[290px]"
            hideAdd
            tabBarStyle={{ marginBottom: '0' }}
            activeKey={String(indexTab)}
            onChange={(value) => {
                setActiveIndex(Number(value))
            }
            }

            tabBarGutter={0}
            renderTabBar={() =>
                <div className="flex flex-row justify-between px-3 text-gray-500 bg-white border">
                    <div className="w-full flex flex-row gap-1.5">
                        {dataTab.map((item, index) =>
                            <button
                                key={index}
                                className={classNames("px-1 flex-1", { "border-b-[1px] border-blue-600": item.key === indexTab })}
                                onClick={(e) => {
                                    setActiveIndex(item.key)
                                    e.stopPropagation()
                                }}>
                                <span className={classNames("font-medium text-lmd flex-1", { "text-blue-600": item.key === indexTab })} >
                                    {item.label}
                                </span>
                            </button>
                        )}
                    </div>
                </div>
            }
        >
            {dataTab.map((item, index) =>
                <Tabs.TabPane
                    key={String(item.key)}
                >
                    {renderTab(props, item.key)}
                </Tabs.TabPane>
            )
            }
        </Tabs >
    )
})

const SelectContact = observer(({ onSelect, keyword }: ISelectContactProps) => {
    const [t, i18n, ready] = useTranslation('common')
    let provider = useMemo(() => {
        let p = new ListContactProvider();
        p.pageSize = 10;
        return p;
    }, [])

    useEffect(() => {
        provider.setFilter({ ...provider.filter, query: keyword })
        provider.refreshData()
    }, [keyword])

    const onSelectItem = (item) => {
        onSelect && onSelect(item, PAYMENT_ORDER_RECEIVER_TYPE.RECEIVER_TYPE_LEAD)
    }

    return <div onClick={(e) => e.stopPropagation()} className="w-full h-[290px] bg-white flex flex-col rounded-b border-x shadow-lg shadow-cyan-500/50 ">
        <div id={"contact-scroll-tab"} className="flex flex-col w-full overflow-y-auto">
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
                    scrollableTarget="contact-scroll-tab"
                >
                    {provider.data.map((item: ContactModel, index) =>
                        <button
                            onClick={() => onSelectItem(item)}
                            key={index} className="text-ellipsis overflow-hidden items-center
                   w-full flex flex-row p-2 border-b border-gray-100 hover:bg-gray-100 space-x-1.5">
                            <div className="flex flex-col items-start space-y-1 w-full ">
                                <div className="flex flex-row space-x-2 items-center">
                                    <div style={{ backgroundColor: getColorFromId(item.id!) }}
                                        className="w-[40px] h-[40px] rounded-full text-white flex-none flex justify-center items-center">
                                        <span className="font-medium text-[28px]">{item.fullname?.charAt(0).toLocaleUpperCase()}</span>
                                    </div>
                                    <div className="flex flex-col text-lmd items-start space-y-1">
                                        <span className='font-medium'>
                                            {item.fullname}
                                        </span>
                                        <span>{item.phone_number}</span>
                                    </div>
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
    </div>
})

const SelectCustomer = observer(({ onSelect, keyword }: ISelectCustomerProps) => {
    const [t, i18n, ready] = useTranslation('common')

    let provider = useMemo(() => {
        let p = new ListCustomerProvider();
        p.pageSize = 10;
        return p;
    }, [])

    useEffect(() => {
        provider.setFilter({ query: keyword, status: 3, })
        provider.refreshData()
    }, [keyword])

    const onSelectItem = (item) => {
        onSelect && onSelect(item, PAYMENT_ORDER_RECEIVER_TYPE.RECEIVER_TYPE_CUSTOMER)
    }

    return <div onClick={(e) => e.stopPropagation()} className="w-full h-[290px] bg-white flex flex-col rounded-b  border-x shadow-lg shadow-cyan-500/50 ">
        <div id={"customer-scroll-tab"} className="flex flex-col w-full overflow-y-auto">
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
                    scrollableTarget="customer-scroll-tab"
                >
                    {provider.data.map((item: CustomerModel, index) =>
                        <button
                            onClick={() => onSelectItem(item)}
                            key={index} className="text-ellipsis overflow-hidden items-center
            w-full flex flex-row p-2 border-b border-gray-100 hover:bg-gray-100 space-x-1.5">
                            <div className="flex flex-col items-start space-y-1 w-full ">
                                <div className="flex flex-row space-x-2 items-center">
                                    <div style={{ backgroundColor: getColorFromId(item.id!) }}
                                        className="w-[40px] h-[40px] rounded-full text-white flex-none flex justify-center items-center">
                                        <span className="font-medium text-[28px]">{item.fullname?.charAt(0).toLocaleUpperCase()}</span>
                                    </div>
                                    <div className="flex flex-col text-lmd items-start space-y-1">
                                        <span className='font-medium'>
                                            {item.fullname}
                                        </span>
                                        <span>{item.phone_number}</span>
                                    </div>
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
    </div>
})

const SelectUser = observer(({ onSelect, keyword }: ISelectUserProps) => {
    const [t, i18n, ready] = useTranslation('common')

    let provider = useMemo(() => {
        let p = new ListEmployeeProvider();
        p.pageSize = 5
        return p;
    }, [])

    useEffect(() => {
        provider.setFilter({ query: keyword, status: 3, })
        provider.refreshData()
    }, [keyword])

    const onSelectItem = (item) => {
        onSelect && onSelect(item, PAYMENT_ORDER_RECEIVER_TYPE.RECEIVER_TYPE_USER)
    }

    return <div onClick={(e) => e.stopPropagation()} className="w-full h-[290px] bg-white flex flex-col rounded-b  border-x shadow-lg shadow-cyan-500/50 ">
        <div id={"user-select-scroll"} className="flex flex-col w-full overflow-y-auto">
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
                    scrollableTarget="user-select-scroll"
                >
                    {provider.data.map((item: IUser, index) =>
                        <button
                            onClick={() => onSelectItem(item)}
                            key={index} className="text-ellipsis items-center
w-full flex flex-row p-2 border-b border-gray-100 hover:bg-gray-100 space-x-1.5">
                            <div className="flex flex-col items-start space-y-1 w-full ">
                                <div className="flex flex-row space-x-2 items-center">
                                    <div style={{ backgroundColor: getColorFromId(item.id!) }}
                                        className="w-[40px] h-[40px] rounded-full text-white flex-none flex justify-center items-center">
                                        <span className="font-medium text-[28px]">{item.fullname?.charAt(0).toLocaleUpperCase()}</span>
                                    </div>
                                    <div className="flex flex-col text-lmd items-start space-y-1">
                                        <span className='font-medium'>
                                            {item.fullname}
                                        </span>
                                        <span>{item.phone_number}</span>
                                    </div>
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
    </div>
})

const SelectCompany = observer(({ onSelect, keyword }: ISelecOrganizationProps) => {
    const [t, i18n, ready] = useTranslation('common')

    let provider = useMemo(() => {
        let p = new ListVendorProvider();
        p.pageSize = 5
        return p;
    }, [])

    useEffect(() => {
        provider.setFilter({ query: keyword })
        provider.refreshData()
    }, [keyword])


    const onSelectItem = (item) => {
        onSelect && onSelect(item, PAYMENT_ORDER_RECEIVER_TYPE.RECEIVER_TYPE_VENDOR)
    }

    return <div onClick={(e) => e.stopPropagation()} className="w-full h-[290px] bg-white flex flex-col rounded-b  border-x shadow-lg shadow-cyan-500/50 ">
        <div id={"vendor-select-scroll"} className="flex flex-col w-full overflow-y-auto">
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
                    scrollableTarget="vendor-select-scroll"
                >
                    {provider.data.map((item: CompanyModel, index) =>
                        <button
                            onClick={() => onSelectItem(item)}
                            key={index} className="text-ellipsis overflow-hidden w-full flex flex-row hover:bg-gray-100 border-b-[1px] border-gray-100">
                            <div className="flex flex-col px-3 py-2 gap-1 items-start w-full">
                                <span className="text-lmd font-medium text-left">{item.name}</span>
                                <div className="flex flex-row gap-2 items-start">
                                    <IconBase icon="location-outline" size={16} />
                                    <span className="text-left">
                                        {item.address} {""}
                                        {item.ward} {""}
                                        {item.district} {""}
                                        {item.province}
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
    </div>
})