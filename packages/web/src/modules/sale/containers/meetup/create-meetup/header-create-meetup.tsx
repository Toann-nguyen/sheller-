import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";

export const HeaderCreateMeetup = observer(() => {
    const { t } = useTranslation('meet-up', { keyPrefix: 'modal_create_meetup' });
    return <div className='h-[48px] px-3 flex justify-between items-center border-b flex-none text-llg font-medium border-gray-100'>
        <span>{t("add_new")}</span>
    </div>
})