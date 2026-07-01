import { Dropdown, Spin, Tabs } from "antd";
import classNames from "classnames";
import { ContactModel, CustomerModel } from "core-model";
import { ListContactProvider, ListCustomerProvider } from "core-modules";
import { debounce } from "debounce";
import { observer } from "mobx-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import InfiniteScroll from "react-infinite-scroll-component";
import { IconBase } from "web-components";
interface IProps {
    onSelect?: (item: CustomerModel, type: "lead" | "customer") => void;
    isFirstSearch?: boolean;
    onBlur?: () => void;
    placeholder?: string;
    excludeIds?: number[];
    label?: string;
    item?: CustomerModel;
    id?: number;
    disabled?: boolean;
}
export const SelectCreatorCustomerWarehouseContainer = observer(({ excludeIds, id, placeholder, label, onSelect, isFirstSearch, onBlur, item, disabled }: IProps) => {
    const [t, i18n, ready] = useTranslation('common')
    const [isActiveDropdonw, setActiveDropdonw] = useState(false);
    const [keyword, setKeyword] = useState("");
    const [isActiveSearch, setActiveSearch] = useState(false)
    const inputRef = useRef<any>();

    let contactProvider = useMemo(() => {
        let p = new ListContactProvider();
        return p;
    }, [])

    let customerProvider = useMemo(() => {
        let p = new ListCustomerProvider();
        return p;
    }, [])


    useEffect(() => {
        if (isActiveDropdonw) {
            inputRef.current.value = keyword;
            contactProvider.refreshData();
            customerProvider.refreshData();
        }

    }, [isActiveDropdonw])

    useEffect(() => {
        if (keyword) {
            contactProvider.setFilter({ query: keyword });
            customerProvider.setFilter({ query: keyword });

        }
        contactProvider.refreshData();
        customerProvider.refreshData();
    }, [keyword])

    const onChangeKeyword = debounce((value) => {
        setKeyword(value)
    }, 500)
    const onSelectItem = (item: CustomerModel | ContactModel, type: "lead" | "customer") => {
        let model = new CustomerModel();
        if (type === "customer") {
            Object.assign(model, item);
            onSelect && onSelect(model, "customer")
        } else {
            Object.assign(model, item);
            let temp = item as ContactModel;
            model.fullname = temp.fullname;
            onSelect && onSelect(model, "lead")
        }

        setActiveSearch(false)
        setActiveDropdonw(false)
    }

    const renderView = () => {
        let object = item;
        // if (!item) {
        //     object = customer.find(x => x.id === id);
        // }
        // if (!object) {
        //     object = contact.find(x => x.id === id);
        // }
        return (
            <div className="w-full group2 flex flex-col items-start space-y-2">
                <div className="text-md font-normal flex flex-col bg-gray-50 text-black w-full py-[8px] px-[12px]" onClick={(e) => e.stopPropagation()}>
                    <span className="font-medium text-lmd">{object?.fullname}</span>
                    <span className="font-normal text-lmd">{object?.phone_number}</span>
                    <span className="font-normal text-lmd">{object?.address}</span>
                </div>
                {!disabled &&
                    <button
                        onClick={() => {
                            setActiveSearch(true)
                            setTimeout(() => {
                                inputRef.current?.focus()
                            }, 200)
                        }}
                        className="underline text-blue-400 text-lsm"
                    >
                        {t("select_other_customer")}
                    </button>
                }
            </div>
        )
    }

    return (
        <div className="relative w-full flex-col flex">
            <Dropdown
                disabled={disabled}
                overlayStyle={{ zIndex: 99999 }}
                placement='bottomLeft'
                trigger={['click']}
                dropdownRender={() =>
                    <RenderDrop
                        customerProvider={customerProvider}
                        contactProvider={contactProvider}
                        excludeIds={excludeIds}
                        onSelectItem={onSelectItem}
                    />}
                open={isActiveDropdonw}
                onOpenChange={(value) => {
                    setActiveDropdonw(value)
                    setActiveSearch(value)
                }}
            >
                {(!isActiveSearch) ? (
                    <div className="w-full">
                        {item || id ? (
                            renderView()
                        ) : (
                            <button className="w-[156px] h-[48px] flex flex-row items-center justify-center gap-2 py-[2px] border border-gray-100">
                                <IconBase icon="handover-outline" size={"16px"} />
                                <span className="font-normal text-md text-black">{label || ''}</span>
                            </button>
                        )}
                    </div>
                )
                    :
                    <div onClick={() => {
                        setActiveDropdonw(true)
                        setTimeout(() => {
                            inputRef.current.focus();
                        }, 300)
                    }}>
                        <input
                            autoFocus
                            placeholder={placeholder || t('choice') || ""}
                            ref={inputRef}
                            // onBlur={onBlurChange}
                            onChange={(e) => {
                                onChangeKeyword(e.target.value)
                            }}
                            className={`focus:outline-none bg-transparent text-black text-md
                    border-b-[1px] border-gray-100 w-full hover:none`}
                            // onFocus={() => {
                            //     setActiveDropdonw(true);
                            // }}
                            onClick={(e) => {
                                e.stopPropagation();
                            }}
                        />
                    </div>
                }
            </Dropdown>
        </div >
    );
})

