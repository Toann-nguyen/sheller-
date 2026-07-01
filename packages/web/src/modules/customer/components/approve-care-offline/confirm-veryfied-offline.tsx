import { Dropdown } from "antd"
import { ApproveCareOfflineContactModel, ApproveCareOfflineType, CustomerModel, VerificationType } from "core-model"
import { ApproveCareOfflineContactUseCase, useActionCall, useCallDataHook } from "core-modules"
import { CallAPI, CustomerAPI, baseUrl } from "core-server"
import { useCoreStores } from "core-store"
import { observer } from "mobx-react"
import moment from "moment"
import { useEffect, useState } from "react"
import { useTranslation } from "react-i18next"
import { PhotoView } from "react-photo-view"
import { getLocalStream } from "src/based/common/utils/request-permission"
import { Colors } from "web-assets"
import { hideLoading, showLoading } from "web-common"
import { AudioView, ButtonAdd, ButtonBase, IconBase, Toast } from "web-components"

interface IProps {
    item: ApproveCareOfflineContactModel;
    open: boolean;
    close: () => void;
}
export const ConfirmVeryfiedOffline = observer(({ item, open, close }: IProps) => {
    const [t,] = useTranslation("approve-care-offline");
    const [notes, setNotes] = useState<string>('')
    const [verification, setVerification] = useState<number>(VerificationType.VERIFICATION_BY_CALL);
    const { sessionStore } = useCoreStores()
    const { setPhoneActive, phoneActive, actionState } = useCallDataHook();
    const [phoneContactDefault, setPhoneContactDetail] = useState();
    const { makeCall } = useActionCall();
    const [detail, setDetail] = useState<CustomerModel>();
    const [tCall] = useTranslation('call');
    const [record, setRecord] = useState();

    useEffect(() => {
        if (open) {
            CustomerAPI.detailCustomer(item.customer_id).then((res) => {
                if (res.Status) {
                    setDetail(res.Data.data);
                    if (res.Data.data.phone_number) {
                        setPhoneContactDetail(res.Data.data.phone_number)
                    }
                }
            })
        }
    }, [open])


    const onSelectPhoneFrom = (value) => {
        let result = sessionStore.profile?.call_accounts?.find(x => String(x.id) === String(value));
        setPhoneActive(result);
    }

    const onSaveExact = async (verification_result?: ApproveCareOfflineType) => {
        let params: any = {
            notes: notes,
            verification_by: verification,
            verification_result: verification_result,
            verification_content: undefined,
        }
        if (item.verification_content) {
            params.verification_content = {
                call: {
                    uuid: item.verification_content.call?.uuid,
                    from_extension_id: item.verification_content.call?.from_extension_id,
                    record: record,
                }
            }
        }
        showLoading();
        let p = new ApproveCareOfflineContactUseCase();
        let res = await p.postApprove(item.id!, params)
        hideLoading();
        if (res.status) {
            Object.assign(item, res.data)
            Toast(t("success"), 'success')
        } else {
            Toast(t("error"), 'error')
        }
    };

    useEffect(() => {
        if (item.verification_by) {
            setVerification(item.verification_by)
        }
        if (item.notes) {
            setNotes(item.notes)
        }
    }, [item])


    const onCall = async () => {
        if (phoneContactDefault) {
            const res = await getLocalStream();
            if (res === "success") {
                let resCall = await makeCall(phoneContactDefault, detail)
                if (resCall.status) {
                    let params: any = {
                        notes: notes,
                        verification_by: verification,
                        verification_content: undefined,
                    }
                    if (actionState?.callId) {
                        params.verification_content = {
                            call: {
                                uuid: actionState?.callId,
                                from_extension_id: actionState.phoneActive?.id,
                            }
                        }
                    }

                    let p = new ApproveCareOfflineContactUseCase();
                    const res = await p.postApprove(item.id!, params);

                    if (res.status) {
                        Object.assign(item, res.data)
                    }
                    else {
                        Toast(t("error"), 'error')
                    }
                } else {
                    Toast(tCall(resCall.message || ""), 'error')
                }

            } else {
                Toast(tCall('error_microphone'), 'error')
            }
        }
    }

    const renderPhones = () => {
        return <Dropdown
            menu={{
                items: sessionStore.profile?.call_accounts ? sessionStore.profile?.call_accounts?.map((item) => {
                    return {
                        label: `${item.phone_number} - ${item.username}`,
                        key: String(item.id),
                        style: {
                            borderRadius: 0,
                        }
                    } as any
                }) : [],
                selectedKeys: [String(phoneActive?.id)],
                onClick: (e) => onSelectPhoneFrom(e.key),
                style: {
                    borderRadius: 0,
                    padding: 0,
                }
            }}
        >
            <button>
                <span className='text-gray-500'>{t("call_from")}: {phoneActive?.phone_number} - {phoneActive?.username}</span>
                <IconBase icon='arrowdown' size={16} color={Colors.gray[500]} />
            </button>
        </Dropdown >
    }

    let dataPhones: any = [];
    if (detail?.phone_number) {
        dataPhones = [...dataPhones, {
            key: detail?.phone_number,
            label: detail?.phone_number,
        }]
    }
    if (detail?.phone_number2) {
        dataPhones = [...dataPhones, {
            key: detail?.phone_number2,
            label: detail?.phone_number2,
        }]
    }
    if (detail?.phone_number3) {
        dataPhones = [...dataPhones, {
            key: detail?.phone_number3,
            label: detail?.phone_number3,
        }]
    }

    useEffect(() => {
        if (item.verification_content?.call?.uuid && item.verification_content?.call.from_extension_id) {
            CallAPI.getRecord(item.verification_content?.call?.uuid, item.verification_content?.call?.from_extension_id).then(res => {
                if (res.Status && res.Data.data.records.length > 0)
                    setRecord(res.Data.data.records[0])
            })
        }
    }, [item.verification_content?.call?.uuid, item.verification_content?.call?.from_extension_id])

    return <div>
        <div className="w-full px-3 flex border-t">
            <div className="w-2/3 flex flex-col pt-3 space-y-2 ">
                <div className="flex space-x-1">
                    <IconBase color={Colors.blue[500]} icon="takecare-outline" size={"16px"} />
                    <div className="flex  text-lxs space-x-1">
                        <span className="font-medium">{item.care_by_name} </span>
                        <span>{t("in_visit")}</span>
                        <span className="font-medium">{item.customer_name} - {item.care_content?.address?.address}, {item.care_content?.address?.ward}, {item.care_content?.address?.district}, {item.care_content?.address?.province}</span>
                        <span>{t("at_time")}</span>
                        <span className="font-medium">{item.care_content!.time}</span>
                        <span>{t("date")}</span>
                        <span className="font-medium"> {moment(item.care_content!.date).format('DD/MM/YYYY')}</span>
                    </div>
                </div>
                <span className="font-medium text-lxs">{t("exchange")}</span>
                <div className="w-full px-3 ">
                    <div className="border p-3">{item.care_content!.content_in_call!.length > 370 ? (<div>{item.care_content!.content_in_call!.slice(0, 370)} ... <span className="text-blue-400">({t("write_more")})</span></div>) : item.care_content!.content_in_call}</div>
                </div>
                {item?.care_content?.media && item?.care_content?.media?.length > 0 &&
                    <div className="w-full bg-gray-50 p-3">
                        <div className="flex flex-row overflow-y-auto py-3 gap-x-2">
                            {item?.care_content?.media?.filter((x) => x.type === "image").map((item) =>
                                <div key={item.id} className="relative">
                                    <PhotoView key={item.id} src={baseUrl + "/api/v1/resources/view/" + item.id}>
                                        <img src={baseUrl + "/api/v1/resources/view/" + item.id} className="w-[100px] h-[100px] object-contain" />
                                    </PhotoView>
                                </div>
                            )}
                        </div>
                        <div className="flex flex-col space-y-1">
                            {item.care_content?.media?.filter((x) => x.type === "record").map((item) =>
                                <div key={item.id} className="flex flex-row space-x-2">
                                    <AudioView id={item.id} />
                                </div>
                            )}
                        </div>
                    </div>
                }
                <div className="w-full flex space-x-1 pb-3">
                    <span className="font-medium">{t("next_action")}: </span>
                    <span>{t("callback_at_time")} {item.care_content!.time} {t("date")} {moment(item.care_content!.date).format('DD/MM/YY')} </span>
                </div>
            </div>
            <div className="w-1/3 border-l p-3 flex flex-col space-y-2">
                <span className="text-gray-500">{t("verified_by")}: </span>
                <div className="flex space-x-2">
                    <button
                        disabled={!!item.verification_result}
                        onClick={() => setVerification(VerificationType.VERIFICATION_BY_CALL)}>
                        <IconBase color={verification === VerificationType.VERIFICATION_BY_CALL ? Colors.green[500] : Colors.gray[500]} icon="call-outline" size={"28px"} />
                    </button>
                    <button
                        disabled={!!item.verification_result}
                        onClick={() => setVerification(VerificationType.VERIFICATION_BY_FACEBOOK)} >
                        <IconBase
                            color={verification === VerificationType.VERIFICATION_BY_FACEBOOK ? Colors.blue[400] : Colors.gray[500]} icon="facebook-outline" size={"28px"} />
                    </button>
                    <button
                        disabled={!!item.verification_result}
                        onClick={() => setVerification(VerificationType.VERIFICATION_BY_ZALO)}  >
                        <IconBase color={verification === VerificationType.VERIFICATION_BY_ZALO ? Colors.blue[400] : Colors.gray[500]} icon="zalo-outline" size={"28px"} />
                    </button>
                </div>
                {item.verification_result ?
                    <span className="text-gray-700">{t("note")}: {item.notes}</span>
                    :
                    <textarea
                        disabled={!!item.verification_result}
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder={t("note")!}
                        className="focus:outline-none border h-[96px] rounded-md p-2 w-full" />
                }
                {record &&
                    <div className="flex flex-row space-x-2">
                        <audio src={record} controls className="h-8 " />
                    </div>
                }
                {verification === VerificationType.VERIFICATION_BY_CALL && !item.verification_content?.call && !item.verification_result &&
                    <div className="flex flex-row justify-between">
                        {renderPhones()}
                        <ButtonAdd
                            menus={dataPhones}
                            iconLeft={"call-outline"}
                            label={phoneContactDefault}
                            template='ActionBlue'
                            onSelectItem={(key) => setPhoneContactDetail(key)}
                            onClick={onCall}
                        />
                    </div>
                }
                {(verification !== VerificationType.VERIFICATION_BY_CALL || item.verification_content?.call) && !item.verification_result &&
                    <div className="w-full flex justify-end pt-7  space-x-3">
                        <ButtonBase size="xs" label={t("later")!}
                            template="ActionBase"
                            onClick={() => close()}
                        />
                        <ButtonBase size="xs" label={t("cheat")!}
                            template="ActionBlueOutline"
                            onClick={() => onSaveExact(ApproveCareOfflineType.VERIFICATION_STATUS_INCORRECT)}
                        />
                        <ButtonBase size="xs" label={t("exact")!}
                            template="ActionBlue"
                            onClick={() => onSaveExact(ApproveCareOfflineType.VERIFICATION_STATUS_CORRECT)}
                        />
                    </div>
                }
            </div>
        </div>
    </div>
})