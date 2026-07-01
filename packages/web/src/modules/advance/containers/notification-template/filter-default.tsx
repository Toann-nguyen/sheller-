import classNames from 'classnames';
import { NOTIFICATION_TEMPLATE_STATUS } from 'core-model';
import { NotificationTemplateContext, NotificationTemplateContextType } from 'core-modules';
import { observer } from 'mobx-react';
import { useContext } from 'react';
import { useTranslation } from 'react-i18next';
import { Colors } from 'web-assets';
import { IconBase } from 'web-components';

interface IProps {
    context: any;
}

export const FilterDefaultNotifyTemplate = observer((context: IProps) => {
    const [t, i18n, ready] = useTranslation('general-setting', { keyPrefix: "notification_template" });
    const { filter, onRefresh } = useContext(
        NotificationTemplateContext
    ) as NotificationTemplateContextType;

    const dataFilter = [
        {
            id: NOTIFICATION_TEMPLATE_STATUS.ACTIVE,
            label: t('publish')
        },
        {
            id: NOTIFICATION_TEMPLATE_STATUS.INACTIVE,
            label: t('unpublish')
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
                                { 'bg-gray-100 ': filter.status != item.id },
                                { 'bg-blue-50 ': filter.status == item.id }
                            )}
                            onClick={() => {
                                filter.status = item.id;
                                onRefresh();
                            }}
                        >
                            <span
                                className={classNames(
                                    'text-lmd text-blue-600',
                                    { 'text-gray-500': filter.status != item.id },
                                    { 'text-blue-600 font-medium': filter.status == item.id }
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
