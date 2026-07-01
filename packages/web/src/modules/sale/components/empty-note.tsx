import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { IconBase } from "web-components";

export const EmptyNote = () => {
    const [t, i18n, ready] = useTranslation('contact', { keyPrefix: 'detail_contact' });

    return (
        <div className="flex flex-col justify-center items-center gap-3 h-[350px]">
            <IconBase icon="note-outline" color={Colors.gray[300]} className="w-[51.7px] h-[50px]" />
            <span className="text-lmd text-gray-500">{t('there_are_no_notes_yet')}</span>
        </div>
    )
}
