import { Dropdown, Spin } from "antd";
import classNames from "classnames";
import { ListCategoryBillProvider } from "core-modules";
import { ACCCOUNTING_CATEGORY_TYPE, AccountingCategoryInfo } from "core-server";
import { debounce } from "debounce";
import { observer } from "mobx-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import InfiniteScroll from "react-infinite-scroll-component";
import { Colors } from "web-assets";
import { IconBase } from "../components/common";
interface IProps {
    onSelect?: (item: AccountingCategoryInfo) => void;
    data?: any;
    categoryParentId?: number;
    type: ACCCOUNTING_CATEGORY_TYPE
    isFirstSearch?: boolean;
    onBlur?: () => void;
    disabled?: boolean;
    showButtonAdd?: boolean;
    addButtonLabel?: string
    showArrowDown?: boolean;
    value?: AccountingCategoryInfo
    exclude_ids?: number[];
}
export const DropdownSelectAccountingCategory = ({ onSelect, onBlur, exclude_ids, isFirstSearch, type, disabled, showArrowDown = false, value, addButtonLabel, showButtonAdd = false, categoryParentId }: IProps) => {
    const [t, i18n, ready] = useTranslation('common')
    // const [open, setOpen] = useState<boolean>(false);
    const [isActiveSearch, setActiveSearch] = useState(false)
    const [keyword, setKeyword] = useState("");
    const [isActiveDropdonw, setActiveDropdonw] = useState(false);
    const inputRef = useRef<any>();

    const onChangeKeyword = debounce((value) => {
        setKeyword(value)
    }, 500)

    const onBlurChange = () => {
        setTimeout(() => {
            // setActiveSearch(false)   
            setKeyword("")
            setActiveDropdonw(false)
            onBlur && onBlur()
        }, 300)
    }

    useEffect(() => {
        if (isFirstSearch) {
            setActiveDropdonw(true)
            setActiveSearch(isFirstSearch);
        }

    }, [isFirstSearch])

    const onSelectItem = (item) => {
        onSelect && onSelect(item)
        setActiveSearch(false)
    }

    return <Dropdown
        dropdownRender={() =>
            <SelectAccountingCategory
                type={type}
                categoryParentId={categoryParentId}
                keyword={keyword}
                exclude_ids={exclude_ids}
                onSelect={(item) => {
                    onSelectItem(item)
                    setActiveDropdonw(false)
                }} />
        }
        open={isActiveDropdonw}
        placement='bottomCenter'
        trigger={['click']}
        disabled={disabled}
        arrow={{ pointAtCenter: true }}
        onOpenChange={(value) => setActiveDropdonw(value)}
    >
        {!isActiveSearch && showButtonAdd ?
            <button className="flex flex-row items-center space-x-1" onClick={() => setActiveSearch(true)}>
                <IconBase icon="add-outline" size={'12px'} color={Colors.blue[400]} />
                <span className="text-blue-400">{addButtonLabel ? addButtonLabel : t("add")}</span>
            </button>
            :
            <div className={classNames("flex flex-row items-center",
                { "border-b-[1px] border-gray-100": !isActiveDropdonw },
                { "border-b-[1px] border-blue-600": isActiveDropdonw },
            )}>
                {!isActiveDropdonw && value ?
                    <input
                        value={value.name}
                        placeholder={t('search') || ""}
                        ref={inputRef}
                        onBlur={onBlurChange}
                        onChange={() => { }}
                        className={`focus:outline-none bg-transparent focus:ring-2 
                       focus:ring-transparent text-black text-md
                       h-6 w-full hover:none`}
                    />
                    :
                    <div className="w-full "
                        onClick={(e) => {
                            e.stopPropagation()
                            setActiveDropdonw(true);
                            inputRef.current.focus()
                        }}
                    >
                        <input
                            placeholder={t('search') || ""}
                            ref={inputRef}
                            onBlur={onBlurChange}
                            onChange={(e) => {
                                onChangeKeyword(e.target.value)
                            }}
                            className={`focus:outline-none bg-transparent focus:ring-2 
                        focus:ring-transparent text-black text-md
                        h-6 w-full hover:none`}
                        // onFocus={() => {
                        //     setActiveDropdonw(true);
                        // }}
                        />
                    </div>
                }
                {showArrowDown && <IconBase icon="arrowdown" size={14} />}
            </div>
        }
    </Dropdown>
}

interface ICustomerProps {
    type: ACCCOUNTING_CATEGORY_TYPE
    onSelect?: (item: AccountingCategoryInfo) => void;
    keyword?: string;
    categoryParentId?: number;
    exclude_ids?: number[];
}
const SelectAccountingCategory = observer(({ onSelect, keyword, exclude_ids, type, categoryParentId }: ICustomerProps) => {
    const [t, i18n, ready] = useTranslation('common')

    let filter: any = {
        type: type,
    }
    if (categoryParentId) {
        filter = {
            ...filter,
            is_get_all: 1,
            parent_id: categoryParentId
        }
    }

    let provider = useMemo(() => {
        let p = new ListCategoryBillProvider();
        p.setFilter({ ...filter })
        p.pageSize = 25;
        return p;
    }, [type])

    useEffect(() => {
        provider.refreshData();
    }, [type,categoryParentId, exclude_ids])

    useEffect(() => {
        provider.setFilter({ ...provider.filter, query: keyword })
        provider.refreshData()
    }, [keyword])

    useMemo(async () => {
        await provider.refreshData()
        provider.data = provider.data.filter(x => !exclude_ids?.includes(x.id))
    }, [exclude_ids?.length])

    const onSelectItem = (item: AccountingCategoryInfo) => {
        onSelect && onSelect(item)
    }

    return (
        <div className="w-[350px] h-[250px] ml-1 flex-col flex bg-white space-x-1 shadow-lg shadow-cyan-500/50  border">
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
                                key={index} className="text-ellipsis overflow-hidden items-center
                                 w-full flex flex-row py-2.5 px-3 border-b border-gray-100 hover:bg-gray-100 space-x-1.5">
                                <div className="flex flex-col items-start space-y-1 w-full ">
                                    <div className="flex flex-row space-x-2 items-center">
                                        <span
                                            className='text-llg font-medium line-clamp-1'
                                        >
                                            {item.name}
                                        </span>
                                    </div>
                                </div>
                            </button>
                        )}
                    </InfiniteScroll>
                }
                {provider.isFetchData &&
                    <div className={classNames("w-[350px]  items-center justify-center flex ", { "h-[250px]": provider.data.length === 0 })}>
                        <Spin />
                    </div>
                }
            </div>
        </div >
    );
})

