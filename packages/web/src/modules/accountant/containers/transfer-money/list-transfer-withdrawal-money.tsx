import { TransferWithdrawalMoneyModel } from "core-model";
import { CreateTransferWithdrawalMoneyProvider, TransferWithdrawalMoneyContext, TransferWithdrawalMoneyContextType, TransferWithdrawalMoneyProvider } from "core-modules";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { BaseList2 } from "src/based/containers/base-list-2";
import { EmptyListTransferWithdrawalMoney } from "../../components/transfer-money/empty-list-transfer-withdrawal-money";
import { ItemTransferWithdrawalMoney } from "../../components/transfer-money/item-transfer-withdrawal-money";
import { TransferWithdrawalMoneyFilterDefaultContainer } from "./transfer-withdrawal-money-filter-default-container";


export const ListTransferWithdrawalMoney = observer(() => {
    const [t, i18n, ready] = useTranslation('accountant', { keyPrefix: 'transfer_money' });
    const dataSort = [
        {
            key: '+' + "created_at",
            label: t('ascDate') || ''
        },
        {
            key: '-' + "created_at",
            label: t('descDate') || ''
        }
    ];
    return (
        <TransferWithdrawalMoneyProvider>
            <CreateTransferWithdrawalMoneyProvider>
                <BaseList2<TransferWithdrawalMoneyModel, TransferWithdrawalMoneyContextType>
                    filterDefault={<TransferWithdrawalMoneyFilterDefaultContainer context={TransferWithdrawalMoneyContext} />}
                    renderItem={(item, index) => <ItemTransferWithdrawalMoney item={item} key={index} context={TransferWithdrawalMoneyContext} />}
                    context={TransferWithdrawalMoneyContext}
                    label={t('title').toLocaleLowerCase()}
                    dataSort={dataSort}
                    renderEmpty={<EmptyListTransferWithdrawalMoney />}
                />
            </CreateTransferWithdrawalMoneyProvider>
        </TransferWithdrawalMoneyProvider>
    );
});