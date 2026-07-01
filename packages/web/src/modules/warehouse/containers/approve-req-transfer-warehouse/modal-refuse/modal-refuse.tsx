import { APPROVE_REQ_TRANSFER_WAREHOUSE_STATUS, ApproveReqTransferWarehouseModel, REASON_REFUSE_APPROVE_REQ_TRANSFER } from "core-model";
import { WarehouseApproveReqTransferUseCase, useWarehouseApproveReqTransferContext } from "core-modules";
import { observer } from "mobx-react";
import moment from "moment";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { ButtonBase, IconBase, RadioGroup, Toast } from "web-components";
import './modal-refuse.css';
interface IProps {
    item: ApproveReqTransferWarehouseModel;
    onCloseModal: (value: boolean) => void;
}

export const ModalRefuse = observer(({ item, onCloseModal }: IProps) => {
    const [t] = useTranslation("approve-request-transfer");
    const { onRefresh } = useWarehouseApproveReqTransferContext()
    const [notes, setNotes] = useState<string>()
    const [reasonRefuse, setReasonRefuse] = useState<number>()
    const [reasonRefuseErr, setReasonRefuseErr] = useState<string>("")
    const handleSave = async () => {
        if (!reasonRefuse) {
            setReasonRefuseErr(t('reason_refuse_error')!)
            return
        }
        let params = {
            stock_transfer_ids: [item?.id!],
            status: APPROVE_REQ_TRANSFER_WAREHOUSE_STATUS.STATUS_REFUSE,
            reason_refuse: reasonRefuse,
            notes: notes,
        }
        let p = new WarehouseApproveReqTransferUseCase();
        await p.postApproveReqTransfer(params)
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
                <div className='flex flex-row justify-between items-center h-full w-full border-b px-4 border-gray-100'>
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
                                    <IconBase icon="profile-outline" size={16} />
                                    <span>{t('person_at')}: {item?.created_by!.fullname}</span>
                                </div>
                                <div className="flex flex-row space-x-1 items-center">
                                    <IconBase icon="clock-outline" size={16} />
                                    <span>{t('date_create')}: {moment(item?.created_at).format('DD/MM/YYYY')}</span>
                                </div>
                                <div className="flex flex-row space-x-1 items-center">
                                    <IconBase icon="clock-outline" size={16} />
                                    <span>{t('transfer_term')}: {moment(item?.due_date).format('DD/MM/YYYY')}</span>
                                </div>
                            </div>
                            <div className="flex flex-col space-x-1 items-center text-lmd">
                                <span className="text-gray-500 ">{t("receiving_warehouse")} </span>
                                <span className="font-medium "> {item.to_warehouse!.name} </span>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="flex flex-col space-y-[6px] mb-5">
                    <span className="font-medium text-lmd text-gray-900">{t('modal_title')}</span>
                    <span className="text-red-400 text-xs">{reasonRefuseErr}</span>
                    <RadioGroup
                        vertical
                        data={[
                            {
                                label: t('radio_label1'),
                                value: REASON_REFUSE_APPROVE_REQ_TRANSFER.REASON_REFUSE_NO_NEED_ANYMORE
                            },
                            {
                                label: t('radio_label2'),
                                value: REASON_REFUSE_APPROVE_REQ_TRANSFER.REASON_REFUSE_OUTDATE
                            },
                            {
                                label: t('radio_label3'),
                                value: REASON_REFUSE_APPROVE_REQ_TRANSFER.REASON_REFUSE_OTHER
                            }
                        ]}
                        value={reasonRefuse}
                        className='text-md text-black'
                        onChange={(value) => setReasonRefuse(value)}
                    />
                </div>
                <div className="flex flex-col space-y-2">
                    <span className="font-medium text-lmd text-gray-900">{t('decs')}</span>
                    <textarea
                        placeholder={t('decs') || ''}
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
