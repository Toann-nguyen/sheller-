import { Dropdown, Spin } from "antd";
import classNames from "classnames";
import { CURRENCY_MONEY } from "core-assets";
import { currencyFormat } from "core-common";
import { MONEY_ACCOUNT_STATUS, MoneyAccountModel } from "core-model";
import { ListMoneyAccountProvider } from "core-modules";
import { debounce } from "lodash";
import { observer } from "mobx-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import InfiniteScroll from "react-infinite-scroll-component";
import { Colors } from "web-assets";
import { ImageView } from "web-components";
import { IconBase } from "../components/common";
interface IProps {
    onSelect?: (item: MoneyAccountModel) => void;
    data?: any;
    value?: MoneyAccountModel;
    enter_text: string;
}
export const DropdownSelectMoneyAccount = observer(({ onSelect, value, enter_text, data }: IProps) => {
    const [t, i18n, ready] = useTranslation('accountant', { keyPrefix: 'transfer_money' })
    const inputRef = useRef<any>();
    const [isActiveDropdown, setActiveDropdown] = useState(false);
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
            <SelectMoneyAccount
                onSelect={(item) => {
                    if (item?.balance !== undefined && (Number(item?.balance) > Number(data.amount))) {
                        data.err_amount = undefined
                    }
                    data.err_source_account = undefined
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
                (
                    value ? <div className={classNames("bg-gray-50 py-2 px-2.5 flex items-center justify-between min-w-[600px] cursor-pointer",
                        { "border border-red-400": data.err_amount }
                    )}>
                        <div className="flex flex-row items-center gap-2">
                            <ImageView src={value?.bank_logo} className="bg-white border border-gray-100 px-0.5 py-1 w-[81.33px] h-[32px] object-cover" />
                            <div className="flex flex-col gap-1">
                                <span className="text-lmd text-gray-900">{value?.owner} ({value?.account_type?.text})</span>
                                <span className="text-lxs text-gray-500">{value?.number}</span>
                            </div>
                        </div>
                        <div className="flex items-center gap-4">
                            <span className="text-lmd font-medium text-gray-700">{currencyFormat(Number(value?.balance))} {CURRENCY_MONEY.VND}</span>
                            <IconBase icon="arrowdown" size={16} color={Colors.gray[500]} />
                        </div>
                    </div>
                        :
                        <div className="flex flex-col">
                            <div className="w-[600px] flex items-center justify-between border-b border-gray-100 focus:border-blue-600 cursor-pointer">
                                <span className="text-gray-400 text-md">{enter_text}</span>
                                <button className="h-5 w-5 rounded-full hover:bg-gray-50 hover:text-green-500">
                                    <IconBase icon="arrowdown" size={16} color={"currentColor"} />
                                </button>
                            </div>
                            {data.err_source_account && <span className="text-red-400 text-xs">{t(data.err_source_account)}</span>}
                        </div>
                )
                :
                <div className="w-[600px] flex items-center border-b border-gray-100 focus:border-blue-600 text-md">
                    <input className="outline-none w-full "
                        placeholder={enter_text!}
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
    onSelect?: (item: MoneyAccountModel) => void;
    keyword?: string;
}
const SelectMoneyAccount = observer(({ onSelect, keyword }: ICustomerProps) => {
    const [t, i18n, ready] = useTranslation('common')

    let provider = useMemo(() => {
        let p = new ListMoneyAccountProvider();
        p.setFilter({
            is_active: MONEY_ACCOUNT_STATUS.ACTIVE
        })
        p.pageSize = 6;
        return p;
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

    const onSelectItem = (item: MoneyAccountModel) => {
        onSelect && onSelect(item)
    }

    return (
        <div className="min-w-[600px] h-[304px] ml-1 flex-col flex bg-white space-x-1 shadow-lg shadow-cyan-500/50  border">
            <div id={"scrollableSelectMoneyAccount"} className="z-20 w-full flex rounded-b flex-col overflow-y-auto "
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
                        loader={null}
                        scrollableTarget="scrollableSelectMoneyAccount"
                    >
                        {provider.data.map((item, index) =>
                            <button
                                onClick={() => onSelectItem(item)}
                                key={index} className="text-ellipsis overflow-hidden
                                items-center
                                 w-full flex flex-row py-2.5 px-3 hover:bg-gray-50 space-x-1.5 border-b border-gray-100">
                                <div className="w-full flex flex-col space-y-1 items-start ">
                                    <div className="w-full flex flex-row items-center gap-2">
                                        <ImageView src={item?.bank_logo} className="bg-white border border-gray-100  px-0.5 py-1 w-[88px] h-[46px] object-cover" />
                                        <div className="flex flex-col w-full ">
                                            <div className="text-llg text-left text-gray-900 font-medium">{item?.number}</div>
                                            <div className="text-lmd text-left text-gray-700">{item?.bank_name}</div>
                                            <div className="flex flex-row item-center justify-between">
                                                <span className="text-lmd text-gray-700">{item?.owner}</span>
                                                <span className="text-lmd text-gray-700 font-medium">{currencyFormat(Number(item?.balance))}</span>
                                            </div>
                                        </div>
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
                {!provider.isFetchData && provider.data?.length === 0 &&
                    <div className={classNames("w-full items-center justify-center flex flex-col h-[300px] gap-3")}>
                        <IconBase icon="card-outline" size={60} color={Colors.gray[300]} />
                        <span className="text-lmd text-gray-500">{t('there_are_no_accounts_yet')}</span>
                    </div>
                }
            </div>
        </div >
    );
})

