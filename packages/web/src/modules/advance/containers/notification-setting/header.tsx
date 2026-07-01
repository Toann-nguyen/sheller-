import { useTranslation } from 'react-i18next';

export const NotifcationSettingHeader = () => {
    const [t, i18n, ready] = useTranslation('general-setting', { keyPrefix: "notification_setting" });

    return (
        <div className='w-full px-3 py-[14px] border-b border-gray-100'>
            <span className='font-medium text-llg'>{t('notification')}</span>
        </div>
    )
}
