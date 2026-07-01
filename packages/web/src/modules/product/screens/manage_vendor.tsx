
import { StatusAdvance } from 'core-assets';
import { ManageVendorModel } from 'core-model';
import { CreateVendorProvider, ManageVendorContext, ManageVendorContextProvider, ManageVendorContextType } from 'core-modules';
import { observer } from 'mobx-react';
import { useTranslation } from 'react-i18next';
import { BaseList2 } from 'src/based/containers/base-list-2';
import { ManageVendorFilterDefualt } from '../components/manage-vendor.tsx/manage-vendor-filter-default';
import { VendorItem } from '../components/manage-vendor.tsx/vendor-item';
import { CreateNewVendor } from '../containers/manage-vendor/create-new-vendor';
import { ManageVendorHeader } from '../containers/manage-vendor/manage-vendor-header';

export const ManageVendorScreen = observer(() => {
    const [t, i18n, ready] = useTranslation('product', { keyPrefix: "manage_vendor" });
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
        <ManageVendorContextProvider>
            <CreateVendorProvider>
                <BaseList2<ManageVendorModel, ManageVendorContextType>
                    filterDefault={<ManageVendorFilterDefualt context={ManageVendorContext} />}
                    header={<ManageVendorHeader context={ManageVendorContext} />}
                    create={
                        <CreateNewVendor context={ManageVendorContext} />
                    }
                    renderItem={(item, index) => <VendorItem item={item} key={index} context={ManageVendorContext} />}
                    context={ManageVendorContext}
                    label={t('header') || ''}
                    dataSort={dataSort}
                />
            </CreateVendorProvider>
        </ManageVendorContextProvider>

    )
});
