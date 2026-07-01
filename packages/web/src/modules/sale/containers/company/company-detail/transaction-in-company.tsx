import { CompanyDetailTransactionContext, CompanyDetailTransactionContextType, CompanyDetailTransactionFilterType, CompanyDetailTransactionProvider, useCompanyDetailContext } from "core-modules";
import { observer } from 'mobx-react';
import { useTranslation } from "react-i18next";
import { BaseList2 } from "src/based/containers/base-list-2";
import { ItemTransactionCompanyDetail } from "src/modules/sale/components/company/company-detail/item-transaction-company";
import { TitleListTransactionCompanyDetail } from "src/modules/sale/components/company/company-detail/title-transaction-company";
import { IconBase } from "web-components";

const EmptyCompanyDetailOrder = () => {
    const [t, i18n, ready] = useTranslation('company', { keyPrefix: 'detail' });

    return (
        <div className="flex flex-col justify-center items-center gap-3 h-[350px]">
            <IconBase icon="cashflow-outline" color="#CBCBCB" className="w-[60px] h-[60px]" />
            <span className="text-lmd text-gray-500">{t('there_are_no_transaction_yet')}</span>
        </div>
    )
}


export const TransactionInCompany = observer(({ }) => {
    const { companyId } = useCompanyDetailContext();
    const [t, i18n, ready] = useTranslation('company', { keyPrefix: 'detail' });

    return (
        <div className="w-ful h-full">
            <CompanyDetailTransactionProvider object_id={Number(companyId)} object_type={2}>
                <BaseList2<CompanyDetailTransactionFilterType, CompanyDetailTransactionContextType>
                    renderItem={(item, index) => <ItemTransactionCompanyDetail item={item} index={index} />}
                    context={CompanyDetailTransactionContext}
                    label={t('transaction')?.toLocaleLowerCase() || ''}
                    advanceHeader={<div></div>}
                    renderTitle={<TitleListTransactionCompanyDetail />}
                    renderEmpty={<EmptyCompanyDetailOrder />}
                />
            </CompanyDetailTransactionProvider>
        </div>
    );
})
