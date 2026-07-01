import { LIST_CARE_TYPE, ListMeetupContext, ListMeetupProvider, useDashboardSaleContext, useManagementMeetupContext } from "core-modules";
import { observer } from "mobx-react";
import moment from "moment";
import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { ListScrollMeetup } from "./list-scroll-meetup";

interface IProps {
    type?: LIST_CARE_TYPE;
    activeIndex?: LIST_CARE_TYPE;
}
export const ListMeetup = observer(({ type, }: IProps) => {
    const [t, i18n, ready] = useTranslation('meet-up', { keyPrefix: 'list' });
    const saleDashboardContext = useDashboardSaleContext();
    let contextManager = useManagementMeetupContext();
    useEffect(() => {
        contextManager.filter!.start = moment(saleDashboardContext.data.filter?.timeDate.start)
        contextManager.filter!.end = moment(saleDashboardContext.data.filter?.timeDate.end)
        contextManager.onRefresh();
    }, [saleDashboardContext.data.filter?.timeDate.start, saleDashboardContext.data.filter?.timeDate.end])
    return (
        <ListMeetupProvider type={type}>
            <div className='w-full h-full flex flex-col'>
                <ListScrollMeetup context={ListMeetupContext} />
            </div>
        </ListMeetupProvider>
    );
})