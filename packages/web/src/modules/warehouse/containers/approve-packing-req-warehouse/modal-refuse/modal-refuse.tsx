import { APPROVE_PACKING_REQ_WAREHOUSE_STATUS, ApprovePackingReqWarehouseModel, REASON_REFUSE_APPROVE_PACKING_REQ } from "core-model";
import { WarehouseApprovePackReqUseCase, useWarehouseApprovePackReqContext } from "core-modules";
import { observer } from "mobx-react";
import moment from "moment";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { ButtonBase, IconBase, RadioGroup, Toast } from "web-components";
import './modal-refuse.css';
interface IProps {
    item: ApprovePackingReqWarehouseModel;
    onCloseModal: (value: boolean) => void;
}

export const ModalRefuse = observer(({ item, onCloseModal }: IProps) => {
    const [t] = useTranslation("approve-packing-req");
    const { onRefresh } = useWarehouseApprovePackReqContext()
    const [notes, setNotes] = useState<string>()
    const [reasonRefuse, setReasonRefuse] = useState<number>()
    const [reasonRefuseErr, setReasonRefuseErr] = useState<string>("")
    const handleSave = async () => {
        if (!reasonRefuse) {
            setReasonRefuseErr(t('reason_refuse_error')!)
            return
        }
        let params = {
            request_packing_ids: [item?.id!],
            reason_refuse: reasonRefuse,
            notes: notes,
            status: APPROVE_PACKING_REQ_WAREHOUSE_STATUS.STATUS_REFUSE
        }
        let p = new WarehouseApprovePackReqUseCase();
        await p.postDataApprovePackReq(params)
        if (p) {
            Toast(t("refuse_success"), 'success')
            onCloseModal(false);
            clearData()
            onRefresh()
        } else {
            Toast(t("refuse_error"), 'error')
        }
    }
    const clearData = () => {
        setNotes(undefined);
        setReasonRefuse(undefined)
        setReasonRefuseErr('')
    }

    return (
        <div className='flex flex-col justify-between' onClick={(e) => e.stopPropagation()}>
            <div className='flex-none h-[52px] w-full'>
                <div className='flex flex-row justify-between items-center h-full w-full border-b-[1px] px-4 border-gray-100'>
                    <span className='text-llg text-black font-medium'>{t('modal_title')}</span>
                    <button onClick={() => { onCloseModal(false); }}
                    >
                        <IconBase icon='close-outline' size={20} color={Colors.black} />
                    </button>
                </div>
            </div>
            <div className="w-full flex flex-col px-4 pt-[10px] pb-6">
                <div className="w-full flex flex-col px-3 py-2.5 mb-5 bg-blue-50">
                    <span className="font-medium text-llg">{item.code}</span>
                    <div className="w-full flex">
                        <div className="w-1/2 flex flex-row justify-between">
                            <div className="flex flex-col space-y-1">
                                <div className="flex flex-row space-x-1 items-center">
                                    <IconBase icon="clock-outline" size={16} />
                                    <span>{t('created_by')}: {moment(item?.created_at).format('DD/MM/YYYY')}</span>
                                </div>
                                <div className="flex flex-row space-x-1 items-center">
                                    <IconBase icon="profile-outline" size={16} />
                                    <span>{t('date_by')}: {item?.created_by.fullname}</span>
                                </div>
                            </div>
                            <div className="flex flex-col space-y-1">
                                <div className="flex flex-row space-x-1 items-center">
                                    <IconBase icon="clock-outline" size={16} />
                                    <span>{t('person_by')}: {item.request_by.fullname}</span>
                                </div>
                                <div className="flex flex-row space-x-1 items-center">
                                    <IconBase icon="profile-outline" size={16} />
                                    <span>{t('packing_at')}:{moment(item?.packing_due_date).format('DD/MM/YYYY')}</span>
                                </div>
                            </div>
                        </div>
                        {item.reason_type == "1" && <span className="text-end w-1/2 pr-20">{t("new_product")}</span>}

                    </div>

                </div>
                <div className="flex flex-col space-y-[6px] mb-5">
                    <span className="font-medium text-lmd text-gray-900">{t('reason_label')}</span>
                    <span className="text-red-400 text-xs">{reasonRefuseErr}</span>
                    <RadioGroup
                        vertical
                        data={[
                            {
                                label: t('radio_label1'),
                                value: REASON_REFUSE_APPROVE_PACKING_REQ.REASON_REFUSE_INGREDIENT
                            },
                            {
                                label: t('radio_label2'),
                                value: REASON_REFUSE_APPROVE_PACKING_REQ.REASON_REFUSE_GROUP_BUNDLE
                            },
                            {
                                label: t('radio_label3'),
                                value: REASON_REFUSE_APPROVE_PACKING_REQ.REASON_REFUSE_OTHER
                            }
                        ]}
                        value={reasonRefuse}
                        className='text-md text-black'
                        onChange={(value) => setReasonRefuse(value)}
                    />

                </div>
                <div className="flex flex-col space-y-2">
                    <span className="font-medium text-lmd text-gray-900">{t('desc')}</span>
                    <textarea
                        placeholder={t('desc') || ''}
                        className="w-full h-[120px] px-3 py-[10px] border border-gray-200 placeholder:text-gray-500 focus:outline-none"
                        style={{ resize: 'none' }}
                        value={notes}
                        onChange={(e) => (setNotes(e.target.value))}
                    />
                </div>
            </div>
            <div className='flex-none h-[52px] w-full flex items-center justify-end space-x-2 px-4 border-t-[1px] border-gray-100'>
                <ButtonBase label={t('cancel') || ''} size='xs'
                    onClick={() => onCloseModal(false)}
                />
                <ButtonBase
                    template='ActionBlue'
                    size='xs'
                    label={t('confirm') || ''}
                    iconLeft="save"
                    onClick={handleSave}
                />
            </div>
        </div>

    )
})
