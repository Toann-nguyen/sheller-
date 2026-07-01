import classNames from 'classnames';
import { ProductListingsContext, ProductListingsContextType } from 'core-modules';
import { observer } from 'mobx-react';
import { useContext } from 'react';
import { useTranslation } from 'react-i18next';
import { Colors } from 'web-assets';
import { IconBase } from 'web-components';

export const ProductListFilterDefaultContainer = observer(() => {
    const [t, i18n, ready] = useTranslation('product');
    const { filter, onRefresh, setFilter, isShowFilter } = useContext(ProductListingsContext) as ProductListingsContextType;
    const dataFilter = [
        {
            id: 1,
            label: t('stop_business'),
        },
        {
            id: 2,
            label: t('stocking'),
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
                                'flex items-center justify-center py-1 px-[10px] rounded-full ',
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
                                    'text-lmd',
                                    {
                                        'text-blue-600': filter.is_active?.find(x => String(x) === String(item.id)),
                                        "text-gray-500": !filter.is_active?.find(x => String(x) === String(item.id)),
                                    }
                                )}
                            >
                                {item.label}
                            </span>
                        </button>
                    ))}
                </div>
            </div>
            {isShowFilter &&
                <>
                    <div className='flex flex-row items-center mb-2'>
                        <IconBase icon='database' size={12} color={Colors.gray[500]} />
                        <span className='text-lmd text-gray-500 ml-[2px] mr-3'>{t('source_product')}:</span>
                        <div className="flex flex-col items-start">
                            <button className="pl-2 pr-[11px] py-1 relative rounded-full bg-blue-50"
                                onClick={() => { }}
                            >
                                <span className="text-lmd text-blue-600">{t('all')}</span>
                                <div className="border border-blue-600 w-4 flex items-center justify-center h-4 rounded-full absolute z-10 -top-1 -right-1">
                                    <IconBase icon="close-outline" size={"12px"} color={Colors.blue[600]} />
                                </div>
                            </button>
                        </div>
                    </div>
                    <div className='flex flex-row items-center mb-2'>
                        <IconBase icon='categories-outline' size={12} color={Colors.gray[500]} />
                        <span className='text-lmd text-gray-500 ml-[2px] mr-3'>{t('category')}:</span>
                        <div className="flex flex-col items-start">
                            <button className="pl-2 pr-[11px] py-1 relative rounded-full bg-blue-50"
                                onClick={() => { }}
                            >
                                <span className="text-lmd text-blue-600">{t('all')}</span>
                                <div className="border border-blue-600 w-4 flex items-center justify-center h-4 rounded-full absolute z-10 -top-1 -right-1">
                                    <IconBase icon="close-outline" size={"12px"} color={Colors.blue[600]} />
                                </div>
                            </button>
                        </div>
                    </div>
                </>
            }
        </div>
    );
});
