import classNames from 'classnames';
import { ListOptionKPIsContext, ListOptionKPIsContextType } from 'core-modules';
import { observer } from 'mobx-react';
import { useContext } from 'react';
import { useTranslation } from 'react-i18next';
import { Colors } from 'web-assets';
import { IconBase } from 'web-components';

export const OptionKPIFilterDefault = observer(() => {
    const [t] = useTranslation("kpi", { keyPrefix: "option_kpi" });
    const { filter, onRefresh, } = useContext(ListOptionKPIsContext) as ListOptionKPIsContextType;
    const dataFilter = [
        {
            id: "1",
            label: t('using'),
        },
        {
            id: "0",
            label: t('stop'),
        },
    ];

    const onSelectStatus = (key) => {
        if (!filter.status) {
            filter.status = key;
        } else {
            if (filter?.status?.includes(key)) {
                let index = filter.status.indexOf(`${key},`)
                filter.status = index >= 0 ? filter.status.replace(`${key},`, '') : filter.status.replace(key, '')
            } else {
                filter.status = `${filter.status},${key}`;
            }
        }
        onRefresh();
    }

    return (
        <div className='flex flex-col w-full h-auto px-3 border-t-[1px] border-gray-100 pt-[10px]'>
            <div className='flex flex-row items-center mb-2'>
                <IconBase icon='diamond-outline' size={12} color={Colors.gray[500]} />
                <span className='text-lmd text-gray-500 ml-[2px] mr-3'>{t('status')}:</span>
                <div className='flex flex-row items-center space-x-2'>
                    {dataFilter.map((item, index) => (
                        <button key={index}
                            className={classNames(
                                'flex items-center justify-center py-1 px-[10px] rounded-full',
                                { 'bg-gray-100 ': !filter?.status?.includes(item.id) },
                                { 'bg-blue-50 ': filter?.status?.includes(item.id) && item.id === '1' },
                                { 'bg-red-50 ': filter?.status?.includes(item.id) && item.id === '0' }
                            )}
                            onClick={() => {
                                onSelectStatus(item.id)
                            }}
                        >
                            <span
                                className={classNames(
                                    'text-lmd text-blue-600',
                                    { 'text-gray-500': !filter?.status?.includes(item.id) },
                                    { 'text-blue-600 font-medium': filter?.status?.includes(item.id) && item.id === '1' },
                                    { 'text-red-300 font-medium': filter?.status?.includes(item.id) && item.id === '0' }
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
