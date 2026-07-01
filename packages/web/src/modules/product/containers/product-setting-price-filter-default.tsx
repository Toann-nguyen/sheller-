import classNames from 'classnames';
import { ProductPriceSettingContext, ProductPriceSettingContextType } from 'core-modules';
import { observer } from 'mobx-react';
import { useContext } from 'react';
import { useTranslation } from 'react-i18next';
import { Colors } from 'web-assets';
import { IconBase } from 'web-components';

export const ProductSettingPriceFilterDefaultContainer = observer(() => {
    const [t, i18n, ready] = useTranslation('product', { keyPrefix: 'setting_price' });
    const { filter, onRefresh, setFilter, isShowFilter } = useContext(ProductPriceSettingContext) as ProductPriceSettingContextType;
    const dataFilter = [
        {
            id: 1,
            label: t('had_setting'),
        },
        {
            id: 0,
            label: t('not_setting'),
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
                                { 'bg-gray-100 ': filter.has_price != item.id },
                                { 'bg-blue-50 ': filter.has_price == item.id }
                            )}
                            onClick={() => {
                                filter.has_price = item.id;
                                onRefresh();
                            }}
                        >
                            <span
                                className={classNames(
                                    'text-lmd text-blue-600',
                                    { 'text-gray-500': filter.has_price != item.id },
                                    { 'text-blue-600 font-medium': filter.has_price == item.id }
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
