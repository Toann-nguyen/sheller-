import { Spin, Tabs } from "antd";
import classNames from "classnames";
import { ListWarehousePositionProvider, useCreateInventorysContext } from "core-modules";
import { debounce } from "debounce";
import { observer } from "mobx-react";
import { useEffect, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import InfiniteScroll from "react-infinite-scroll-component";
import { ItemOfPositionList } from "src/modules/warehouse/components/inventory/create-items/check-position-items/item-of-position-list";

export const CheckByPositionList = observer(() => {
    const [t, i18n, ready] = useTranslation('inventory', { keyPrefix: 'create_inventory' });
    const { data } = useCreateInventorysContext()
    const [activeIndex, setActiveIndex] = useState<number>(0)
    const [keyword, setKeyword] = useState("");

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

    const onChangeKeyword = debounce((value) => {
        setKeyword(value)
    }, 500)

    return (
        <div className="w-full h-full flex flex-col space-y-1">
            <span className="text-gray-900 text-md font-medium">{t("position_list")}</span>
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
                                >{t("all")} {provider.data.length}</span>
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
                                            <ItemOfPositionList item={item} key={index} />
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
                                >{t("selected")} {data.positions.length}</span>
                            </div>
                        }
                        key={1}
                    >
                        <div className="w-full h-[144px] overflow-y-auto">
                            {data.positions.length > 0 && data.positions.map((item, index) => (
                                <ItemOfPositionList item={item} key={index} />
                            ))}
                        </div>
                    </Tabs.TabPane>
                </Tabs>
            </div>
        </div>
    );
})