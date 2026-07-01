import { Dropdown, Spin } from "antd";
import classNames from "classnames";
import { currencyFormat } from "core-common";
import { ExpenditureType, SpendingPlanModel } from "core-model";
import { ListExpenseSheetsProvider } from "core-modules";
import { debounce } from "lodash";
import { observer } from "mobx-react";
import moment from "moment";
import { useEffect, useMemo, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import InfiniteScroll from "react-infinite-scroll-component";
import { Colors } from "web-assets";
import { IconBase } from "web-components";
interface IProps {
    onSelect?: (item: SpendingPlanModel) => void;
    data?: any;
    isFirstSearch?: boolean;
    showButtonAdd?: boolean;
    value?: SpendingPlanModel;
    onBlur?: () => void;
    enter_text: string;
    context?: any;
}

export const DropdownSelectExpenseSheets = observer(({ onSelect, value, enter_text, isFirstSearch, data }: IProps) => {
    const [t, i18n, ready] = useTranslation('accountant', { keyPrefix: 'transfer_money' })
    const [isActiveDropdown, setActiveDropdown] = useState(false);
    const inputRef = useRef<any>();
    const [keyword, setKeyword] = useState('');

    const onChangeKeyword = debounce((value) => {
        setKeyword(value)
    }, 500)


    useEffect(() => {
        if (isActiveDropdown && inputRef.current) {
            inputRef.current.focus();
            setKeyword('')
        }
    }, [isActiveDropdown]);

    const onBlurChange = () => {
        setTimeout(() => {
            setKeyword('')
        }, 300)
    }

    return <Dropdown
        dropdownRender={()=>
            <SelectExpenseSheet
                onSelect={(item) => {
                    data.err_expense_sheet = undefined
                    onSelect && onSelect(item)
                    setActiveDropdown(false)
                }}
                keyword={keyword}
            />
        }
        open={isActiveDropdown}
        placement='bottom'
        trigger={['click']}
        arrow={{ pointAtCenter: true }}
        onOpenChange={(value) => setActiveDropdown(value)}
    >
        {
            !isActiveDropdown ?
                <div className="w-[340px] flex flex-col gap-0.5">
                    <div className={classNames("w-full flex items-center gap-3 cursor-pointer group",
                        { 'border-b border-gray-100': !value?.code }
                    )}>
                        <span className={classNames("h-5 w-full", { 'text-gray-400': !value?.code })}>
                            {`${value?.code ? `#${value?.code}` : enter_text}`}
                        </span>

                        <button className={classNames("h-5 w-5 rounded-full hover:bg-gray-50 hover:text-green-500 group-hover:visible", {
                            "invisible": value?.code
                        })}>
                            <IconBase icon="arrowdown" size={16} color={"currentColor"} />
                        </button>
                    </div>
                    {data.err_expense_sheet && <span className="text-red-400 text-xs">{t(data.err_expense_sheet)}</span>}
                </div>
                :
                <div className="w-[340px] flex items-center border-b border-gray-100 focus:border-blue-600">
                    <input className="outline-none w-full "
                        placeholder={enter_text}
                        ref={inputRef}
                        onBeforeInput={() => {
                            setActiveDropdown(true);
                        }}
                        onChange={(e) => {
                            // setActiveDropdown(true);
                            onChangeKeyword(e.target.value)
                        }}
                    />
                    <button className="h-5 w-5 rounded-full hover:bg-gray-50 hover:text-green-500">
                        <IconBase icon="arrowdown" size={16} color={"currentColor"} />
                    </button>
                </div>
        }
    </Dropdown >
})

interface ICustomerProps {
    onSelect?: (item: SpendingPlanModel) => void;
    keyword?: string;
    isCreate?: boolean;
}
const SelectExpenseSheet = observer(({ onSelect, keyword, isCreate }: ICustomerProps) => {
    const [t, i18n, ready] = useTranslation('common')

    let provider = useMemo(() => {
        let result = new ListExpenseSheetsProvider();
        result.setFilter({
            sort: "-created_at",
            status: ExpenditureType.EXPENSE_SHEET_WATTING_HANDLE,
        })
        result.pageSize = 6;
        return result;
    }, [])

    useEffect(() => {
        provider.refreshData();
    }, [])

    useEffect(() => {
        provider?.setFilter({
            ...provider.filter,
            query: keyword
        })
        provider?.refreshData();
    }, [keyword])

    const onSelectItem = (item: any) => {
        onSelect && onSelect(item)
    }

    return (
        <div className="w-[340px] h-[222px] bg-white shadow-lg shadow-cyan-500/50 border">
            <div className="w-full h-[222px] flex-col flex space-x-1 ">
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
                            {provider.data.map((item, index) =>
                                <button
                                    onClick={() => onSelectItem(item)}
                                    key={index} className="text-ellipsis overflow-hidden items-center w-full flex flex-row py-2.5 px-3 hover:bg-gray-50 space-x-1.5 border-b border-gray-100">
                                    <div className="flex flex-col space-y-1 items-start w-full ">
                                        <div className="flex flex-row space-x-2 items-center text-gray-900">
                                            <span
                                                className='text-llg font-medium'
                                            >
                                                #{item?.code}
                                            </span>
                                        </div>
                                        <div className="flex flex-row space-x-2 items-center justify-between w-full text-gray-700">
                                            <span
                                                className='text-lmd'
                                            >
                                                {moment(item?.payment_at).format("DD/MM/YYYY")}
                                            </span>
                                            <span
                                                className='text-lmd'
                                            >
                                                {currencyFormat(Number(item?.amount))}
                                            </span>
                                        </div>
                                    </div>
                                </button>
                            )}
                        </InfiniteScroll>
                    }
                    {provider?.isFetchData &&
                        <div className={classNames("w-full items-center justify-center flex ", { "h-[222px]": provider.data.length === 0 })}>
                            <Spin />
                        </div>
                    }
                    {!provider.isFetchData && provider.data?.length === 0 &&
                        <div className={classNames("w-full items-center justify-center flex flex-col h-[222px] gap-1")}>
                            <IconBase icon="card-outline" size={48} color={Colors.gray[300]} />
                            <span className="text-lmd text-gray-500">{t('there_are_no_expense_sheet_yet')}</span>
                        </div>
                    }
                </div>
            </div >
        </div>

    );
})
