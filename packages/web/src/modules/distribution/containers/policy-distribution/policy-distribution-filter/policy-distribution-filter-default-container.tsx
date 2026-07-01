import { TYPE_SERVICE_POLICY_DISTRIBUTION } from 'core-model';
import { PolicyDistributionContextType } from 'core-modules';
import { observer } from 'mobx-react';
import { useContext } from 'react';
import { useTranslation } from 'react-i18next';
import { TextIcon } from 'src/based/components/common/text-icon';

interface IProps {
    context: any;
}

export const PolicyDistributionFilterDefaultContainer = observer((props: IProps) => {
    const [t, i18n, ready] = useTranslation('distribution-policy');
    const { filter, onRefresh } = useContext(props.context) as PolicyDistributionContextType;

    const listApplyServiceType = [
        {
            title: t('distribution_service'),
            value: TYPE_SERVICE_POLICY_DISTRIBUTION.DISTRIBUTION_SERVICE
        },
        {
            title: t('brokerage_service'),
            value: TYPE_SERVICE_POLICY_DISTRIBUTION.BROKERAGE_SERVICE
        }
    ];

    const onclick = (serviceType: TYPE_SERVICE_POLICY_DISTRIBUTION) => {
        if (filter.applyServiceType?.includes(serviceType)) {
            filter.applyServiceType = filter.applyServiceType?.filter((x) => x !== serviceType);
        } else {
            filter.applyServiceType = [...(filter.applyServiceType || []), serviceType];
        }
    };

    return (
        <div className='w-full px-3 py-1 space-x-3 flex flex-row border-t border-gray-100'>
            <TextIcon size='medium' label={t('apply') + ':'} icon='diamond-outline' />
            <div className='flex flex-row space-x-2'>
                {listApplyServiceType.map((item, index) => {
                    return (
                        <button
                            className={`flex items-center justify-center h-6 px-[10px] rounded-full ${
                                !filter.applyServiceType?.includes(item.value) ? 'bg-gray-100 ' : 'bg-blue-50 '
                            }`}
                            onClick={() => {
                                onclick(item.value);
                            }}
                            key={index}
                        >
                            <span
                                className={` ${
                                    !filter.applyServiceType?.includes(item.value) ? 'text-gray-500' : 'text-blue-600'
                                }`}
                            >
                                {item.title}
                            </span>
                        </button>
                    );
                })}
            </div>
        </div>
    );
});
