import classNames from 'classnames';
import { CONTRACTS_STATUS } from 'core-model';
import { ContractsContext, ContractsContextType } from 'core-modules';
import { observer } from 'mobx-react';
import { useContext } from 'react';
import { useTranslation } from 'react-i18next';
import { Colors } from 'web-assets';
import { ButtonBase, IconBase } from 'web-components';
import { FilterSelectContracts } from './filter-select-contracts';

export const FilterDefaultContractsContainer = observer(() => {
    const [t, i18n, ready] = useTranslation('contracts');
    const { filter, onRefresh, setFilter, isShowFilter } = useContext(ContractsContext) as ContractsContextType;

    const dataFilter = [
        // {
        //     id: CONTRACTS_STATUS.ALL,
        //     label: t('all')
        // },
        {
            id: CONTRACTS_STATUS.NEW,
            label: t('new')
        },
        {
            id: CONTRACTS_STATUS.TYPING,
            label: t('typing')
        },
        {
            id: CONTRACTS_STATUS.STILL_VALID,
            label: t('still_valid')
        },
        {
            id: CONTRACTS_STATUS.EXPIRES,
            label: t('expires')
        },
        {
            id: CONTRACTS_STATUS.CANCEL_OUTRIGHT,
            label: t('cancel')
        },
        {
            id: CONTRACTS_STATUS.CANCELED,
            label: t('reject')
        },

    ];

    const onSelectStatus = (item) => {
        if (filter.status?.includes(item.id)) {
            filter.status = filter.status.filter(x => x != item.id);
        } else {
            filter.status = [...filter.status || [], item.id]
        }
        onRefresh();
    }

    const onTriggerFilter = () => {
        onRefresh()
    }
    const onUnSortFilter = () => {
        filter.users = []
        filter.created_by_id = undefined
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
            {(isShowFilter || filter?.users?.length! > 0) &&
                <div className='flex flex-row items-center mb-2'>
                    <IconBase icon='collectmoney-outline' size={12} color={Colors.gray[500]} />
                    <span className='text-lmd text-gray-500 ml-[2px] mr-3'>{t('person_by')}:</span>
                    <div className="flex flex-row space-x-1 items-center">
                        <FilterSelectContracts />
                    </div>
                </div>
            }
            {isShowFilter && <div className='border-gray-100 border-t flex flex-row p-2 justify-end space-x-2'>
                <ButtonBase
                    label={t('cancel_filter') || ''}
                    size='xs'
                    onClick={() => onUnSortFilter()}
                    template='ActionBase'
                />
                <ButtonBase
                    label={t("apply") || ""}
                    size='xs'
                    onClick={() => onTriggerFilter()}
                    template={"ActionBlue"}
                    iconLeft='complete'
                />
            </div>}
        </div>
    );
});
