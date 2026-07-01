import { StatusSortrOrderProcess } from "core-assets";
import { LIST_CARE_TYPE, ListMeetupContext, ListMeetupProvider } from "core-modules";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { MeetupFilterDefault } from "./filter-meetup/meetup-filter-default";
import { ListScrollMeetup } from "./list-scroll-meetup";
import { SearchingTool } from "./seraching-tool";
interface IProps {
    type?: LIST_CARE_TYPE;
    activeIndex?: LIST_CARE_TYPE;
    contactId?: number;
}
export const ListMeetup = observer(({ type, activeIndex, contactId }: IProps) => {
    const [t, i18n, ready] = useTranslation('meet-up', { keyPrefix: 'list' });
    const dataSort = [
        {
            key: '-' + StatusSortrOrderProcess.created_at,
            label: t('created_at_new') || ''
        },
        {
            key: '+' + StatusSortrOrderProcess.created_at,
            label: t('created_at_old') || ''
        },
    ];

    return (
        <ListMeetupProvider type={type} leadId={contactId}>
            <>
                <div className='w-full h-full flex flex-col'>
                    <SearchingTool
                        dataSort={dataSort}
                        context={ListMeetupContext}
                    />
                    <MeetupFilterDefault type={type} activeIndex={activeIndex} />
                    <ListScrollMeetup context={ListMeetupContext} />
                </div>
            </>
        </ListMeetupProvider>
    );
})