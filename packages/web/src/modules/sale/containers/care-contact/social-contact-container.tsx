import { Modal, Spin } from "antd";
import { dataCallOtherTranslate } from "core-assets";
import { LeadLevelStatus } from "core-model";
import { SocialContactProvider, useContactDetailContext, useSocialContactContext } from "core-modules";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { hideLoading, showLoading } from "web-common";
import { ButtonBase, Toast } from "web-components";
import { LevelContactCall } from "../../components/detail-contact/level-contact-call";
import { NextActionContact } from "../../components/detail-contact/next-action-contact";
import { PurposeCallContact } from "../../components/detail-contact/purpose-call-contact";
import { SocialLinkContact } from "../../components/detail-contact/social-link-contact";
import { StatusCallContact } from "../../components/detail-contact/status-call-contact";
const { confirm } = Modal;
export const SocialContactContainer = () => {
    const { detail } = useContactDetailContext()

    return (
        <SocialContactProvider detail={detail}>
            <SocialContact />
        </SocialContactProvider>
    );
}

const SocialContact = observer(() => {
    const [t, i18n, ready] = useTranslation('contact', { keyPrefix: 'care_social_contact' });
    const { data, onValidate, onCreate, loading } = useSocialContactContext();
    const [tDetail] = useTranslation('contact', { keyPrefix: 'detail_contact' });
    const { onUpdateLevelContactV2, setLoadingHistory } = useContactDetailContext();

    const dataSuggest = [
        {
            id: 1,
            name: t('care_social_periodic'),
        },
        {
            id: 2,
            name: t('care_social_contact'),
        },
        {
            id: 3,
            name: t('notification_social'),
        },
        {
            id: 4,
            name: t('care_social_periodic1'),
        },
        {
            id: 5,
            name: t('care_social_periodic2'),
        },
    ]

    const onSubmit = async () => {
        try {
            setLoadingHistory(true)
            showLoading();
            let res = await onValidate();
            hideLoading();
            if (!res.status) {
                setLoadingHistory(false)
                Toast(t(res.message!), "error");
                return;
            } else {
                let resCare = await onCreate();
                if (resCare.status) {
                    Toast(t(resCare.message!), 'success')
                } else {
                    Toast(resCare.message!, 'error')
                }
                setLoadingHistory(false)
            }
        } catch (error) {
            setLoadingHistory(false)
            hideLoading();
        }
    }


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
        <div className="w-full h-full pt-3 bg-gray-25 relative">
            <SocialLinkContact
                confirmCareType={data!.care_type_id}
                setCareType={(value) => {
                    data!.care_type_id = value
                }}
                careTypeOther={data!.care_data!.care_type_other_name}
                setCareTypeOther={(name) => {
                    data!.care_data!.care_type_other_name = name
                }}
            />

            <PurposeCallContact
                title={t('purpose') || ''}
                placeholder={t('purpose_placeholder') || ''}
                suggest={t('suggest') || ''}
                dataPurpose={dataSuggest}
                value={data?.purpose || ''}
                setValue={(value) => data!.purpose = value}
            />

            <div className="w-full px-3">
                <StatusCallContact
                    title={t('care') || ''}
                    setConfirmType={(value) => {
                        data!.care_data!.confirmation_result_type = value
                    }}
                    confirmType={data!.care_data!.confirmation_result_type}
                    data={dataCallOtherTranslate}
                    cancelType={data?.care_data?.call_canceled_type}
                    onSelectCancelType={(value) => data!.care_data!.call_canceled_type = value}
                />

                <div className="w-full my-2">
                    <div className="w-ful mb-1">
                        <span className="font-medium text-black">{t('note_description')}:</span>
                    </div>
                    <textarea className="w-full h-[100px] px-3 py-2 placeholder:text-black focus:outline-none"
                        style={{ resize: 'none' }}
                        placeholder={t('note_description_placeholder') || ""}
                        value={data?.care_data?.content_in_call}
                        onChange={(e) => data!.care_data!.content_in_call = e.target.value}
                    ></textarea>
                </div>

                <LevelContactCall title={t('contact_status')!}
                    onUpdateLevel={(item) => {
                        onUpdateLevel(item)
                        data!.care_data!.lead_level_id = item.id
                    }}
                    activeLevelId={data!.care_data!.lead_level_id}
                />

                <NextActionContact
                    todo={data?.todo}
                    setTodo={(value) => data!.todo = value}
                    setTimeCallAgain={(value) => data!.care_data!.call_again_type = value}
                    callAgainType={data?.care_data?.call_again_type}
                />
            </div>

            <div className="w-full mt-3 px-3 py-2.5 flex justify-end border-t border-gray-100">
                {/* <ButtonBase
                    label={t('update_later') || ''}
                    onClick={() => { }}
                    template="ActionBgNone"
                    size="xs"
                /> */}
                <ButtonBase
                    label={t('save') || ''}
                    onClick={onSubmit}
                    template="ActionBlue"
                    iconLeft="save-outline"
                    size="xs"
                />
            </div>
            {loading &&
                <div className="w-full h-full opacity-100 absolute left-0 right-0 bottom-0 top-0 z-50
                        flex justify-center items-center flex-col"
                    style={{ backgroundColor: "rgba(255,255,255,0.5)" }}>
                    <Spin />
                    <span>Loading...</span>
                </div>
            }
        </div>
    );
})
