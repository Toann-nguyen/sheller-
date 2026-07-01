import { dataTimeActionTranslate } from "core-assets";
import { formatDateString, getColorFromId } from "core-common";
import { CONFIRM_RESULT_TYPE, ICare } from "core-server";
import { observer } from "mobx-react";
import moment from "moment";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { isObject } from "web-common";
import { IconBase } from "web-components";

interface IProps {
    item?: ICare;
}

export const ItemCallHistoryContact = observer(({ item }: IProps) => {
    const [t, i18n, ready] = useTranslation('contact', { keyPrefix: 'history_contact' });
    const [isPlay, setPlay] = useState(false);
    const renderIcon = () => {
        switch (item?.care_data?.confirmation_result_type) {
            case CONFIRM_RESULT_TYPE.CALL_DISCUSSED:
                return <div className="w-6 h-6 flex-none rounded-full bg-green-500 text-white flex items-center justify-center">
                    <IconBase icon="call" size={16} color="currentColor" />
                </div>
            case CONFIRM_RESULT_TYPE.CALL_REJECTED:
                return <div className="w-6 h-6 flex-none rounded-full bg-orange-400 text-white flex items-center justify-center">
                    <IconBase icon="busycall" size={16} color="currentColor" />
                </div>
            case CONFIRM_RESULT_TYPE.CALL_NOANSWER:
                return <div className="w-6 h-6 flex-none rounded-full bg-yellow-400 text-white flex items-center justify-center">
                    <IconBase icon="end-call" size={16} color="currentColor" />
                </div>
            case CONFIRM_RESULT_TYPE.CALL_AGAIN:
                return <div className="w-6 h-6 flex-none rounded-full bg-blue-600 text-white flex items-center justify-center">
                    <IconBase icon="callback-outline" size={16} color="currentColor" />
                </div>
            case CONFIRM_RESULT_TYPE.CALL_CANCELED:
                return <div className="w-6 h-6 flex-none rounded-full bg-red-300 text-white flex items-center justify-center">
                    <IconBase icon="call-cancel" size={16} color="currentColor" />
                </div>
            case CONFIRM_RESULT_TYPE.CALL_CANNOT_BE_REACHED:
                return <div className="w-6 h-6 flex-none rounded-full bg-red-300 text-white flex items-center justify-center">
                    <IconBase icon="call-error" size={16} color="currentColor" />
                </div>
            case CONFIRM_RESULT_TYPE.OTHER_CALL_NOT_REPLY:
                return <div className="w-6 h-6 flex-none rounded-full bg-red-300 text-white flex items-center justify-center">
                    <IconBase icon="call-error" size={16} color="currentColor" />
                </div>

            default:
                return <div className="w-6 h-6 flex-none rounded-full bg-red-300 text-white flex items-center justify-center">
                    <IconBase icon="call-error" size={16} color="currentColor" />
                </div>
        }
    }

    const renderStatus = () => {
        switch (item?.care_data?.call_status) {
            case "ERROR":
                return <span className="font-normal">{t('call_error')}</span>
            case "NOANSWER_BY_P1":
                return <span className="font-normal">{t('call_missing')}</span>
            case "NOANSWER_BY_P2":
                return <span className="font-normal">{t('call_missing_to')}</span>
            case "CANCELED_BY_P1":
                return <span className="font-normal">{t('call_missing_from')}</span>
            case "REJECT_BY_P1":
                return <span className="font-normal">{t('call_cancel_from')}</span>
            case "REJECT_BY_P2":
                return <span className="font-normal">{t('call_cancel_to')}</span>
            case "OTHER_CALL_ERROR":
                return <span className="font-normal">{t('discussion_failed')}</span>
            case "OTHER_CALL_END":
                return <span className="font-normal">{t('call_success')}</span>
            case "END":
                return <span className="font-normal">{t('call_success')}</span>
            default:
                return;
        }
    }

    const renderTimeCallAgain = (call_again_type) => {
        let data = dataTimeActionTranslate?.find(item => item.type === call_again_type);
        if (isObject(data)) {
            return data?.time;
        }
        return undefined;
    }

    return (
        <>
            <div className="w-full">
                <div className="flex flex-row gap-3 text-gray-700">
                    <div className="flex flex-col items-center">
                        {renderIcon()}
                        {/* <IconBase icon="call" size={16} color="currentColor" /> */}
                        <div className="h-full border-r border-gray-200"></div>
                    </div>
                    <div className="w-full pb-4">
                        <div className="w-full flex flex-col gap-2 p-3 border border-gray-100 rounded-[4px]">
                            <div className="flex items-start gap-2 justify-between">
                                <div className="flex gap-2">
                                    <div style={{ backgroundColor: getColorFromId(item?.created_by_id!) }}
                                        className='w-10 h-10 text-white flex-none flex flex-row justify-center items-center rounded-full'>
                                        <span className='text-[24px] font-medium leading-[36px]'>{item?.created_by_name?.charAt(0).toLocaleUpperCase()}</span>
                                    </div>
                                    <div className="flex flex-col gap-0.5">
                                        <div className="text-llg text-gray-900">
                                            <span className="font-medium">{item?.created_by_name}</span>
                                            {" "}
                                            <span className="font-normal">{t('made_the_call')}</span>
                                            {" "}
                                            <span>{item?.purpose}</span>
                                        </div>
                                        <div className="flex items-center gap-3 text-lxs text-gray-500">
                                            <div className="flex items-center gap-1">
                                                <IconBase icon="clock-outline" size={16} color="currentColor" />
                                                <div>{formatDateString(item?.created_at)}</div>
                                            </div>
                                            <div className="flex items-center gap-1">
                                                <IconBase icon="vali-outline" size={13} color="currentColor" />
                                                <div>{t('sales_staff')}</div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="w-auto flex-none">
                                    {item?.care_data?.call_record &&
                                        (!isPlay ?
                                            <div
                                                onClick={() => setPlay(true)}
                                                className="h-6 w-6 bg-orange-400 flex items-center justify-center text-white rounded-full cursor-pointer"
                                            >
                                                <IconBase icon="play" size={12} color="currentColor" />
                                            </div> :
                                            <div className="w-[300px]">
                                                <audio onEnded={() => setPlay(false)} autoPlay={true} src={item?.care_data?.call_record} controls className="h-6 w-full " />
                                            </div>
                                        )
                                    }
                                </div>
                            </div>
                            <div className="flex flex-col gap-1 text-md">
                                <div className="">
                                    <span className="font-medium">{t('purpose')}: </span>
                                    {" "}
                                    <span>{item?.purpose}</span>
                                </div>
                                <div className="line-clamp-2">
                                    <span className="font-medium">{t('content')}: </span>
                                    {" "}
                                    <span>{item?.care_data?.content_in_call}</span>
                                </div>
                                <div className="flex items-center gap-1">
                                    <span className="font-medium">{t('next_action')}: </span>
                                    {(item?.care_data?.care_todo && item?.care_data?.care_todo?.length > 0) ?
                                        item?.care_data?.care_todo?.map((it, index) => {
                                            return (<div key={index} className="flex items-center gap-1">
                                                <IconBase icon="task-outline" size={16} color="currentColor" />
                                                <span>{it?.title} {" "} {t('at_the_time')?.toLowerCase()} {moment(it.action_at).format("HH:mm DD/MM/YYYY")}</span>
                                                {/* <button className="text-blue-400 outline-none">{t('view_task')}</button> */}
                                            </div>)
                                        })
                                        : <span>{t('no_action')}</span>
                                    }
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </>
    );
})
