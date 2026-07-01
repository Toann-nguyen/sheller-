import { StatusCompany } from 'core-assets';
import { CompanyModel } from 'core-model';
import { CompanyContext, CompanyContextType, CompanyProvider } from 'core-modules';
import { observer } from 'mobx-react';
import { useTranslation } from 'react-i18next';
import { BaseList2 } from 'src/based/containers/base-list-2';
import { CompanyHeaderContainer } from '../components/company/company-header-container';
import { ItemCompany } from '../components/company/item-company';
import { CompanyFilterDetaultContainer } from '../containers/company/company-filter-detault-container';
import { CreateCompanyContainer } from '../containers/company/create-company/create-company-container';
export const CompanyScreen = observer(() => {
    const [t, i18n, ready] = useTranslation('company', { keyPrefix: 'list' });
    const dataSort = [
        {
            key: '+' + StatusCompany.name,
            label: t('ascName') || ''
        },
        {
            key: '-' + StatusCompany.name,
            label: t('decsName') || ''
        }
    ];
    return (
        <CompanyProvider>
                <BaseList2<CompanyModel, CompanyContextType>
                    filterDefault={<CompanyFilterDetaultContainer context={CompanyContext} />}
                    // filter={<CompanyFilterDetaultContainer context={CompanyContext} />}
                    header={<CompanyHeaderContainer context={CompanyContext} />}
                    create={<CreateCompanyContainer context={CompanyContext} />}
                    renderItem={(item, index) => <ItemCompany item={item} key={index} context={CompanyContext} />}
                    context={CompanyContext}
                    label={t('title').toLocaleLowerCase()}
                    dataSort={dataSort}
                />
        </CompanyProvider>
    );
});
