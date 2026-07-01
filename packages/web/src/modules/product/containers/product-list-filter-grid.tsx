import classNames from 'classnames';
import { ProductListingsContext, ProductListingsContextType } from 'core-modules';
import { observer } from 'mobx-react';
import { useContext } from 'react';
import { useTranslation } from 'react-i18next';
import { Colors } from 'web-assets';
import { IconBase } from 'web-components';

export const ProductListFilterGrid = observer(() => {
    const [t, i18n, ready] = useTranslation('product');
    const { filter, onRefresh, setFilter, isShowFilter } = useContext(ProductListingsContext) as ProductListingsContextType;
    const dataFilter = [
        {
            id: 0,
            label: t('inactive'),
        },
        {
            id: 1,
            label: t('active'),
        },
    ];
    console.log('filter.is_active', filter.is_active)
    return (
        <div className='flex flex-col w-[261px] p-3 flex-none border-r'>
            <div className='flex flex-col space-y-2'>
                <span className='text-lmd text-gray-500 ml-[2px] mr-3'>{t('status')}:</span>
                <div className='flex flex-row items-center space-x-2'>
                    {dataFilter.map((item, index) => (
                        <button key={index}
                            className={classNames(
                                'flex items-center justify-center py-1 px-2 rounded',
                                {
                                    ' bg-blue-50': filter.is_active?.find(x => String(x) === String(item.id)),
                                    "bg-gray-100": !filter.is_active?.find(x => String(x) === String(item.id)),
                                }
                            )}
                            onClick={() => {
                                filter.is_active = filter.is_active?.find(x => x == String(item.id))
                                    ? filter.is_active.filter((x) => x !== String(item.id))
                                    : [...(filter.is_active || []), String(item.id)];
                                onRefresh();
                            }}
                        >
                            <span
                                className={classNames(
                                    'text-lmd ',
                                    {
                                        'text-blue-600': filter.is_active?.find(x => String(x) === String(item.id)),
                                        "text-gray-500": !filter.is_active?.find(x => String(x) === String(item.id)),
                                    }
                                )}
                            >
                                {item.label}
                            </span>
                            <IconBase
                                icon='done-outline'
                                size={12}
                                color={filter.is_active?.find(x => String(x) === String(item.id)) ? Colors.blue[600] : Colors.gray[500]}
                            />
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
});
