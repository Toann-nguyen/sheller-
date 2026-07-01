import { dataSocialTranslate } from "core-assets";
import { formatDateString, getColorFromId } from "core-common";
import { CONFIRM_RESULT_TYPE, ICare } from "core-server";
import { observer } from "mobx-react";
import moment from "moment";
import { useTranslation } from "react-i18next";
import { IconBase } from "web-components";

interface IProps {
    item?: ICare;
}

export const ItemSocialHistoryContact = observer(({ item }: IProps) => {
    const [t, i18n, ready] = useTranslation('contact', { keyPrefix: 'history_contact' });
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

    return (
        <>
            <div className="w-full">
                <div className="flex flex-row gap-3 text-gray-700">
                    <div className="flex flex-col items-center">
                        {renderIcon()}
                        <div className="h-full border-r border-gray-200"></div>
                    </div>
                    <div className="w-full pb-4">
                        <div className="w-full flex flex-col gap-2 p-3 border border-gray-100 rounded-[4px]">
                            <div className="flex items-center gap-2">
                                <div style={{ backgroundColor: getColorFromId(item?.created_by_id!) }}
                                    className='w-10 h-10 text-white flex-none flex flex-row justify-center items-center rounded-full'>
                                    <span className='text-[24px] font-medium leading-[36px]'>{item?.created_by_name?.charAt(0).toLocaleUpperCase()}</span>
                                </div>
                                <div className="flex flex-col gap-0.5">
                                    <div className="text-llg text-gray-900">
                                        <span className="font-medium">{item?.created_by_name}</span>
                                        {" "}
                                        <span>{t("just_do")}</span>
                                        {" "}
                                        <span>{item?.purpose}</span>
                                        {" "}
                                        <span>{t('from')}</span>
                                        {" "}
                                        <span className="font-medium">{t(dataSocialTranslate.find(x => x.type === item?.care_type_id)?.label || "")}</span>
                                    </div>
                                    <div className="flex items-center gap-3 text-lxs text-gray-500">
                                        <div className="flex items-center gap-1">
                                            <IconBase icon="clock-outline" size={16} color="currentColor" />
                                            <div>{formatDateString(item?.created_at)}</div>
                                        </div>
                                        <div className="flex items-center gap-1">
                                            <IconBase icon="vali-outline" size={13} color="currentColor" />
                                            <div>Nhân viên kinh doanh</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="flex flex-col gap-1 text-md">
                                <div className="">
                                    <span className="font-medium">{t("purpose")}: </span>
                                    {""}
                                    <span>{item?.purpose}</span>
                                </div>
                                <div className={"line-clamp-2"}>
                                    <div>
                                        <span className="font-medium flex-none">{t("content")}: </span>
                                        <span>{item?.care_data?.content_in_call}</span>
                                    </div>
                                </div>
                                <div className="flex items-center gap-1">
                                    <span className="font-medium">{t('next_action')}: </span>
                                    <div className="flex items-center gap-1">
                                        <IconBase icon="task-outline" size={16} color="currentColor" />
                                        <span>{item?.care_data?.care_todo?.[0].description} {t('at_time')} {moment(item?.care_data?.care_todo?.[0].action_at).format("HH:mm DD/MM/YYYY")}</span>
                                        {/* <button className="text-blue-400 outline-none">{t('view_task')}</button> */}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
})
