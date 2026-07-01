import { Spin, Tabs } from "antd";
import classNames from "classnames";
import { CONTRACT_SUBJECT_TYPE, ContactModel, CustomerModel, REFERENCE_SUBTAB } from "core-model";
import { ListContactProvider, ListCustomerProvider, useCreateExportWarehousesContext } from "core-modules";
import { PackageExport } from "core-server";
import { observer } from "mobx-react";
import { useEffect, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import InfiniteScroll from "react-infinite-scroll-component";
import { Colors } from "web-assets";
import { IconBase } from "web-components";


interface IProps {
    onSelect?: (item: (ContactModel | CustomerModel), type: CONTRACT_SUBJECT_TYPE) => void;
    keyword?: string;
}

interface ISelectContactProps {
    onSelect?: (item: ContactModel, type: CONTRACT_SUBJECT_TYPE) => void;
    keyword?: string;
}

interface ISelectCustomerProps {
    onSelect?: (item: PackageExport, type: CONTRACT_SUBJECT_TYPE) => void;
    keyword?: string;
}


export const TabSelectContractSubject = observer((props: IProps) => {
    const [t, i18n, ready] = useTranslation('common')
    const [tlist] = useTranslation('contracts');
    const { data } = useCreateExportWarehousesContext()
    const [indexTab, setActiveIndex] = useState(data.reference_subtab || REFERENCE_SUBTAB.TRANSFER_REASON_TYPE_PRODUCT)
    const dataTab = [
        {
            key: REFERENCE_SUBTAB.TRANSFER_REASON_TYPE_PRODUCT,
            label: tlist('contact'),
        },

        {
            key: REFERENCE_SUBTAB.TRANSFER_REASON_TYPE_PACKAGE,
            label: tlist('customer'),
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
                return <SelectContact onSelect={props.onSelect} keyword={props.keyword} />
            case 2:
                return <SelectCustomer onSelect={props.onSelect} keyword={props.keyword} />
            default:
                return null;
        }
    };

    return (
        <Tabs
            className="w-[400px] h-[290px]"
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
                    <div className="w-full flex flex-row">
                        {dataTab.map((item, index) =>
                            <button
                                disabled={handleDisableTabSelect(item.key)}
                                key={index}
                                className={classNames("px-3 py-2 flex-1", { "border-b-[1px] border-blue-600": item.key === indexTab })}
                                onClick={(e) => {
                                    setActiveIndex(item.key)

                                    e.stopPropagation()
                                }}>
                                <span className={classNames("font-medium text-llg flex-1", { "text-blue-600": item.key === indexTab })} >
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
        p.pageSize = 5;
        return p;
    }, [])

    // useEffect(() => {
    //     provider.refreshData();
    // }, [])

    useEffect(() => {
        provider.setFilter({ ...provider.filter, query: keyword })
        provider.refreshData()
    }, [keyword])

    const onSelectItem = (item) => {
        onSelect && onSelect(item, CONTRACT_SUBJECT_TYPE.CONTACT)
    }

    return <div onClick={(e) => e.stopPropagation()} className="w-[400px] h-[290px] bg-white flex flex-col rounded-b border-x shadow-lg shadow-cyan-500/50 ">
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
                    {provider.data.map((item: ContactModel, index) =>
                        <button
                            onClick={() => onSelectItem(item)}
                            key={index} className="text-ellipsis overflow-hidden w-full flex flex-row hover:bg-gray-100 border-b-[1px] border-gray-100">
                            <div className="flex flex-col h-[60px] px-3 py-2 items-start">
                                <span className="text-lg font-medium">{item.fullname}</span>
                                <div className="flex flex-row items-center space-x-1">
                                    <IconBase
                                        icon="profile-outline"
                                        size={14}
                                        color={Colors.gray[500]}
                                    />
                                    <span className="text-gray-500">{item.phone_number || item.email}</span>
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
        p.setFilter({
            status: 3,
        })
        p.pageSize = 5
        return p;
    }, [])

    // useEffect(() => {
    //     provider.refreshData();
    // }, [])

    useEffect(() => {
        provider.setFilter({ query: keyword, status: 3, })
        provider.refreshData()
    }, [keyword])

    const onSelectItem = (item) => {
        onSelect && onSelect(item, CONTRACT_SUBJECT_TYPE.CUSTOMER)
    }

    return <div onClick={(e) => e.stopPropagation()} className="w-[400px] h-[290px] bg-white flex flex-col rounded-b  border-x shadow-lg shadow-cyan-500/50 ">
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
                    {provider.data.map((item: CustomerModel, index) =>
                        <button
                            onClick={() => onSelectItem(item)}
                            key={index} className="text-ellipsis overflow-hidden w-full flex flex-row hover:bg-gray-100 border-b-[1px] border-gray-100">
                            <div className="flex flex-col h-[60px] px-3 py-2 items-start">
                                <span className="text-lg font-medium">{item.fullname}</span>
                                <div className="flex flex-row items-center space-x-1">
                                    <IconBase
                                        icon="profile-outline"
                                        size={14}
                                        color={Colors.gray[500]}
                                    />
                                    <span className="text-gray-500">{item.phone_number || item.email}</span>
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