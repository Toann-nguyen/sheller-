import classNames from 'classnames';
import { ManageCustomerGroupContext, ManageCustomerGroupContextType } from 'core-modules';
import { observer } from 'mobx-react';
import { useContext } from 'react';
import { useTranslation } from 'react-i18next';
import { Colors } from 'web-assets';
import { IconBase } from 'web-components';

interface IProps {
    context: any;
}

export const ManageCustomerGroupFilterDefualt = observer((context: IProps) => {
    const [t, i18n, ready] = useTranslation('customer', { keyPrefix: 'manage_customer_group' });
    const { filter, onRefresh } = useContext(
        ManageCustomerGroupContext
    ) as ManageCustomerGroupContextType;

    const dataFilter = [
        {
            id: 1,
            label: t('active')
        },
        {
            id: 0,
            label: t('lock')
        },
    ];

    return (
        <div className='flex flex-col w-full h-auto px-3 border-t-[1px] border-gray-100 pt-[10px]'>
            <div className='flex flex-row items-center mb-2'>
                <IconBase icon='diamond-outline' size={12} color={Colors.gray[500]} />
                <span className='text-lmd text-gray-500 ml-[2px] mr-3'>{t('status')}:</span>
                <div className='flex flex-row items-center space-x-2'>
                    {dataFilter.map((item, index) => (
                        <button
                            key={index}
                            className={classNames(
                                'flex items-center justify-center py-1 px-[10px] rounded-full',
                                { 'bg-gray-100 ': filter.is_active != item.id },
                                { 'bg-blue-50 ': filter.is_active == item.id }
                            )}
                            onClick={() => {
                                filter.is_active = item.id;
                                onRefresh();
                            }}
                        >
                            <span
                                className={classNames(
                                    'text-lmd text-blue-600',
                                    { 'text-gray-500': filter.is_active != item.id },
                                    { 'text-blue-600 font-medium': filter.is_active == item.id }
                                )}
                            >
                                {item.label}
                            </span>
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
});
