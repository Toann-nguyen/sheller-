import { TransferWithdrawalMoneyModel } from "core-model";
import { CreateTransferWithdrawalMoneyProvider, ExpenditureBillTransferMoneyContext, ExpenditureBillTransferMoneyContextType, ExpenditureBillTransferMoneyProvider } from "core-modules";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { BaseList2 } from "src/based/containers/base-list-2";
import { ItemExpenditureBillTransferMoney } from "../../components/transfer-money/item-expenditure-bill-transfer-money";
import { TitleListExpenditureBillTransferMoney } from "../../components/transfer-money/title-list-expenditure-bill-transfer-money";
import { ExpenditureBillTransferMoneyFilterDefaultContainer } from "./expenditure-bill-transfer-money-filter-default-container";


export const ListExpenditureBills = observer(() => {
    const [t, i18n, ready] = useTranslation('accountant', { keyPrefix: 'transfer_money' });
    const dataSort = [
        {
            key: '+' + "created_at",
            label: t('plan_asc_date') || ''
        },
        {
            key: '-' + "created_at",
            label: t('plan_desc_date') || ''
        }
    ];
    return (
        <ExpenditureBillTransferMoneyProvider>
            <CreateTransferWithdrawalMoneyProvider>
                <BaseList2<TransferWithdrawalMoneyModel, ExpenditureBillTransferMoneyContextType>
                    filterDefault={<ExpenditureBillTransferMoneyFilterDefaultContainer context={ExpenditureBillTransferMoneyContext} />}
                    renderItem={(item, index) => <ItemExpenditureBillTransferMoney item={item} key={index} />}
                    context={ExpenditureBillTransferMoneyContext}
                    label={t('title').toLocaleLowerCase()}
                    renderTitle={<TitleListExpenditureBillTransferMoney />}
                    dataSort={dataSort}
                    // renderEmpty={}
                />
            </CreateTransferWithdrawalMoneyProvider>
        </ExpenditureBillTransferMoneyProvider>
    );
});