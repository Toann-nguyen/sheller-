import { MeetupShowStartContactProvider, useProviderMeetupShowStartContext } from "core-modules";
import { observer } from "mobx-react";
import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate, useParams } from "react-router-dom";
import { hideLoading, showLoading } from "web-common";
import { ButtonBase } from "web-components";
import { AddressMeetupStart } from "../containers/meetup/meetup-show-start/address";
import { InfoBasicMeetupStartContainer } from "../containers/meetup/meetup-show-start/info-basic";
import { MediaMeetupStart } from "../containers/meetup/meetup-show-start/media";
import { NexActionMeetupContainer } from "../containers/meetup/meetup-show-start/next-action";


export const MeetupShowDetailScreen = observer(() => {
    const params = useParams();

    return <MeetupShowStartContactProvider id={Number(params.id!)}>
        <MeetupShowDetail />
    </MeetupShowStartContactProvider>
});

export const MeetupShowDetail = observer(() => {
    const [t, i18n, ready] = useTranslation('meet-up', { keyPrefix: 'detail' });
    const { data } = useProviderMeetupShowStartContext();
    const navigate = useNavigate()

    useEffect(() => {
        showLoading()
        if (data.customer_id || data.lead_id) hideLoading();
    }, [data.customer_id, data.lead_id]);

    return (
        <div className='w-full p-3 overflow-y-auto h-full '>
            <div className=" border-b pb-4 font-medium text-llg">
                {t("title")} {data.name}
            </div>
            <InfoBasicMeetupStartContainer />
            <AddressMeetupStart />
            <div className='py-3 pt-5 font-medium'>{t("purpose")}</div>
            <textarea
                className='resize-none w-[100%] border h-[80px] focus:outline-none border-gray-100 px-3 py-2.5'
                value={data.purpose}
                disabled
            />
            <MediaMeetupStart />
            <div className='pt-5 pb-3 font-medium'>{t("content_exchange")}</div>
            <textarea
                className='resize-none w-[100%] border h-[120px] focus:outline-none border-gray-100 px-3 py-2.5'
                placeholder={t('enter_conten_exchange')!}
                value={data.content}
                disabled
            />
            <NexActionMeetupContainer
                todo={data?.todo}
            />

            <div className='border-t mt-3 border-gray-200 px-3 py-[10px] flex flex-row justify-end space-x-2'>
                <ButtonBase
                    onClick={() => { navigate("/sale/meetup") }}
                    label={t('close')!} template='ActionBlue' size='xs'
                    iconLeft="close-outline" />
            </div>
        </div>
    );
});
