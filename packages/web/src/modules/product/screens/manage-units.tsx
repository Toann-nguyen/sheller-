
import { StatusAdvance } from 'core-assets';
import { ManageUnitModel } from 'core-model';
import { CreateUnitProvider, ManageUnitContext, ManageUnitContextType, MangeUnitContextProvider } from 'core-modules';
import { observer } from 'mobx-react';
import { useTranslation } from 'react-i18next';
import { BaseList2 } from 'src/based/containers/base-list-2';
import { ManageUnitFilterDefualt } from '../components/manage-units/manage-unit-filter-default';
import { UnitItem } from '../components/manage-units/unit-item';
import { CreateNewUnit } from '../containers/manage-units/create-new-unit';
import { ManageUnitHeader } from '../containers/manage-units/manage-unit-header';

export const ManageUnitScreen = observer(() => {
    const [t, i18n, ready] = useTranslation('product', { keyPrefix: "manage_units" });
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
        <MangeUnitContextProvider>
            <CreateUnitProvider>
                <BaseList2<ManageUnitModel, ManageUnitContextType>
                    filterDefault={<ManageUnitFilterDefualt context={ManageUnitContext} />}
                    header={<ManageUnitHeader context={ManageUnitContext} />}
                    create={
                        <CreateNewUnit context={ManageUnitContext} />
                    }
                    renderItem={(item, index) => <UnitItem item={item} key={index} context={ManageUnitContext} />}
                    context={ManageUnitContext}
                    label={t('unit') || ''}
                    dataSort={dataSort}
                />
            </CreateUnitProvider>
        </MangeUnitContextProvider>

    )
});
