import { Spin, Tabs } from "antd";
import classNames from "classnames";
import { ListWarehouseTransferProvider, useCreateInventorysContext } from "core-modules";
import { debounce } from "lodash";
import { observer } from "mobx-react";
import { useEffect, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import InfiniteScroll from "react-infinite-scroll-component";
import { ItemOfTransitBillList } from "src/modules/warehouse/components/inventory/create-items/check-transit-items/item-of-transit-bill-list";

export const CheckByTransitBillList = observer(() => {
    const [t, i18n, ready] = useTranslation('inventory', { keyPrefix: 'create_inventory' });
    const { data } = useCreateInventorysContext()
    const [activeIndex, setActiveIndex] = useState<number>(0)
    const [keyword, setKeyword] = useState("");

    let provider = useMemo(() => {
        let p = new ListWarehouseTransferProvider();
        p.setFilter({
            status: 3,
            include: "products",
        })
        p.pageSize = 5
        return p;
    }, [])

    useEffect(() => {
        provider.refreshData();
    }, [])

    useEffect(() => {
        keyword && provider.setFilter({
            query: keyword,
            status: 3,
            include: "products",
        })
        provider.refreshData()
    }, [keyword])

    const onChangeKeyword = debounce((value) => {
        setKeyword(value)
    }, 500)

    return (
        <div className="w-full h-full flex flex-col space-y-1">
            <span className="text-gray-900 text-md font-medium">{t("transition_bill_list")}</span>
            <div className="w-full h-full flex flex-col">
                <Tabs
                    hideAdd
                    tabBarStyle={{ marginBottom: 0, paddingBottom: 0, height: 28 }}
                    onChange={(index) => {
                        setActiveIndex(Number(index))
                    }}
                >
                    <Tabs.TabPane
                        tab={
                            <div className='flex flex-row items-center'>
                                <span
                                    className={classNames('font-normal', { 'text-blue-600': activeIndex === 0 }, { 'text-gray-600': activeIndex !== 0 })}
                                >{t("need_checking")} ({provider.data.length})</span>
                            </div>
                        }
                        key={0}
                    >
                        <div className="w-full">
                            <div className="w-full py-1.5 border-b-[1px]">
                                <input
                                    onChange={(e) => {
                                        onChangeKeyword(e.target.value)
                                    }}
                                    className="p-2 outline-none border w-[70%]"
                                    placeholder={t("search") || ""}
                                />
                            </div>
                            <div id={"scrollableDiv2"} className="w-full h-[144px] overflow-y-auto">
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
                                        scrollableTarget="scrollableDiv2"
                                    >
                                        {provider.data.map((item, index) => (
                                            <ItemOfTransitBillList key={item.id} item={item} />
                                        ))}
                                    </InfiniteScroll>
                                }
                                {provider.isFetchData &&
                                    <div className="w-full pt-3 flex items-center justify-center">
                                        <Spin />
                                    </div>
                                }
                            </div>
                        </div>
                    </Tabs.TabPane>

                    <Tabs.TabPane
                        tab={
                            <div className='flex flex-row items-center'>
                                <span
                                    className={classNames('font-normal', { 'text-blue-600': activeIndex === 1 }, { 'text-gray-600': activeIndex !== 1 })}
                                >{t("selected")} ({data?.transit_bil?.length})</span>
                            </div>
                        }
                        key={1}
                    >
                        {data?.transit_bil?.map((item, index) => (
                            <ItemOfTransitBillList key={item.id} item={item} />
                        ))}
                    </Tabs.TabPane>
                </Tabs>
            </div>
        </div>
    );
})