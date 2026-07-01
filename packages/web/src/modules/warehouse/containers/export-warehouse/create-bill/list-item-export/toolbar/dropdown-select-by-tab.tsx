import { Spin, Tabs } from "antd";
import classNames from "classnames";
import { REFERENCE_SUBTAB } from "core-model";
import { ListPackageWarehouseProvider, ListProductVariantOnlyProvider, useCreateExportWarehousesContext } from "core-modules";
import { IProduct, PackageExport } from "core-server";
import { observer } from "mobx-react";
import { useEffect, useMemo, useState } from "react";
import Barcode from "react-barcode";
import { useTranslation } from "react-i18next";
import InfiniteScroll from "react-infinite-scroll-component";
import { ImageView } from "web-components";


interface IProps {
    onSelect?: (item: (IProduct | PackageExport)[]) => void;
    keyword?: string;
}

interface ISelectProductProps {
    onSelect?: (item: IProduct[]) => void;
    keyword?: string;
}

interface ISelectPackageProps {
    onSelect?: (item: PackageExport[]) => void;
    keyword?: string;
}


export const TabSelect = observer((props: IProps) => {
    const [t, i18n, ready] = useTranslation('common')
    const [tlist] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });
    const { data } = useCreateExportWarehousesContext()
    const [indexTab, setActiveIndex] = useState(data.reference_subtab || REFERENCE_SUBTAB.TRANSFER_REASON_TYPE_PRODUCT)
    const dataTab = [
        {
            key: REFERENCE_SUBTAB.TRANSFER_REASON_TYPE_PRODUCT,
            label: tlist('product'),
        },

        {
            key: REFERENCE_SUBTAB.TRANSFER_REASON_TYPE_PACKAGE,
            label: tlist('package'),
        },
    ]

    const handleDisableTabSelect = (tabKey) => {
        let isDisable = false
        if (data.reference_subtab != tabKey && data.data_transfer && data.data_transfer?.length > 0) {
            isDisable = true
        }
        return isDisable
    }

    const renderTab = (props, id) => {
        switch (id) {
            case 1:
                return <SelectProduct onSelect={props.onSelect} keyword={props.keyword} />
            case 2:
                return <SelectPackage onSelect={props.onSelect} keyword={props.keyword} />
            default:
                return null;
        }
    };

    // useEffect(() => {
    //     data.reference_subtab = indexTab
    // }, [indexTab])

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
                    {renderTab(props, item.key)}
                </Tabs.TabPane>
            )
            }
        </Tabs >
    )
})

