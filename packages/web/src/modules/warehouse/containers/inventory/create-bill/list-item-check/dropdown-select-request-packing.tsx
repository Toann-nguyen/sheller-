import { Spin, Tabs } from "antd";
import classNames from "classnames";
import { TRANSFER_STATUS, TRANSFER_TYPE, TransferModel } from "core-model";
import { ListWarehouseTransferProvider, useCreateInventorysContext } from "core-modules";
import { observer } from "mobx-react";
import moment from "moment";
import { useEffect, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import InfiniteScroll from "react-infinite-scroll-component";


interface IProps {
    onSelect?: (item: (TransferModel)[]) => void;
    keyword?: string;
}

export const DropDownSelectRequestPacking = observer((props: IProps) => {
    const [t, i18n, ready] = useTranslation('common')
    const [tlist] = useTranslation('inventory', { keyPrefix: 'create_inventory' });
    const { data } = useCreateInventorysContext()
    const [indexTab, setActiveIndex] = useState<TRANSFER_TYPE>(data.transfer_type || TRANSFER_TYPE.PRODUCT)
    const dataTab = [
        {
            key: TRANSFER_TYPE.PRODUCT,
            label: tlist('product'),
        },

        {
            key: TRANSFER_TYPE.PACKAGE,
            label: tlist('package'),
        },
    ]

    const handleDisableTabSelect = (tabKey) => {
        let isDisable = false
        if (data.transfer_type != tabKey && data.transit_bill && data.transit_bill?.length > 0) {
            isDisable = true
        }
        return isDisable
    }

    return (
        <Tabs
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
                    <div className="flex flex-row">
                        {dataTab.map((item, index) =>
                            <button
                                disabled={handleDisableTabSelect(item.key)}
                                key={index}
                                className={classNames("px-3 py-2", { "border-b-[1px] border-blue-600": item.key === indexTab })}
                                onClick={(e) => {
                                    setActiveIndex(item.key)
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
                    <SelectRequestPackingBill
                        onSelect={props.onSelect}
                        keyword={props.keyword}
                        type={indexTab}
                    />
                </Tabs.TabPane>
            )
            }
        </Tabs >
    )
})

interface IprospSelectBill {
    onSelect?: (item: (TransferModel)[]) => void;
    keyword?: string;
    type: number;
}

const SelectRequestPackingBill = observer(({ onSelect, keyword, type }: IprospSelectBill) => {
    const [t] = useTranslation('inventory', { keyPrefix: 'create_inventory' });

    let provider = useMemo(() => {
        let p = new ListWarehouseTransferProvider();
        p.setFilter({
            status: TRANSFER_STATUS.STATUS_ACCEPTED,
            include: "items",
            // reference_exculde: 1,
            reason_type: type
        })
        return p;
    }, [])

    useEffect(() => {
        provider.refreshData();
    }, [])

    useEffect(() => {
        provider.setFilter({
            include: "items",
            status: TRANSFER_STATUS.STATUS_ACCEPTED,
            query: keyword ? keyword : "",
            // reference_exculde: 1,
            reason_type: type
        })
        provider.refreshData()
    }, [keyword, type])

    const onSelectItem = (item: TransferModel) => {
        onSelect && onSelect([item])
    }

    return <div onClick={(e) => e.stopPropagation()} className="w-[700px] h-[300px] bg-white flex flex-col rounded-b border-x shadow-lg shadow-cyan-500/50 ">
        <div id={"export-transfer-product-scroll"} className="flex flex-col w-full overflow-y-auto">
            {provider.data.length > 0 &&
                <InfiniteScroll
                    style={{ overflow: "hidden" }}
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
                    scrollableTarget="export-transfer-product-scroll"
                >
                    {provider.data.map((item: TransferModel, index) =>
                        <button
                            onClick={() => onSelectItem(item)}
                            key={index} className="text-ellipsis overflow-hidden w-full flex flex-row px-3 py-2 hover:bg-gray-100 space-x-1.5 border-b-[1px] border-gray-100">
                            <div className="flex flex-col w-1/3 text-left space-y-1">
                                <span className="text-lmd font-medium text-black">{item.code}</span>
                                <span className="text-lxs text-gray-700">{t("date_create_at")}: {moment(item.created_at).format("hh:mm DD?MM?YY")}</span>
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

