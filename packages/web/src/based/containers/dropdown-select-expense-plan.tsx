import { Dropdown, Spin } from "antd";
import classNames from "classnames";
import { currencyFormatRound } from "core-common";
import { SpendingPlanModel } from "core-model";
import { ListExpensePlanProvider } from "core-modules";
import { debounce } from "debounce";
import { observer } from "mobx-react";
import moment from "moment";
import { useEffect, useMemo, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import InfiniteScroll from "react-infinite-scroll-component";
import { Colors } from "web-assets";
import { IconBase, InputEditing } from "../components/common";
interface IProps {
    onSelect?: (item: SpendingPlanModel) => void;
    data?: any;
    isFirstSearch?: boolean;
    showButtonAdd?: boolean;
    value?: SpendingPlanModel;
    onBlur?: () => void;
    exclude_ids?: string;
    enter_text: string;
    disabled?: boolean;
    context?: any;
}

export const DropdownSelectExpensePlan = observer(({ onSelect, value, enter_text, isFirstSearch, disabled }: IProps) => {
    const [t, i18n, ready] = useTranslation('common')
    const [isActiveDropdown, setActiveDropdown] = useState(false);
    const [isActiveSearch, setActiveSearch] = useState(false)
    const [keyword, setKeyword] = useState("")
    const inputRef = useRef<any>();
    const inputRef2 = useRef<any>(null);

    const onChangeKeyword = debounce((value) => {
        setKeyword(value)
    }, 400)

    const onSelectItem = (item) => {
        setActiveDropdown(false)
        onSelect && onSelect(item)
        setActiveSearch(false)
    }

    useEffect(() => {
        if (isFirstSearch) {
            setActiveSearch(true)
        }
    }, [isFirstSearch])


    const renderView = () => {
        return (
            <button onClick={(e) => {
                e.stopPropagation()
                setActiveSearch(true)
            }}>
                <InputEditing
                    disabled={disabled}
                    onBlur={() => { }}
                    value={value?.code || ""}
                />
            </button>
        )
    }

    return <Dropdown
        dropdownRender={()=>
            <SelectExpenseSheet
                keyword={keyword}
                onSelect={(item) => {
                    onSelectItem(item)
                }} />
        }
        disabled={disabled}
        open={isActiveDropdown}
        placement='bottom'
        trigger={['click']}
        arrow={{ pointAtCenter: true }}
        onOpenChange={(value) => {
            setActiveDropdown(value)
        }
        }
    >
        {(value && !isActiveSearch) ?
            renderView()
            :
            <div className={classNames("flex flex-row w-full justify-between items-center",
                { "border-b-[1px] border-gray-100": !isActiveDropdown },
                { "border-b-[1px] border-blue-600": isActiveDropdown },
            )}>
                <input
                    onBlur={() => setActiveSearch(false)}
                    onClick={(e) => {
                        e.preventDefault()
                    }}
                    onChange={(e) => {
                        onChangeKeyword(e.target.value)
                    }}
                    placeholder={t('search') || ""}
                    ref={inputRef}
                    className={`focus:outline-none bg-transparent text-left focus:ring-2
                   focus:ring-transparent text-black text-md
                   w-[340px] hover:none`}
                />
                <IconBase icon="arrowdown" size={16} color={Colors.gray[500]} />
            </div>

        }
    </Dropdown>
})

interface ICustomerProps {
    onSelect?: (item: SpendingPlanModel) => void;
    keyword?: string;
    isCreate?: boolean;
}
const SelectExpenseSheet = observer(({ onSelect, keyword, isCreate }: ICustomerProps) => {
    const [t, i18n, ready] = useTranslation('common')
    const [tab, setTab] = useState(1);
    let provider = useMemo(() => {
        let result = new ListExpensePlanProvider();
        result.pageSize = 6;
        return result;
    }, [tab])

    useEffect(() => {
        provider.refreshData();
    }, [tab, isCreate])

    useEffect(() => {
        provider?.setFilter({
            ...provider.filter,
            query: keyword
        })
        provider?.refreshData();
    }, [tab, keyword])

    const onSelectItem = (item: any) => {
        onSelect && onSelect(item)
    }

    return (
        <div className="w-full h-[222px] bg-white shadow-lg shadow-cyan-500/50 border">
            <div className="w-full h-[183px] flex-col flex space-x-1 ">
                <div id={"scrollableSelectExpenseSheets"} className="z-20 w-full flex rounded-b flex-col overflow-y-auto"
                >
                    {provider?.data?.length > 0 &&
                        <InfiniteScroll
                            dataLength={provider.data.length}
                            next={() => {
                                provider.fetchMore()
                            }}
                            scrollThreshold={-50}
                            hasMore={provider.hasMore}
                            // refreshFunction={provider.refreshData}
                            loader={null}
                            scrollableTarget="scrollableSelectExpenseSheets"
                        >
                            {provider.data.map((item: SpendingPlanModel, index) =>
                                <button
                                    onClick={() => onSelectItem(item)}
                                    key={index} className="text-ellipsis overflow-hidden items-center w-full flex flex-row py-2.5 px-3 hover:bg-gray-50 space-x-1.5 border-b border-gray-100">
                                    <div className="flex flex-col space-y-1 items-start w-full ">
                                        <div className="flex flex-row space-x-2 items-center justify-between text-gray-900">
                                            <span
                                                className='text-llg font-medium'
                                            >
                                                #{item?.code}
                                            </span>
                                            <span className="text-llg font-medium">{currencyFormatRound(item.expected_amount)}</span>
                                        </div>
                                        <div className="flex text-lmd flex-col items-start w-full text-gray-700 gap-1">
                                            <span>{t("content")}: {item.descriptions}</span>
                                            <span>{t("spending_deadline")}: {moment(item?.expected_date).format("DD/MM/YYYY")}</span>
                                            <span>{t("beneficiary")}: {item.receiver_name}</span>
                                        </div>
                                    </div>
                                </button>
                            )}
                        </InfiniteScroll>
                    }
                    {provider?.isFetchData &&
                        <div className={classNames("w-full items-center justify-center flex ", { "h-[183px]": provider.data.length === 0 })}>
                            <Spin />
                        </div>
                    }
                    {!provider.isFetchData && provider.data?.length === 0 &&
                        <div className={classNames("w-full items-center justify-center flex flex-col h-[183px] gap-1")}>
                            <IconBase icon="card-outline" size={48} color={Colors.gray[300]} />
                            <span className="text-lmd text-gray-500">{t('there_are_no_expense_sheet_yet')}</span>
                        </div>
                    }
                </div>
            </div >
        </div>
    );
})