const SelectProduct = observer(({ onSelect, keyword }: ISelectProductProps) => {
    const [t, i18n, ready] = useTranslation('common')
    const { data } = useCreateExportWarehousesContext()
    let provider = useMemo(() => {
        let p = new ListProductVariantOnlyProvider();
        p.pageSize = 5;
        p.filter = { type: "bundle,group,simple" }
        return p;
    }, [])

    useEffect(() => {
        provider.refreshData();
    }, [])

    useEffect(() => {
        provider.setFilter({ ...provider.filter, query: keyword, is_service: 0 })
        provider.refreshData()
    }, [keyword])

    const onSelectItem = (item: IProduct) => {
        onSelect && onSelect([item])
    }

    const renderQuantityUnit = (item) => {
        const warehouse = data.warehouse?.id && item.qty?.find(x => String(x.warehouse_id) == String(data.warehouse?.id))?.qty_detail;

        let lstTemp = item.counting_units.map((unit) => {
            let lstTotalQty: any[] = [];
            for (let index = 0; index < item.qty.length; index++) {
                const element = item.qty[index];
                lstTotalQty = [...lstTotalQty, ...element?.qty_detail?.available];
            }
            let totalWithUnit = lstTotalQty.filter(x => x.counting_unit_id == unit.id).map(x => x.qty).reduce((a, b) => a + b, 0);
            let obj = {
                available: warehouse?.available?.find(x => x.counting_unit_id == unit.id)?.qty || 0,
                saleable: warehouse?.saleable?.find(x => x.counting_unit_id == unit.id)?.qty || 0,
                totalAvailable: totalWithUnit,
                ...unit,
            }
            return obj;
        })
        return <div>
            {lstTemp.map((unit, i) =>
                <div key={i} className="text-lxs space-x-3">
                    <span>{t('in_warehouse')}: {unit.available} {unit.name}/{unit.totalAvailable} {unit.name}</span>
                    <span>{t('saleable')}: {unit.saleable} {unit.name}</span>
                </div>
            )}
        </div>
    }

    const renderItem = (item, index) => {
        return <button
            onClick={() => onSelectItem(item)}
            key={index} className="text-ellipsis overflow-hidden w-full flex flex-row px-3 py-2 hover:bg-gray-100 space-x-1.5 border-b-[1px] border-gray-100">
            {item?.image_ids && item?.image_ids.length > 0 ?
                <ImageView id={item.image_ids[0]} className="w-16 h-9" />
                :
                <img className="w-16 h-9 border object-cover"
                    src="/images/logo.png"
                />
            }
            <div className="flex flex-col w-full text-left space-y-1">
                <span className="text-lmd font-medium text-black line-clamp-1">{item.name}</span>
                <span className="text-lxs">{item.sku}</span>
                <div className="flex flex-row w-full">
                    <div className="w-4/12">
                        <span className="text-lxs">{t('barcode')}: {item.barcode}</span>
                    </div>
                    <div className="w-8/12">
                        {renderQuantityUnit(item)}
                    </div>

                </div>
            </div>
        </button>
    }

    return <div onClick={(e) => e.stopPropagation()} className="w-[700px] h-[300px] bg-white flex flex-col rounded-b border-x shadow-lg shadow-cyan-500/50 ">
        <div id={"export-transfer-product-scroll"} className="flex flex-col w-full overflow-y-auto">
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
                    scrollableTarget="export-transfer-product-scroll"
                >
                    {provider.data.map((item, index) =>
                        renderItem(item, index)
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

const SelectPackage = observer(({ onSelect, keyword }: ISelectPackageProps) => {
    const [t, i18n, ready] = useTranslation('common')

    let provider = useMemo(() => {
        let p = new ListPackageWarehouseProvider();
        p.setFilter({
            status: 3,
        })
        p.pageSize = 5
        return p;
    }, [])

    useEffect(() => {
        provider.refreshData();
    }, [])

    useEffect(() => {
        provider.setFilter({ query: keyword, status: 3, })
        provider.refreshData()
    }, [keyword])

    const onSelectItem = (item: PackageExport) => {
        onSelect && onSelect([item])
    }

    return <div onClick={(e) => e.stopPropagation()} className="w-[900px] h-[300px] bg-white flex flex-col rounded-b  border-x shadow-lg shadow-cyan-500/50 ">
        <div id={"package-select-scroll"} className="flex flex-col w-full overflow-y-auto">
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
                    scrollableTarget="package-select-scroll"
                >
                    {provider.data.map((item: PackageExport, index) =>
                        <button
                            onClick={() => onSelectItem(item)}
                            key={index} className="text-ellipsis overflow-hidden w-full flex flex-row hover:bg-gray-100 space-x-1.5 border-b-[1px] border-gray-100">
                            <div className="flex flex-row w-full">
                                <Barcode value={item?.code || ""} width={1} height={28} displayValue={true} fontSize={10} marginLeft={0} />
                                <div className="flex flex-col flex-[0.5] items-start space-y-1 py-2">
                                    <span className="text-lmd font-medium">{item?.code}</span>
                                    <span className="text-lmd text-gray-700 ">#{item.order_info?.code}</span>
                                </div>
                                <div className="flex pt-2 flex-1 flex-col space-y-1 items-start">
                                    <span className="text-lmd font-medium">{t("shipping_to")}: {item.order_info?.shipping_address?.name} - {item.order_info?.shipping_address?.phone_number}</span>
                                    <span className="text-lmd font-normal">{t("address")} {item.order_info?.shipping_address?.ward}, {item.order_info?.shipping_address?.district}, {item.order_info?.shipping_address?.province}</span>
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