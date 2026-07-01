import { Spin, Tabs } from "antd";
import classNames from "classnames";
import { ADDRESS_TYPE, IPOS, IWarehouseAddress } from "core-model";
import { ListPostProvider, ListWarehouseAddressProvider, useCreateSetupShippingFeeContext } from "core-modules";
import { runInAction } from "mobx";
import { observer } from "mobx-react";
import { useEffect, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import InfiniteScroll from "react-infinite-scroll-component";


interface IProps {
    onSelect?: (item: any, type: ADDRESS_TYPE) => void;
    keyword?: string;
}

interface ISelectWarehosueAddressProps {
    onSelect?: (item: any, type: ADDRESS_TYPE) => void;
    keyword?: string;
}

interface ISelectPosProps {
    onSelect?: (item: any, type: ADDRESS_TYPE) => void;
    keyword?: string;
}


export const TabBarSelect = observer((props: IProps) => {
    const [t, i18n, ready] = useTranslation('common')
    const [tlist] = useTranslation('shipping', { keyPrefix: 'setup_shipping_fee' });
    const { data } = useCreateSetupShippingFeeContext()
    const [indexTab, setActiveIndex] = useState(data.address_type || ADDRESS_TYPE.WAREHOUSE)
    const dataTab = [
        {
            key: ADDRESS_TYPE.WAREHOUSE,
            label: tlist('warehosue'),
        },

        {
            key: ADDRESS_TYPE.POS,
            label: tlist('pos'),
        },
    ]

    const handleDisableTabSelect = (tabKey) => {
        let isDisable = false
        if (data.address_type != tabKey && data.addressSelected && data.addressSelected?.length > 0) {
            isDisable = true
        }
        return isDisable
    }

    const renderTab = (props, id) => {
        switch (id) {
            case 1:
                return <SelectWarehosueAddress onSelect={props.onSelect} keyword={props.keyword} />
            case 2:
                return <SelectPos onSelect={props.onSelect} keyword={props.keyword} />
            default:
                return null;
        }
    };

    return (
        <Tabs
            hideAdd
            tabBarStyle={{ marginBottom: '0' }}
            activeKey={String(indexTab)}
            tabBarGutter={0}
            renderTabBar={() =>
                <div className="flex flex-row w-[400px] justify-between px-3 text-gray-500 bg-white border">
                    <div className="flex flex-row">
                        {dataTab.map((item, index) =>
                            <button
                                // disabled={handleDisableTabSelect(item.key)}
                                key={index}
                                className={classNames("px-3", { "border-b-[1px] border-blue-600": item.key === indexTab })}
                                onClick={(e) => {
                                    setActiveIndex(item.key)
                                    runInAction(() => {
                                        data.address_type = item.key
                                    })
                                    e.stopPropagation()
                                }}>
                                <span className={classNames("font-medium text-llg", { "text-blue-600": item.key === indexTab })} >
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

const SelectWarehosueAddress = observer(({ onSelect, keyword }: ISelectWarehosueAddressProps) => {
    const [t, i18n, ready] = useTranslation('common')

    let provider = useMemo(() => {
        let p = new ListWarehouseAddressProvider();
        p.pageSize = 25;
        return p;
    }, [])

    useEffect(() => {
        provider.refreshData();
    }, [])

    useEffect(() => {
        provider.setFilter({ query: keyword ? keyword : "" })
        provider.refreshData()
    }, [keyword])

    const onSelectItem = (item) => {
        onSelect && onSelect(item, ADDRESS_TYPE.WAREHOUSE)
    }

    return <div onClick={(e) => e.stopPropagation()} className="w-[400px] h-[300px] bg-white flex flex-col rounded-b border-x shadow-lg shadow-cyan-500/50 ">
        <div id={"warehouse-address-scroll"} className="flex flex-col w-full overflow-auto">
            {provider.data.length > 0 &&
                <InfiniteScroll
                    style={{ overflow: "none" }}
                    dataLength={provider.data.length} //This is important field to render the next data
                    next={() => {
                        provider.fetchMore()
                    }}
                    scrollThreshold={-10}
                    hasMore={provider.hasMore}
                    // refreshFunction={data_provider.refreshData}
                    loader={<div className="w-full items-center justify-center flex">
                        {/* <Spin /> */}
                    </div>}
                    scrollableTarget="warehouse-address-scroll"
                >
                    {provider.data.map((item: IWarehouseAddress, index) =>
                        <button
                            onClick={(e) => {
                                onSelectItem(item)
                                e.stopPropagation();
                            }}
                            key={index} className="text-ellipsis overflow-hidden w-full flex flex-row px-3 py-2 hover:bg-gray-100 space-x-1.5 border-b-[1px] border-gray-100">
                            <div className="flex flex-col w-full text-left space-y-1">
                                <span className="text-lmd font-medium text-black line-clamp-1">{item.name}</span>
                                <span className="text-lxs font-medium text-gray-500">{item.address}, {item.ward?.name}, {item.district?.name}, {item.province?.name}
                                </span>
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

const SelectPos = observer(({ onSelect, keyword }: ISelectPosProps) => {
    const [t, i18n, ready] = useTranslation('common')

    let provider = useMemo(() => {
        let p = new ListPostProvider();
        p.setFilter({
            status: 3,
        })
        p.pageSize = 25
        return p;
    }, [])

    useEffect(() => {
        provider.refreshData();
    }, [])

    useEffect(() => {
        provider.setFilter({ query: keyword, status: 3, })
        provider.refreshData()
    }, [keyword])

    const onSelectItem = (item) => {
        onSelect && onSelect(item, ADDRESS_TYPE.POS)
    }

    return <div onClick={(e) => e.stopPropagation()} className="w-[400px] h-[300px] bg-white flex flex-col rounded-b  border-x shadow-lg shadow-cyan-500/50 ">
        <div id={"pos-select-scroll"} className="flex flex-col w-full overflow-y-auto">
            {provider.data.length > 0 &&
                <InfiniteScroll
                    style={{ overflow: "none" }}
                    dataLength={provider.data.length} //This is important field to render the next data
                    next={() => {
                        provider.fetchMore()
                    }}
                    scrollThreshold={-50}
                    hasMore={provider.hasMore}
                    // refreshFunction={data_provider.refreshData}
                    loader={<div className="w-full items-center justify-center flex">
                        {/* <Spin /> */}
                    </div>}

                    scrollableTarget="pos-select-scroll"
                >
                    {provider.data.map((item: IPOS, index) =>
                        <button
                            onClick={(e) => {
                                onSelectItem(item)
                                e.stopPropagation();
                            }}
                            key={index} className="w-full flex flex-row hover:bg-gray-100 px-3 py-2 border-b-[1px] border-gray-100">
                            <div className="flex flex-col w-full text-left space-y-1">
                                <span className="text-lmd font-medium text-black line-clamp-1">{item.name}</span>
                                <span className="text-lxs font-medium text-gray-500">{item.address}, {item.ward}, {item.district}, {item.province}
                                </span>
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