import classNames from 'classnames';
import { PACKGE_STATUS } from 'core-model';
import { PackagesWarehosueContextType } from 'core-modules';
import { observer } from 'mobx-react';
import { useContext } from 'react';
import { useTranslation } from 'react-i18next';
import { Colors } from 'web-assets';
import { IconBase } from 'web-components';

interface Iprops {
    context: any
}

export const PackageFilterDefault = observer((props: Iprops) => {
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'package_lists' });
    const { filter, onRefresh, } = useContext(props.context) as PackagesWarehosueContextType;

    const dataFilter = [
        // {
        //     id: PACKGE_STATUS.ANY,
        //     label: t('any')
        // },
        {
            id: PACKGE_STATUS.STATUS_DRAFT,
            label: t('package_draft')
        },
        {
            id: PACKGE_STATUS.STATUS_UNPACK,
            label: t('unpack')
        },
        {
            id: PACKGE_STATUS.STATUS_IN_PROGRESS,
            label: t('packing')
        },
        {
            id: PACKGE_STATUS.STATUS_FINISHED,
            label: t('packged')
        },
        {
            id: PACKGE_STATUS.STATUS_CANCELED,
            label: t('cancel')
        }
    ];

    const onSelectStatus = (item) => {
        if (filter.status?.includes(item.id)) {
            filter.status = filter.status.filter(x => x != item.id);
        } else {
            filter.status = [...filter.status || [], item.id]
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
                                { 'bg-blue-50 ': filter?.status?.includes(item.id) }
                            )}
                            onClick={() => {
                                onSelectStatus(item)
                            }}
                        >
                            <span
                                className={classNames(
                                    'text-lmd text-blue-600',
                                    { 'text-gray-500': !filter?.status?.includes(item.id) },
                                    { 'text-blue-600 font-medium': filter?.status?.includes(item.id) }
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
