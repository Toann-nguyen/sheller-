import { Spin } from "antd";
import classNames from "classnames";
import { TRANSFER_WITHDRAWAL_MONEY_TYPE } from "core-model";
import { ListMoneyAccountProvider, useCreateTransferWithdrawalMoneyContext } from "core-modules";
import { observer } from "mobx-react";
import { useEffect, useMemo } from "react";
import { useTranslation } from "react-i18next";
import InfiniteScroll from "react-infinite-scroll-component";
import { Colors } from "web-assets";
import { IconBase, ListEmpty } from "web-components";
import { ItemListAccountTransfer } from "../item-list-account-transfer";

interface IProps {
    classNameItem?: string;
    classNameContainer?: string;
    idActive?: number
}

export const ListSourceAccountTransferWithdrawalMoney = observer(({ classNameItem, classNameContainer, idActive }: IProps) => {
    const [t] = useTranslation('accountant', { keyPrefix: 'transfer_money' });
    const { data } = useCreateTransferWithdrawalMoneyContext();

    const handleChangeSelectMoneyAccount = (item) => {
        if (data.type === TRANSFER_WITHDRAWAL_MONEY_TYPE.BILL) {
            data.source_account_reference = item;
        }
        if (data.type === TRANSFER_WITHDRAWAL_MONEY_TYPE.INTERNAL_ACCOUNT) {
            data.destination_account_reference = item;
        }
        if (data.type === TRANSFER_WITHDRAWAL_MONEY_TYPE.OTHER) {
            data.destination_account_reference = item;
        }
    }

    let provider = useMemo(() => {
        let p = new ListMoneyAccountProvider();
        p.setFilter({
            is_active: 1,
        })
        p.pageSize = 100
        return p;
    }, [])

    useEffect(() => {
        provider.refreshData();
    }, [])

    useEffect(() => {
        if (idActive && provider.data.length > 0) {
            let findItem = provider.data.find(item => item.id == idActive);
            if (findItem) {
                handleChangeSelectMoneyAccount(findItem);
            } else {
                console.log("Item not found for idActive:", idActive);
            }
        }
    }, [idActive, JSON.stringify(provider.data)]);

    return (
        <div
            className={`w-full h-[270px] ml-1 flex-col flex bg-white space-x-1 ${classNameContainer}`}>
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
                            <ItemListAccountTransfer
                                item={item}
                                key={index}
                                value={data.type === TRANSFER_WITHDRAWAL_MONEY_TYPE.BILL ? data.source_account_reference : data.destination_account_reference}
                                onSelect={(item) => {
                                    handleChangeSelectMoneyAccount(item)
                                }}
                                disable={data.type === TRANSFER_WITHDRAWAL_MONEY_TYPE.INTERNAL_ACCOUNT && data.source_account_reference?.number === item.number}
                                classNameItem={classNameItem}
                            />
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