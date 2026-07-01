import classNames from "classnames";
import { MeetupDetailProvider, useMeetupDetail } from "core-modules";
import { observer } from "mobx-react";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate, useParams } from "react-router-dom";
import { hideLoading, showLoading } from "web-common";
import { ButtonBase } from "web-components";
import { InfoContact } from "../containers/meetup/detail-meetup/info-contact";
import { InfoCustomer } from "../containers/meetup/detail-meetup/info-customer";
import { MeetupSelectAddress } from "../containers/meetup/detail-meetup/meet-up-select-address";
import { SelectTime } from "../containers/meetup/detail-meetup/select-time";
import { SlectedAddress } from "../containers/meetup/detail-meetup/selected-address";

export const MeetupDetailScreen = observer(() => {
    const params = useParams()

    return <MeetupDetailProvider id={Number(params.id)}>
        <MeetupDetail />
    </MeetupDetailProvider>
});

export const MeetupDetail = observer(() => {
    const [t, i18n, ready] = useTranslation('meet-up', { keyPrefix: 'detail' });
    const { data, onEditMeetup, isValidate } = useMeetupDetail();
    const [isVisible, setVisible] = useState(false);
    const navigate = useNavigate();
    const handleInputChange = (e) => {
        const value = e.target.value;
        data.purpose = value
        let typingTimer;
        clearTimeout(typingTimer);
        typingTimer = setTimeout(() => {
            onEditMeetup();
        }, 5000);
    };

    useEffect(() => {
        showLoading()
        if (data.customer_id || data.lead_id) hideLoading();
    }, [data.customer_id, data.lead_id]);

    const onNextStart = () => {
        if (!isValidate()) return;
        navigate(`/sale/meetup/${data.id}/start`)

    }
    console.log('data', data)

    return (
        <div className="w-full h-full flex flex-col">
            <div className="h-12 flex-none w-full border-b items-center flex flex-row px-3">
                <span className="font-medium text-llg text-gray-900">{t("title")} {data.object_name}</span>
            </div>
            <div className=" relative w-full h-full  p-3 space-y-3 flex flex-col overflow-y-auto">
                {data.lead_id && <InfoContact />}
                {data.customer_id && <InfoCustomer />}
                <SelectTime />
                <div className="mt-3 space-y-2">
                    <span className="font-medium text-llg text-gray-900">{t("purpose")}</span>
                    <textarea placeholder={t("enter_purpose")!}
                        className='focus:outline-none border w-full h-20 text-lmd p-3 rounded'
                        value={data!.purpose}
                        onChange={handleInputChange} />
                </div>
                <div className="mt-3 space-y-2">
                    <div className=" flex flex-row justify-between items-center">
                        <span className="font-medium text-llg text-gray-900">{t("address")}</span>
                        {data.address_meetup?.address_name ?
                            <button
                                onClick={() => {
                                    data.address_meetup = undefined
                                }}
                                className={classNames(" text-blue-400")} >{t("select_more")}</button>
                            :
                            <ButtonBase label={t("add_address")!} template='ActionBlueOutline' size='xs' onClick={() => setVisible(true)} />
                        }
                    </div>
                    {data.address_meetup?.address_name && <SlectedAddress />}
                    {data.err_address && <span className=" text-llg  text-red-300" >{t("err_meetup")}</span>}
                    {!data.address_meetup?.address_name &&
                        <div className={classNames("h-[120px] w-full border-dashed border border-red-300 rounded flex flex-col items-center justify-center")}>
                            <span className=" text-red-300">{t("address_not_set")}</span>
                        </div>}
                </div>
                {!data.address_meetup?.address_name &&
                    <MeetupSelectAddress
                        customer_id={+data.customer_id!}
                        lead_id={+data.lead_id!}
                        isVisible={isVisible}
                        setVisible={setVisible}
                    />
                }
                <div className=" bg-white fixed bottom-0 left-0  w-full  gap-x-3 flex flex-row justify-end px-3 py-2.5 border-t">
                    <ButtonBase label={t("cancle")!} size="xs" onClick={() => navigate(-1)} />
                    <ButtonBase label={t("start")!} size="xs" template="ActionBlue"
                        onClick={() => { onNextStart() }}
                    />
                </div>
            </div>
        </div>
    );
});
