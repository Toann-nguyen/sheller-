import { MeetupStartContactProvider, useProviderMeetupStartContext } from "core-modules";
import { observer } from "mobx-react";
import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate, useParams } from "react-router-dom";
import { hideLoading, showLoading } from "web-common";
import { ButtonBase, Toast } from "web-components";
import { AddressMeetupStart } from "../containers/meetup/meetup-start/address";
import { InfoBasicMeetupStartContainer } from "../containers/meetup/meetup-start/info-basic";
import { MediaMeetupStart } from "../containers/meetup/meetup-start/media";
import { NexActionMeetupContainer } from "../containers/meetup/meetup-start/next-action";

export const MeetupStartDetailScreen = observer(() => {
    const params = useParams();

    return <MeetupStartContactProvider id={Number(params.id!)}>
        <MeetupDetail />
    </MeetupStartContactProvider>
});

export const MeetupDetail = observer(() => {
    const [t, i18n, ready] = useTranslation('meet-up', { keyPrefix: 'detail' });
    const { data, onSave } = useProviderMeetupStartContext();

    const navigate = useNavigate()

    const validate = () => {
        if (!data.content) {
            Toast(t("error_content"), 'error')
            return false;
        }
        if (data.media.length === 0) {
            Toast(t("error_media"), 'error')
            return false;
        }
        return true;
    }

    const onSubmit = async () => {
        try {
            if (!validate()) {
                return;
            }
            showLoading()
            let resCare = await onSave();
            hideLoading()
            if (resCare.status) {
                navigate("/sale/meetup")
                Toast(t("care_offline_done"!), 'success')
            } else {
                Toast(resCare.message!, 'error')
            }
        } catch (error) {
        }
    }

    const onNotCare = async () => {
        try {
            if (!validate()) {
                return;
            }
            showLoading();
            let resCare = await onSave(true);
            hideLoading();
            if (resCare.status) {
                navigate("/sale/meetup")
                Toast(t("care_offline_done"!), 'success')
            } else {
                Toast(resCare.message!, 'error')
            }
        } catch (error) {
        }
    }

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
                onChange={(e) => data.content = e.target.value}
                disabled={data.status}
            />
            <NexActionMeetupContainer
                todo={data?.todo}
                setTodo={(value) => data!.todo = value}
            />

            <div className='border-t mt-3 border-gray-200 px-3 py-[10px] flex flex-row justify-end space-x-2'>
                {!data.status && <ButtonBase
                    onClick={() => { navigate("/sale/meetup") }}
                    label={t('cancle')!} template='ActionBase' size='xs' />}
                {!data.status ?
                    <>
                        <ButtonBase
                            onClick={() => { onNotCare() }}
                            label={t('not_meet')!}
                            template='ActionOrangeOutline'
                            size='xs' />
                        <ButtonBase
                            onClick={() => { onSubmit() }}
                            iconLeft='complete'
                            label={t('doned')!}
                            template='ActionBlue'
                            size='xs' />
                    </>
                    :
                    <ButtonBase
                        onClick={() => { onSubmit() }}
                        iconLeft='close-outline'
                        label={t('close')!}
                        template='ActionBlue'
                        size='xs' />
                }
            </div>
        </div>
    );
});
