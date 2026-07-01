import { Spin } from "antd";
import classNames from "classnames";
import { CURRENCY_MONEY } from "core-assets";
import { currencyFormat } from "core-common";
import { ListMoneyAccountProvider, useCreateAdvanceRefundMoneyContext } from "core-modules";
import { observer } from "mobx-react";
import { useEffect, useMemo } from "react";
import { useTranslation } from "react-i18next";
import InfiniteScroll from "react-infinite-scroll-component";
import { Colors } from "web-assets";
import { IconBase, ImageView, ListEmpty } from "web-components";

interface IProps {
    value?: any;
    disable?: boolean;
    onSelectItem: (item: any) => void;
}

export const ListSourceAccountAdvanceMoney = observer(({ value, disable, onSelectItem }: IProps) => {
    const [t] = useTranslation('accountant', { keyPrefix: 'transfer_money' });
    const { data } = useCreateAdvanceRefundMoneyContext();
    let provider = useMemo(() => {
        let p = new ListMoneyAccountProvider();
        p.setFilter({
            is_active: 1,
        })
        p.pageSize = 12;
        return p;
    }, [])


    useEffect(() => {
        provider.refreshData();
    }, [])

    return (
        <div className="w-full h-[270px] ml-1 flex-col flex bg-white space-x-1 ">
            <div id={"scrollableSelectAssignCustomer"} className=" z-20 w-full flex flex-row gap-3 flex-wrap rounded-b overflow-y-auto "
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
                        scrollableTarget="scrollableSelectAssignCustomer"
                        className="flex flex-wrap gap-3"
                    >
                        {provider.data.map((item, index) => (
                            <div
                                className={`flex flex-row gap-2 rounded-sm px-3 py-2 min-w-[343px] w-[30%] cursor-pointer border 
                                 ${value?.id === item?.id && !disable ? ' border-blue-600 bg-blue-50' : 'border border-gray-100 bg-white'}
                                 ${!disable && 'hover:shadow-md'}
                                 `}
                                onClick={() => { !disable && onSelectItem(item) }}
                            >
                                <ImageView src={item?.bank_logo} className={`bg-white border border-gray-100  px-0.5 py-1 w-[88px] h-[46px] object-cover ${disable && 'opacity-50'}`} />
                                <div className="w-full flex flex-col gap-1">
                                    <span className={`text-lmd ${disable ? "text-gray-300" : "text-gray-700"}`}>{item?.owner}</span>
                                    <span className={`text-lmd ${disable ? "text-gray-300" : "text-gray-700"}`}>{item?.number}</span>
                                    <div className="w-full flex items-center justify-between mt-1">
                                        <span className={`text-lxs ${disable ? "text-gray-300" : "text-gray-500"}`}>{item?.account_type?.text}</span>
                                        <span className={`text-lmd font-medium ${disable ? "text-gray-300" : "text-gray-900"}`}>{currencyFormat(Number(item?.balance))} {CURRENCY_MONEY.VND}</span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </InfiniteScroll>
                }
                {provider.isFetchData &&
                    <div className={classNames("w-full items-center justify-center flex ", { "h-[300px]": provider.data.length === 0 })}>
                        <Spin />
                    </div>
                }
                {
                    provider.data.length === 0 && !provider.isFetchData && <div className="w-full items-center justify-center flex h-[300px]">
                        <ListEmpty
                            icon={<IconBase icon="card-outline" size="40px" color={Colors.gray[300]} />}
                            title={t('there_are_not_account_yet')}
                        />
                    </div>
                }
            </div>
        </div >
    );

})