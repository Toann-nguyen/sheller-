import { CompanyDetailContractContext, CompanyDetailContractContextType, CompanyDetailContractFilterType, CompanyDetailContractProvider, useCompanyDetailContext } from "core-modules";
import { observer } from 'mobx-react';
import { useContext, useState } from "react";
import { useTranslation } from "react-i18next";
import { BaseList2 } from "src/based/containers/base-list-2";
import { ItemContractCompanyDetail } from "src/modules/sale/components/company/company-detail/item-contract-company";
import { TitleListContractCompanyDetail } from "src/modules/sale/components/company/company-detail/title-list-contract-company";
import { Colors } from "web-assets";
import { IconBase } from "web-components";

const EmptyCompanyDetailContract = ({handleOpenPageAddContract}) => {
    const [t, i18n, ready] = useTranslation('company', { keyPrefix: 'detail' });

    return (
        <>
            <div className="flex flex-col justify-center items-center gap-3 h-[350px]">
                <IconBase icon="contract-outline" color="#CBCBCB" className="w-[60px] h-[60px]" />
                <span className="text-lmd text-gray-500">{t('there_are_no_contract_yet')}</span>
                <button
                    onClick={() => {
                        handleOpenPageAddContract()
                    }}
                    className="h-8 flex items-center justify-center border border-blue-600 text-blue-600 rounded-sm hover:bg-blue-600 hover:text-white px-3 py-2"
                >
                    {t('add_contract')}
                </button>
            </div>
        </>
    )
}

const ButtonAddContract = ({ context, handleOpenPageAddContract }) => {
    const { data } = useContext(context) as CompanyDetailContractContextType;
    const [t, i18n, ready] = useTranslation('company', { keyPrefix: 'detail' });

    return (
        <>
            {data.length > 0 && <button className="flex flex-row items-center space-x-1" onClick={() => handleOpenPageAddContract()}>
                <IconBase icon="add-outline" size={'16px'} color={Colors.blue[400]} />
                <span className="text-md text-blue-400">{t('add')}</span>
            </button>}
        </>
    )
}

export const ContractInCompany = observer(({ }) => {
    const { companyId } = useCompanyDetailContext();
    const [t, i18n, ready] = useTranslation('company', { keyPrefix: 'detail' });
    const [isOpenDropDown, setOpenDropdown] = useState<boolean>(false)
    const handleOpenPageAddContract = () => {
        const currentOrigin = window.location.origin;
        window.open(`${currentOrigin}/sale/contracts`, '_blank');
    }
    return (
        <div className="w-full h-full">
            <CompanyDetailContractProvider object_id={Number(companyId)} object_type={2}>
                <BaseList2<CompanyDetailContractFilterType, CompanyDetailContractContextType>
                    renderItem={(item, index) => <ItemContractCompanyDetail item={item} index={index} context={CompanyDetailContractContext} />}
                    context={CompanyDetailContractContext}
                    label={t('contract')?.toLocaleLowerCase() || ''}
                    advanceHeader={<div></div>}
                    renderTitle={<TitleListContractCompanyDetail />}
                    renderEmpty={<EmptyCompanyDetailContract handleOpenPageAddContract={handleOpenPageAddContract} />}
                />
                <ButtonAddContract context={CompanyDetailContractContext} handleOpenPageAddContract={handleOpenPageAddContract}/>


            </CompanyDetailContractProvider>
        </div>
    );
})


