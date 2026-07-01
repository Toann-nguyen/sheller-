import { ICare } from "core-server";
import { observer } from "mobx-react";
import moment from "moment";
import { useTranslation } from "react-i18next";
import { IconBase } from "web-components";

interface IProps {
    item?: ICare;
}

export const ItemCallHistoryCustomer = observer(({ item }: IProps) => {
    const [t, i18n, ready] = useTranslation('contact', { keyPrefix: 'history_contact' });
    const renderIcon = () => {
        switch (item?.care_data?.call_status) {
            case "ERROR":
                return <IconBase icon="call-cancel" size={16} />
            case "NOANSWER_BY_P1":
            case "NOANSWER_BY_P2":
                return <IconBase icon="call-outline" size={16} />
            case "CANCELED_BY_P1":
                return <IconBase icon="missingcall" size={16} />
            case "REJECT_BY_P1":
                return <IconBase icon="call-cancel" size={16} />
            case "REJECT_BY_P2":
                return <IconBase icon="call-cancel" size={16} />
            case "OTHER_CALL_ERROR":
                return <IconBase icon="call" size={16} />
            case "OTHER_CALL_END":
                return <IconBase icon="call" size={16} />
            case "END":
                return <IconBase icon="call" size={16} />
            default:
                return;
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

    return (
        <div className="w-full px-3 py-2 border-b border-gray-100">
            <div className="flex flex-row space-x-2">
                <div className="w-36 flex flex-col items-center justify-center text-center">
                    <div className="pt-2 mb-1">
                        <span className="font-medium border rounded-full px-2 py-1.5">ST</span>
                    </div>
                    <span className="font-medium">{item?.created_by_name}</span>
                </div>
                <div className="w-full">
                    <div className="w-full">
                        {item?.care_data?.call_status && renderIcon()}
                        {item?.care_data?.call_status &&
                            renderStatus()
                        }
                        <span className="font-normal text-gray-500"> {t('called')}: </span>
                        <span className="font-medium">{item?.purpose} </span>
                        <span className="font-normal text-gray-500">{t('at_time')} </span>
                        <span className="font-medium">{moment(item?.created_at, 'YYYY-MM-DD HH:mm:ss').format('HH:mm DD-MM-YYYY')} </span>
                        <span className="font-normal text-gray-500">, {t('to_number')} </span>
                        <span className="font-medium">{item?.care_data?.call_to_number} </span>
                    </div>
                    {item?.care_data?.confirmation_result_type === 'CALL_CANCELED' &&
                        <div className="w-full">
                            <span className="font-normal text-gray-500">{t('reason_cancel')}: {t('not_pick_up')}</span>
                        </div>
                    }
                    {item?.care_data?.care_todo && item.care_data?.care_todo.length > 0 &&
                        <div className="w-full">
                            <span className="font-medium">{t('next_action')}: </span>
                            {item.care_data.call_again_type === 9 ?
                                <span className="font-normal">{t('do_nothing')}</span>
                                :
                                <>
                                    {(item.care_data.call_status === 'OTHER_CALL_END' || item.care_data.call_status === 'OTHER_CALL_ERROR') ?
                                        <span className="font-normal">{t('discussion_again_at')} {item.care_data?.care_todo[0].action_at}</span>
                                        :
                                        <span className="font-normal">{t('call_again_at')} {item.care_data?.care_todo[0].action_at}</span>
                                    }
                                </>
                            }
                        </div>
                    }
                    {item?.care_data?.content_in_call &&
                        <div className="w-full">
                            <span className="font-medium">{t('note_discussion')}: </span>
                            <span className="font-normal">{item.care_data?.content_in_call}</span>
                        </div>
                    }
                    {item?.care_data?.call_record &&
                        <div className="mt-2">
                            <audio src={item?.care_data?.call_record} controls className="h-8 " />
                        </div>
                    }
                </div>
            </div>
        </div>
    );
})