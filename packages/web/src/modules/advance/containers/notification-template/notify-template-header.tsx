import { NotificationTemplateContextType } from "core-modules";
import { observer } from "mobx-react";
import { useContext } from "react";
import { useTranslation } from "react-i18next";
import { ButtonBase } from "web-components";

interface Iprops {
    context: any
}

export const NotifyTemplateHeader = observer(({ context }: Iprops) => {
    const [t, i18n, ready] = useTranslation('general-setting', { keyPrefix: "notification_template" });
    const { filter, setCreate, isCreate, onRefresh } = useContext(context) as NotificationTemplateContextType;

    return (
        <div className='h-[52px] px-3 flex justify-between items-center border-b flex-none border-gray-100'>
            <span className='text-llg text-black font-medium'>{t('notification_template')}</span>
            <div className='flex flex-row space-x-4'>
                <ButtonBase
                    iconLeft='add-outline'
                    label={t('add_new') || ''}
                    size='xs'
                    onClick={() => setCreate(true)}
                    template='ActionBlueOutline'
                />
            </div>
        </div>
    );
})
