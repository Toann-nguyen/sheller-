import { CreateStaffContextType, useCreateStaffContext } from 'core-modules';
import { observer } from 'mobx-react';
import { useTranslation } from 'react-i18next';
import { DropdownSelectRole } from '../../components/staff/dropdown-select-role';
import { ItemEmployeeRole } from '../../components/staff/item-employee-role';

export const SettingStaffRoleContainer = observer(() => {
    const [t, i18n, ready] = useTranslation('staff', { keyPrefix: 'create_staff' });
    const { data, onSubmit } = useCreateStaffContext() as CreateStaffContextType;

    return (
        <div className='w-full border-t border-gray-100'>
            <div className='w-full px-[13px] py-3'>
                <span className='font-medium text-llg'>{t('employee_role')}</span>
            </div>
            <div className='w-full bg-blue-50 py-[6px] flex flex-row'>
                <div className='w-[85px] flex-none flex flex-row justify-center items-center'>
                    <span className='font-medium text-lmd'>{t('numerical_order')}</span>
                </div>
                <div className='w-full flex flex-row'>
                    <div className='w-2/5'>
                        <span className='font-medium text-lmd'>{t('role')}</span>
                    </div>
                    <div className='w-3/5'>
                        <span className='font-medium text-lmd'>{t('work_address')}</span>
                    </div>
                </div>
            </div>
            {data.roles.length == 0 ? (
                <div className='w-[383px] ml-[85px] py-[6px]'>
                    <span className='font-normal text-lmd text-red-300'>{t('staff_no_role')}</span>
                    <DropdownSelectRole placeholder={t('enter_role')!} />
                    {data.err_roles && <span className=' font-normal text-lsm text-red-300'>{t(data.err_roles)}</span>}
                </div>
            ) : (
                data.roles.map((item, index) => <ItemEmployeeRole item={item} index={index} key={index} />)
            )}
        </div>
    );
});
