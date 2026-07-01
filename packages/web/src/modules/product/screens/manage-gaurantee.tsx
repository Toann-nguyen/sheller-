
import { StatusAdvance } from 'core-assets';
import { ManageGauranteeModel } from 'core-model';
import { CreateGauranteeProvider, ManageGauranteeContext, ManageGauranteeContextType, ManageGauranteeProvider } from 'core-modules';
import { observer } from 'mobx-react';
import { useTranslation } from 'react-i18next';
import { BaseList2 } from 'src/based/containers/base-list-2';
import { GauranteeItem } from '../components/manage-gaurantee/gaurantee-item';
import { ManageGauranteeFilterDefualt } from '../components/manage-gaurantee/manage-gaurantee-filter-default';
import { CreateNewGaurantee } from '../containers/manage-gaurantee/create-new-gaurantee';
import { ManageGauranteeHeader } from '../containers/manage-gaurantee/manage-gaurantee-header';

export const ManageGauranteeScreen = observer(() => {
    const [t, i18n, ready] = useTranslation('product', { keyPrefix: "manage_gaurantee" });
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
        <ManageGauranteeProvider>
            <CreateGauranteeProvider>
                <BaseList2<ManageGauranteeModel, ManageGauranteeContextType>
                    filterDefault={<ManageGauranteeFilterDefualt context={ManageGauranteeContext} />}
                    header={<ManageGauranteeHeader context={ManageGauranteeContext} />}
                    create={
                        <CreateNewGaurantee context={ManageGauranteeContext} />
                    }
                    renderItem={(item, index) => <GauranteeItem item={item} key={index} context={ManageGauranteeContext} />}
                    context={ManageGauranteeContext}
                    label={t('header') || ''}
                    dataSort={dataSort}
                />
            </CreateGauranteeProvider>
        </ManageGauranteeProvider>

    )
});
