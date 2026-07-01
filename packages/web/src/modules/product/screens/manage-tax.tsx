
import { StatusAdvance } from 'core-assets';
import { ManageTaxModel } from 'core-model';
import { CreateTaxProvider, ManageTaxContext, ManageTaxContextProvider, ManageTaxContextType } from 'core-modules';
import { observer } from 'mobx-react';
import { useTranslation } from 'react-i18next';
import { BaseList2 } from 'src/based/containers/base-list-2';
import { ManageTaxFilterDefualt } from '../components/manage-tax/manage-tax-filter-default';
import { TaxItem } from '../components/manage-tax/tax-item';
import { CreateNewTax } from '../containers/manage-tax/create-new-tax';
import { ManageTaxHeader } from '../containers/manage-tax/manage-tax-header';

export const ManageTaxScreen = observer(() => {
    const [t, i18n, ready] = useTranslation('product', { keyPrefix: "manage_tax" });
    const dataSort = [
        {
            key: '-' + StatusAdvance.created_at,
            label: t('created_at_new') || ''
        },
        {
            key: '+' + StatusAdvance.created_at,
            label: t('created_at_old') || ''
        }
    ];
    return (
        <ManageTaxContextProvider>
            <CreateTaxProvider>
                <BaseList2<ManageTaxModel, ManageTaxContextType>
                    filterDefault={<ManageTaxFilterDefualt context={ManageTaxContext} />}
                    header={<ManageTaxHeader context={ManageTaxContext} />}
                    create={
                        <CreateNewTax context={ManageTaxContext} />
                    }
                    renderItem={(item, index) => <TaxItem item={item} key={index} context={ManageTaxContext} />}
                    context={ManageTaxContext}
                    label={t('tax_category') || ''}
                    dataSort={dataSort}
                    deleteMulti={true}
                />
            </CreateTaxProvider>
        </ManageTaxContextProvider>

    )
});
