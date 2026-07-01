import { Modal, Spin } from "antd";
import { dataCallTranslate } from "core-assets";
import { LeadLevelStatus } from "core-model";
import { useCareCallContactContext, useContactDetailContext } from "core-modules";
import { observer } from "mobx-react";
import { useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";
import { LevelContactCall } from "src/modules/sale/components/detail-contact/level-contact-call";
import { NextActionContact } from "src/modules/sale/components/detail-contact/next-action-contact";
import { StatusCallContact } from "src/modules/sale/components/detail-contact/status-call-contact";
import { ButtonBase, Toast } from "web-components";
const { confirm } = Modal;

export const EndCallContactContainer = observer(() => {
    const [t, i18n, ready] = useTranslation('contact', { keyPrefix: 'care_call_contact' });
    const [tDetail] = useTranslation('contact', { keyPrefix: 'detail_contact' });
    const { onUpdateLevelContactV2 } = useContactDetailContext();
    const { data, record, step, onUpdateCare, loadingU } = useCareCallContactContext();
    const { providerHistory, setLoadingHistory } = useContactDetailContext()
    const noteRef = useRef<HTMLTextAreaElement>(null);

    useEffect(() => {
        if (noteRef.current) {
            noteRef.current.focus();
        }
    }, [])

    const onSubmit = async () => {
        setLoadingHistory(true)
        const res = await onUpdateCare()
        if (!res.status) {
            Toast(t(res.message!), "error")
            return;
        } else {
            Toast(t(res.message!), "success")
            providerHistory?.refreshData();
        }
        setLoadingHistory(false)
    };

    const onUpdateLevel = async (item) => {
        confirm({
            title: tDetail("title_confirm_change_level"),
            content: tDetail('confirm_change_level'),
            onOk() {
                onActionUpdateLevel(item)
            },
            onCancel() {
                console.log('Cancel');
            },
        });
    }

    const onActionUpdateLevel = async (item: LeadLevelStatus) => {
        try {
            let res = await onUpdateLevelContactV2(item.id!)
            if (res.status) {
                Toast(res.message || "", 'success')
            } else {
                Toast(res.message || "", 'error')
            }
        } catch (error) {
            console.warn(error)
        }
    }
    return (
        <div className="w-full h-full px-3 relative">
            <div className="w-full flex flex-row items-center">
                {record &&
                    <div className="flex flex-row items-center w-full justify-between">
                        <div className="w-1/2">
                            <div className="w-full flex items-center">
                                <span className="font-medium text-black">{t('call_recording')}</span>
                            </div>
                        </div>
                        <div className="w-1/2 flex justify-end">
                            <audio controls className="h-8">
                                <source src={record} />
                            </audio>
                        </div>
                    </div>
                }
            </div>
            <div className="w-full pt-2">
                <span className="font-medium text-black">{t('purpose')}:</span>

                <div className="w-full">
                    <span className="font-normal">{data?.purpose}</span>
                </div>
            </div>
            <StatusCallContact
                title={t('call_result') || ''}
                setConfirmType={(value) => {
                    data!.care_data!.confirmation_result_type = value
                }}
                confirmType={data!.care_data!.confirmation_result_type}
                data={dataCallTranslate}
                cancelType={data?.care_data?.call_canceled_type}
                onSelectCancelType={(value) => data!.care_data!.call_canceled_type = value}
            />

            <div className="w-full">
                <div className="w-full mt-3">
                    <div className="w-ful mb-1">
                        <span className="font-medium text-black">{t('note_description')}:</span>
                    </div>
                    <textarea className="w-full h-[100px] px-3 py-2 placeholder:text-gray-500 focus:outline-none focus:border focus:border-blue-600 "
                        ref={noteRef}
                        style={{ resize: 'none' }}
                        placeholder={t('note_description_placeholder') || ""}
                        value={data?.care_data?.content_in_call}
                        onChange={(e) => { data!.care_data!.content_in_call = e.target.value }}
                    ></textarea>
                </div>
            </div>
            <LevelContactCall title={step === 3 ? t('contact_status_after_call')! : t('contact_status')!}
                onUpdateLevel={(item) => {
                    data!.care_data!.lead_level_id = item.id
                    onUpdateLevel(item)
                }}
                activeLevelId={data!.care_data!.lead_level_id}
            />
            <NextActionContact
                todo={data?.todo}
                setTodo={(value) => data!.todo = value}
                setTimeCallAgain={(value) => data!.care_data!.call_again_type_time = value}
                callAgainType={data?.care_data?.call_again_type_time}
            />

            <div className="w-full mt-3 px-3 py-2.5 flex justify-end border-t border-gray-300">
                <ButtonBase
                    label={t('save') || ''}
                    onClick={onSubmit}
                    template="ActionBlueOutline"
                    iconLeft="save-outline"
                    size="xs"
                />
            </div>
            {loadingU &&
                <div className="w-full h-full opacity-100 absolute left-0 right-0 bottom-0 top-0 z-50
                        flex justify-center items-center flex-col"
                    style={{ backgroundColor: "rgba(255,255,255,0.5)" }}>
                    <Spin />
                    <span>Loading...</span>
                </div>
            }
        </div >
    );
})