const RenderDrop = observer(({ customerProvider, contactProvider, excludeIds, onSelectItem }) => {
    const [t, i18n, ready] = useTranslation('common')
    const [activeIndex, setActiveIndex] = useState("0");

    return <div onClick={(e) => e.stopPropagation()} className="w-[400px] h-[300px] bg-white border">
        <Tabs
            hideAdd
            style={{ minHeight: 0 }}
            tabBarGutter={12}

            tabBarStyle={{ marginBottom: 0, paddingInline: 12, paddingBottom: 0, height: 32 }}
            onChange={(index) => {

                setActiveIndex(index);
            }}
            activeKey={activeIndex}
            moreIcon={false}
        >

            <Tabs.TabPane
                tab={t("contact")}
                key={"0"}
            >
                <div id={"contact-select-scroll"} className="flex flex-col h-full w-full overflow-y-auto">
                    {contactProvider.data.length > 0 &&
                        <InfiniteScroll
                            dataLength={contactProvider.data.length} //This is important field to render the next data
                            next={() => {
                                contactProvider.fetchMore();
                            }}
                            scrollThreshold={-50}
                            hasMore={contactProvider.hasMore}
                            // refreshFunction={data_provider.refreshData}
                            loader={<div className="w-full items-center justify-center flex">
                                <Spin />
                            </div>}
                            scrollableTarget="contact-select-scroll"
                        >
                            {contactProvider.data.map((obj: ContactModel, index) =>
                                <button
                                    onClick={() => onSelectItem(obj, "lead")}
                                    key={index} className="h-[50px] text-ellipsis items-center overflow-hidden border-b border-gray-100 flex-none w-full flex flex-row px-3 py-1 hover:bg-gray-100 space-x-1.5">
                                    <div className="flex flex-col items-start">
                                        <span className="font-medium">{obj?.fullname}</span>
                                        <div className="flex flex-col">
                                            {obj?.phone_default &&
                                                <span className="text-lxs">{obj?.phone_number}</span>
                                            }
                                            {obj?.default_address &&
                                                <span className="text-lxs"> {obj?.default_address.address}, {obj?.default_address.ward}, {obj?.default_address.district}, {obj?.default_address.province}</span>
                                            }
                                        </div>
                                    </div>
                                </button>
                            )}
                        </InfiniteScroll>
                    }
                    {contactProvider.data.length == 0 && !contactProvider.isFetchData &&
                        <div className="flex flex-col items-center justify-center h-[300px]">
                            <span>{t("data_not_found")}</span>
                        </div>
                    }
                    {contactProvider.isFetchData &&
                        <div className={classNames("w-full items-center justify-center flex ", { "h-[300px]": contactProvider.data.length === 0 })}>
                            <Spin />
                        </div>
                    }
                </div>

            </Tabs.TabPane >
            <Tabs.TabPane
                tab={t("customer")}
                key={"1"}
            >
                <div id={"customer-select-scroll"} className="flex flex-col h-full w-full overflow-y-auto">
                    {customerProvider.data.length > 0 &&
                        <InfiniteScroll
                            dataLength={customerProvider.data.length} //This is important field to render the next data
                            next={() => {
                                customerProvider.fetchMore();
                            }}
                            scrollThreshold={-50}
                            hasMore={customerProvider.hasMore}
                            // refreshFunction={data_provider.refreshData}
                            loader={<div className="w-full items-center justify-center flex">
                                <Spin />
                            </div>}
                            scrollableTarget="customer-select-scroll"
                        >
                            {customerProvider.data.map((obj: CustomerModel, index) =>
                                <button
                                    onClick={() => onSelectItem(obj, "customer")}
                                    key={index} className="min-h-[50px] text-ellipsis items-center overflow-hidden border-b border-gray-100 flex-none w-full flex flex-row px-3 py-1 hover:bg-gray-100 space-x-1.5">
                                    <div className="flex flex-col items-start">
                                        <span className="font-medium">{obj?.fullname}</span>
                                        <div className="flex flex-col">
                                            {obj?.phone_default &&
                                                <span className="text-lxs">{obj?.phone_number}</span>
                                            }
                                            {obj?.default_address &&
                                                <span className="text-lxs"> {obj?.default_address.address}, {obj?.default_address.ward}, {obj?.default_address.district}, {obj?.default_address.province}</span>
                                            }
                                        </div>
                                    </div>
                                </button>
                            )}
                        </InfiniteScroll>
                    }
                    {customerProvider.data.length == 0 && !customerProvider.isFetchData &&
                        <div className="flex flex-col items-center justify-center h-[300px]">
                            <span>{t("data_not_found")}</span>
                        </div>
                    }
                    {customerProvider.isFetchData &&
                        <div className={classNames("w-full items-center justify-center flex ", { "h-[300px]": customerProvider.data.length === 0 })}>
                            <Spin />
                        </div>
                    }
                </div>
            </Tabs.TabPane >
        </Tabs>
    </div>
})