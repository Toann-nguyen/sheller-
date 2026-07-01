import { CargoReturnContext, CargoReturnContextType } from 'core-modules';
import { observer } from 'mobx-react';
import { useContext } from 'react';
import { useTranslation } from 'react-i18next';
import { Colors } from 'web-assets';
import { ButtonBase, IconBase } from 'web-components';
import { FilterSelectEmployeeCreated } from './filter-advance-goods-return/filter-select-employee-created';
import { FilterSelectShippingPartner } from './filter-advance-goods-return/filter-select-shipping-partner';
import { FilterSelectUsersCreated } from './filter-advance-goods-return/filter-select-users-created';

export const FilterToolbar = observer(() => {
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'import_list' });
    const { filter, onRefresh, setFilter, isShowFilter } = useContext(
        CargoReturnContext
    ) as CargoReturnContextType;

    const onApplyFilter = () => {
        onRefresh();
    }

    const onReomveFilter = () => {
        filter.users_created = []
        filter.users = []
    }

    return (
        <div className='flex flex-col w-full'>
            <div className='flex flex-col w-full h-auto px-3 border-t-[1px] border-gray-100 py-2'>
                <div className='flex flex-row items-center space-x-2'>
                    <div className='flex flex-row space-x-1 items-center'>
                        <IconBase icon='delivery-outline' size={12} color={Colors.gray[500]} />
                        <span className='text-lmd text-gray-500 ml-[2px] mr-3'>{t('shipping_partner')}:</span>
                    </div>
                    <div className="flex flex-row space-x-1 flex-1 items-center">
                        <FilterSelectShippingPartner />
                    </div>
                </div>
            </div>
            {isShowFilter && <div className='flex flex-col border-t border-gray-100 px-3 py-2'>
                <div className='flex flex-row items-center space-x-2 mb-2'>
                    <div className='flex flex-row space-x-1 items-center'>
                        <IconBase icon='collectmoney-outline' size={12} color={Colors.gray[500]} />
                        <span className='text-lmd text-gray-500 ml-[2px] mr-3'>{t('creator')}:</span>
                    </div>
                    <div className="flex flex-row space-x-1 flex-1 items-center">
                        <FilterSelectEmployeeCreated />
                    </div>
                </div>
                <div className='flex flex-row items-center space-x-2 mb-2'>
                    <div className='flex flex-row space-x-1 items-center'>
                        <IconBase icon='collectmoney-outline' size={12} color={Colors.gray[500]} />
                        <span className='text-lmd text-gray-500 ml-[2px] mr-3'>{t('importer')}:</span>
                    </div>
                    <div className="flex flex-row space-x-1 flex-1 items-center">
                        <FilterSelectUsersCreated />
                    </div>
                </div>
                <div className='border-gray-100 border-t flex flex-row p-2 justify-end space-x-2'>
                    <ButtonBase
                        label={t('cancel_filter') || ''}
                        size='xs'
                        onClick={() => onReomveFilter()}
                        template='ActionBase'
                    />
                    <ButtonBase
                        label={t("apply") || ""}
                        size='xs'
                        onClick={() => onApplyFilter()}
                        template='ActionBlue'
                        iconLeft='complete'
                    />
                </div>
            </div>}
        </div>
    );
});
