import { STATUS_POLICY_DISTRIBUTION } from 'core-model';
import { PolicyDistributionContextType } from 'core-modules';
import { observer } from 'mobx-react';
import { useContext } from 'react';
import { useTranslation } from 'react-i18next';
import { TextIcon } from 'src/based/components/common/text-icon';
import { ButtonBase } from 'web-components';

interface IProps {
    context: any;
}

export const PolicyDistributionFilterContainer = observer((props: IProps) => {
    const [t, i18n, ready] = useTranslation('distribution-policy');
    const { filter, onRefresh, setShowFilter } = useContext(props.context) as PolicyDistributionContextType;

    const onclick = (status: STATUS_POLICY_DISTRIBUTION) => {
        if (filter.status?.includes(status)) {
            filter.status = filter.status?.filter((x) => x !== status);
        } else {
            filter.status = [...(filter.status || []), status];
        }
    };

    const listStatus = [
        {
            title: t('active'),
            value: STATUS_POLICY_DISTRIBUTION.ACTIVE
        },
        {
            title: t('lock'),
            value: STATUS_POLICY_DISTRIBUTION.LOCK
        }
    ];
    return (
        <div className='w-full flex flex-col'>
            <div className='w-full px-3 pt-1 pb-4 space-x-3 flex flex-row border-gray-100'>
                <TextIcon size='medium' label={t('status') + ':'} icon='star-outline' />
                <div className='flex flex-row space-x-2'>
                    {listStatus.map((item, index) => {
                        return (
                            <button
                                className={`flex items-center justify-center h-6 px-[10px] rounded-full ${
                                    !filter.status?.includes(item.value) ? 'bg-gray-100 ' : 'bg-blue-50 '
                                }`}
                                onClick={() => {
                                    onclick(item.value);
                                }}
                                key={index}
                            >
                                <span
                                    className={` ${
                                        !filter.status?.includes(item.value) ? 'text-gray-500' : 'text-blue-600 '
                                    }`}
                                >
                                    {item.title}
                                </span>
                            </button>
                        );
                    })}
                </div>
            </div>
            <div className='w-full flex flex-row justify-end items-center px-3 py-[10px] space-x-2 border-t border-b border-gray-100'>
                <ButtonBase
                    label={t('cancel')!}
                    size='xs'
                    type='button'
                    onClick={() => {
                        setShowFilter(false);
                    }}
                />
                <ButtonBase label={t('apply')!} size='xs' type='button' template='ActionBlue' iconLeft='complete' />
            </div>
        </div>
    );
});
