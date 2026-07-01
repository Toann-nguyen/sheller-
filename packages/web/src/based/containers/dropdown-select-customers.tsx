import { Dropdown, Spin } from "antd";
import classNames from "classnames";
import { StatusAssign } from "core-assets";
import { CustomerModel } from "core-model";
import { ListCustomerProvider } from "core-modules";
import { debounce } from "debounce";
import { observer } from "mobx-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import InfiniteScroll from "react-infinite-scroll-component";
import { Colors } from "web-assets";
import { IconBase } from "../components/common";
interface IProps {
    onSelect?: (item: CustomerModel) => void;
    data?: any;
    isFirstSearch?: boolean;
    onBlur?: () => void;
    exclude_ids?: string;
}
export const DropdownSelectCustomer = ({ onSelect, onBlur, exclude_ids, isFirstSearch }: IProps) => {
    const [t, i18n, ready] = useTranslation('common')
    const [open, setOpen] = useState<boolean>(false);
    const [isActiveSearch, setActiveSearch] = useState(false)
    const [keyword, setKeyword] = useState();
    const [isActiveDropdonw, setActiveDropdonw] = useState(false);
    const inputRef = useRef<any>();

    const onChangeKeyword = debounce((value) => {
        setKeyword(value)
    }, 500)

    const onBlurChange = () => {
        setTimeout(() => {
            setActiveSearch(false)
            setActiveDropdonw(false)
            onBlur && onBlur()
        }, 300)
    }

    useEffect(() => {
        if (isFirstSearch) {
            setOpen(true)
            setActiveSearch(isFirstSearch);
        }

    }, [isFirstSearch])

    return <Dropdown
        dropdownRender={()=>
            <SelectCustomer
                keyword={keyword}
                exclude_ids={exclude_ids}
                onSelect={(item) => {
                    onSelect && onSelect(item)
                    setOpen(false)
                }} />
        }
        open={open}
        placement='bottom'
        trigger={['click']}
        arrow={{ pointAtCenter: true }}
        onOpenChange={(value) => setOpen(value)}
    >
        {!isActiveSearch ?
            <button className="items-center flex" onClick={() => setActiveSearch(true)}>
                <IconBase icon="add-outline" size={'12px'} color={Colors.blue[400]} />
                <span className="text-blue-400">{t("add")}</span>
            </button>
            :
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
                    border-b-[1px] border-gray-100
                    h-6 w-full hover:none`}
                onFocus={() => {
                    setActiveDropdonw(true);
                }}
            />
        }
    </Dropdown>
}

interface ICustomerProps {
    onSelect?: (item: CustomerModel) => void;
    keyword?: string;
    exclude_ids?: string;
}
const SelectCustomer = observer(({ onSelect, keyword, exclude_ids }: ICustomerProps) => {
    const [t, i18n, ready] = useTranslation('common')
    const [selectedItems, setSelectedItems] = useState<CustomerModel[]>([]);

    let provider = useMemo(() => {
        let p = new ListCustomerProvider();
        p.setFilter({ state: [StatusAssign.STATE_WAITING_ASSIGNMENT, StatusAssign.STATE_REVOKED] })
        p.pageSize = 6;
        return p;
    }, [])

    useEffect(() => {
        provider.refreshData();
    }, [])

    useEffect(() => {
        provider.setFilter({ ...provider.filter, query: keyword, exclude_ids: exclude_ids })
        provider.refreshData()
    }, [keyword, exclude_ids])



    const onSelectItem = (item: CustomerModel) => {
        onSelect && onSelect(item)
        // setSelectedItems([...selectedItems, item])
    }

    return (
        <div className="w-[230px] h-[250px] ml-1 flex-col flex bg-white space-x-1 shadow-lg shadow-cyan-500/50  border">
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
                                key={index} className="text-ellipsis overflow-hidden
                                items-center
                                 w-full flex flex-row p-3 hover:bg-gray-100 space-x-1.5">
                                <div className="flex flex-col items-start w-full ">
                                    <span
                                        className='text-lmd text-black font-medium line-clamp-1'
                                        style={{ wordBreak: 'break-all' }}
                                    >
                                        {item.name && item.name}
                                    </span>
                                </div>
                            </button>
                        )}
                        {/* {provider.data.map((item, index) => {
                            const isSelected = selectedItems.some(selectedItem => selectedItem.id === item.id);

                            if (!isSelected) {
                                return (
                                    <button
                                        onClick={() => onSelectItem(item)}
                                        key={index} className="text-ellipsis overflow-hidden items-center  w-full flex flex-row p-3 hover:bg-gray-100 space-x-1.5">
                                        <div className="flex flex-col items-start w-full ">
                                            <span
                                                className='text-lmd text-black font-medium line-clamp-1'
                                                style={{ wordBreak: 'break-all' }}
                                            >
                                                {item.name && item.name}
                                            </span>
                                        </div>
                                    </button>
                                );
                            }

                            return null;
                        })} */}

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

