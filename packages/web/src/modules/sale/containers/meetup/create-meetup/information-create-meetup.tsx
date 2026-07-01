import { useCreateMeetupContext } from "core-modules";
import { useCoreStores } from "core-store";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { CreateMeetupDateRange } from "src/modules/sale/components/create-meetup/create-meetup-date-range";
import { CreateMeetupInDay } from "src/modules/sale/components/create-meetup/create-meetup-in-day";
import { RadioGroup } from "web-components";

export const InformationCreateMeetup = observer(() => {
    const { t } = useTranslation('meet-up', { keyPrefix: 'modal_create_meetup' });
    const { sessionStore } = useCoreStores();
    const { data } = useCreateMeetupContext()
    return <div className="flex flex-col space-y-2 w-1/2">
        <span className="text-llg font-medium">{t("information")}</span>
        <div className="flex flex-row space-x-1 items-center">
            <span className="w-[120px] text-right flex-none text-lmd">{t("implementer")}:</span>
            <span>{sessionStore.profile?.fullname}</span>
        </div>
        <div className="flex flex-row space-x-1 items-center">
            <span className="w-[100px] text-right">{t("time")}:</span>
            <RadioGroup
                data={[
                    {
                        value: 1,
                        label: t("in_day")
                    },
                    {
                        value: 2,
                        label: t("date_range")
                    }
                ]}
                primary
                value={data!.type}
                onChange={(value) => {
                    data!.type = value;
                }}
            />
        </div>
        {data?.type === 1 &&
            <CreateMeetupInDay />
        }
        {data?.type === 2 &&
            <CreateMeetupDateRange />
        }
    </div>
})