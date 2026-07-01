import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { IconBase } from "web-components";

export const EmptyListBussinessInVendor = observer(() => {
    const [t, i18n, ready] = useTranslation('vendor', { keyPrefix: 'detail' });

    return (
        <div className='w-full h-full flex flex-col gap-3 items-center justify-center'>
            <IconBase icon='vali-outline' size={60} color={Colors.gray[300]} />
            <span className='text-lmd font-medium text-gray-500'>{t('there_is_no_information_about_the_field_of_operation')}</span>
        </div>
    )
})