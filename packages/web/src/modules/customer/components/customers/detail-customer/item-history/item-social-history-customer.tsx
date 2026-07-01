import { dataSocialTranslate } from "core-assets";
import { observer } from "mobx-react";
import moment from "moment";
import { useTranslation } from "react-i18next";

interface IProps {
    item?: any;
}

export const ItemSocialHistoryCustomer = observer(({ item }: IProps) => {
    const [t, i18n, ready] = useTranslation('contact', { keyPrefix: 'history_contact' });
    const [tType] = useTranslation('contact', { keyPrefix: 'care_social_contact' });

    return (
        <div className="w-full px-3 py-2 border-b border-gray-100">
            <div className="flex flex-row space-x-2">
                <div className="w-36 flex flex-col items-center justify-center text-center">
                    <div className="border rounded-full w-7 h-7 justify-center items-center">
                        <span className="text-lsm">{item.created_by_name.substr(0, 2)}</span>
                    </div>
                    <span className="font-medium">{item.created_by_name}</span>
                </div>
                <div className="w-full">
                    <div className="w-full">
                        <span className="font-normal text-gray-500"> {t('social_discussion')}: </span>
                        <span className="font-medium">{item.purpose} </span>
                        <span className="font-normal text-gray-500">{t('at_time')} </span>
                        <span className="font-medium">{moment(item.created_at, 'YYYY-MM-DD HH:mm:ss').format('HH:mm DD-MM-YYYY')} </span>
                        <span className="font-normal text-gray-500">, {t('from')} </span>
                        <span className="font-medium">{tType(dataSocialTranslate.find(x => x.type === item.care_type_id)?.label || "")}</span>
                    </div>
                    {item.care_data.confirmation_result_type === 'CALL_CANCELED' &&
                        <div className="w-full">
                            <span className="font-normal text-gray-500">{t('reason_cancel')}: {t('not_pick_up')}</span>
                        </div>
                    }
                    {item.care_data?.care_todo && item.care_data?.care_todo.length > 0 &&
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
                    {item.care_data?.content_in_call &&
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