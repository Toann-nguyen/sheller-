import { StatusAdvance } from 'core-assets';
import { IStaffModel } from 'core-model';
import { StaffContext, StaffContextType, StaffProvider } from 'core-modules';
import { observer } from 'mobx-react';
import { useTranslation } from 'react-i18next';
import { BaseList2 } from 'src/based/containers/base-list-2';
import { ItemStaff } from '../components/staff/item-staff';
import { StaffCreateContainer } from '../containers/staff/staff-create-container';
import { StaffFilterDefaultContainer } from '../containers/staff/staff-filter-default-container';
import { StaffHeaderContainer } from '../containers/staff/staff-header-container';

export const StaffScreen = observer(() => {
    const [t, i18n, ready] = useTranslation('staff');
    const dataSort = [
        {
            key: '-' + StatusAdvance.created_at,
            label: t('ascName') || ''
        },
        {
            key: '+' + StatusAdvance.created_at,
            label: t('decsName') || ''
        }
    ];
    return (
        <StaffProvider>
            <BaseList2<IStaffModel, StaffContextType>
                filterDefault={<StaffFilterDefaultContainer context={StaffContext} />}
                header={<StaffHeaderContainer context={StaffContext} />}
                create={<StaffCreateContainer context={StaffContext} />}
                renderItem={(item, index) => <ItemStaff item={item} key={index} context={StaffContext} />}
                context={StaffContext}
                label={t('staff_account') || ''}
                dataSort={dataSort}
            />
        </StaffProvider>
    );
});
