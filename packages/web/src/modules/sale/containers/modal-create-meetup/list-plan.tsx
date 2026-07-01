import { useCreateMeetupContext } from "core-modules";
import { observer } from "mobx-react";
import moment from "moment";
import { useTranslation } from "react-i18next";
import { IconBase } from "web-components";

export const ListPlan = observer(() => {
    const [t, i18n, ready] = useTranslation('meet-up', { keyPrefix: 'modal_create_meetup' });
    const { plans } = useCreateMeetupContext();
    return <div className="flex flex-col w-full overflow-y-auto h-full">
        {plans.map((item, index) =>
            <div key={index} className="text-gray-700 px-3 py-2 w-full border-b flex flex-row items-center justify-between">
                <span>{index + 1}</span>
                <div className="flex flex-row items-center space-x-2">
                    {item?.date_end ?
                        <span>{moment(item.date).format('DD/MM/YYYY')} - {moment(item.date_end).format('DD/MM/YYYY')}</span>
                        :
                        <span>{moment(item.date).format(`dddd, [${t("day").toLocaleLowerCase()}] D [${t("month").toLocaleLowerCase()}] M [${t("year").toLocaleLowerCase()}] YYYY`)}</span>
                    }
                    {!item?.date_end &&
                        <>
                            <IconBase icon="clock-outline" size={16} />
                            <span>{moment(item.time_start, "HH:mm").format("HH:mm")}</span>
                            <span>{moment(item.time_end, "HH:mm").format("HH:mm")}</span>
                        </>
                    }
                </div>
            </div>
        )}
    </div>
})