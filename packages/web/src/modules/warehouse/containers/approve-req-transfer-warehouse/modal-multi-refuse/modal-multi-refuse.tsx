import { APPROVE_REQ_TRANSFER_WAREHOUSE_STATUS, REASON_REFUSE_APPROVE_REQ_TRANSFER } from "core-model";
import { WarehouseApproveReqTransferUseCase, useWarehouseApproveReqTransferContext } from "core-modules";
import { observer } from "mobx-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { ButtonBase, IconBase, RadioGroup, Toast } from "web-components";
import { ItemMultiRefuse } from "./item-multi-refuse";

interface IProps {
    onCloseModal: (value: boolean) => void;
}

export const ModalMultiRefuse = observer(({ onCloseModal }: IProps) => {
    const [t] = useTranslation("approve-request-transfer");
    const { dataSelect, setDataSelect, onRefresh } = useWarehouseApproveReqTransferContext()
    const [notes, setNotes] = useState<string>()
    const [reasonRefuse, setReasonRefuse] = useState<number>()
    const [reasonRefuseErr, setReasonRefuseErr] = useState<string>("")
    const handleSave = async () => {
        if (!reasonRefuse) {
            setReasonRefuseErr(t('reason_refuse_error')!)
            return
        }
        const requestPackingIds = dataSelect.map((item) => item.id);
        let params = {
            stock_transfer_ids: requestPackingIds,
            status: APPROVE_REQ_TRANSFER_WAREHOUSE_STATUS.STATUS_REFUSE,
            reason_refuse: reasonRefuse,
            notes: notes,
        }
        console.log("params", params);

        let p = new WarehouseApproveReqTransferUseCase();
        await p.postApproveReqTransfer(params)
        if (p) {
            onClose()
            Toast(t("refuse_success"), 'success');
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
    const onClose = () => {
        clearData();
        onCloseModal(false);
        setDataSelect([]);

    }
    const dataRadio = [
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
    ];

    return (
        <div className='flex flex-col justify-between' onClick={(e) => e.stopPropagation()}>
            <div className='flex-none h-[52px] w-full'>
                <div className='flex flex-row justify-between items-center h-full w-full border-b px-4 border-gray-100'>
                    <span className='text-llg text-black font-medium'>{t('modal_title')}</span>
                    <button onClick={() => {
                        onCloseModal(false)
                    }}
                    >
                        <IconBase icon='close-outline' size={20} color={Colors.black} />
                    </button>
                </div>
            </div>
            <div className="w-full flex">
                <div className="flex flex-1 flex-col border-r">
                    <span className="font-medium text-lmd bg-blue-50 pl-4 py-2">{t("request_selected")} ({dataSelect.length})</span>
                    <div className="h-[450px] overflow-y-auto">
                        {dataSelect.length > 0 && dataSelect.map((item, index) => <ItemMultiRefuse item={item} key={index} />)}
                    </div>
                </div>
                <div className="w-full flex-[2] flex flex-col">
                    <span className="font-medium text-lmd bg-blue-50 pl-4 py-2">{t("title_radio")}</span>
                    <div className="px-4 pt-2.5">
                        <span className="text-red-400 text-xs">{reasonRefuseErr}</span>
                        <RadioGroup primary vertical data={dataRadio} value={reasonRefuse} onChange={(e) => { setReasonRefuse(e) }} />
                        <div className="w-full flex flex-col pt-5 space-y-1">
                            <span className="font-medium text-lmd">{t("decs")}</span>
                            <textarea
                                placeholder={t('decs') || ''}
                                className="w-full h-[120px] px-3 py-2.5 border border-gray-200 placeholder:text-gray-500 focus:outline-none"
                                style={{ resize: 'none' }}
                                value={notes}
                                onChange={(e) => (setNotes(e.target.value))}
                            />
                        </div>
                    </div>
                </div>
            </div>
            <div className='flex-none h-[52px] w-full flex items-center justify-end space-x-2 px-4 border-t border-gray-100'>
                <ButtonBase label={t('cancel') || ''} size='xs' onClick={() => { onClose() }} />
                <ButtonBase
                    template='ActionBlue'
                    size='xs'
                    label={t('refuse') || ''}
                    iconLeft="close-outline"
                    onClick={() => { handleSave() }}
                />
            </div>
        </div>
    )
})