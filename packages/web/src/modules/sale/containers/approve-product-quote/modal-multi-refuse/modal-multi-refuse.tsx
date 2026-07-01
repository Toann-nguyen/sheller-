import { APPROVE_PRODUCT_QUOTE_SHEET_TYPE, REASON_REFUSE_APPROVE_PRODUCT_QUOTE } from "core-model";
import { useApproveProductQuoteContext } from "core-modules";
import { ProductQuoteAPI } from "core-server";
import { observer } from "mobx-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { hideLoading, showLoading } from "web-common";
import { ButtonBase, IconBase, RadioGroup, Toast } from "web-components";
import { ItemMultiRefuse } from "./item-multi-refuse";
import "./modal-multi-refuse.css";

interface IProps {
    onCloseModal: (value: boolean) => void;
}

export const ModalMultiRefuse = observer(({ onCloseModal }: IProps) => {
    const [t, i18n, ready] = useTranslation("product_price_quote")
    const { dataSelect, setDataSelect, onRefresh } = useApproveProductQuoteContext()
    const [notes, setNotes] = useState<string>()
    const [reasonRefuse, setReasonRefuse] = useState<number>()
    const [reasonRefuseErr, setReasonRefuseErr] = useState<string>("")
    const handleSave = async () => {
        if (!reasonRefuse) {
            setReasonRefuseErr(t('reason_refuse_error')!)
            return
        }
        const reQuestApprove = dataSelect.map((item) => item.id);
        let params = {
            ids: reQuestApprove,
            reason_type: reasonRefuse,
            reason_description: notes,
            approval_status: APPROVE_PRODUCT_QUOTE_SHEET_TYPE.REJECT
        }
        showLoading()
        let res = await ProductQuoteAPI.approveProductQuote(params);
        if (res.Status) {
            onClose()
            Toast(res.Message || "", 'success');
            onRefresh()
        } else {
            Toast(res.Message || "", 'error')
        }
        hideLoading()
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
            value: REASON_REFUSE_APPROVE_PRODUCT_QUOTE.INCONSISTENT
        },
        {
            label: t('radio_label2'),
            value: REASON_REFUSE_APPROVE_PRODUCT_QUOTE.OTHER
        },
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
                    <span className="font-medium text-lmd bg-blue-50 pl-4 py-2">{t("selected_req")} ({dataSelect.length})</span>
                    <div className="h-[450px] overflow-y-auto">
                        {dataSelect.length > 0 && dataSelect.map((item, index) => <ItemMultiRefuse item={item} key={index} />)}
                    </div>
                </div>
                <div className="w-full flex-[2] flex flex-col">
                    <span className="font-medium text-lmd bg-blue-50 pl-4 py-2">{t("reason_label")}</span>
                    <div className="px-4 pt-2.5">
                        <span className="text-red-400 text-xs">{reasonRefuseErr}</span>
                        <RadioGroup primary vertical data={dataRadio} value={reasonRefuse} onChange={(e) => { setReasonRefuse(e) }} />
                        <div className="w-full flex flex-col pt-5 space-y-1">
                            <span className="font-medium text-lmd">{t("desc")}</span>
                            <textarea
                                placeholder={t('desc') || ''}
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
                <ButtonBase label={t('close') || ''} size='xs'
                    onClick={() => {
                        onClose()
                    }}
                />
                <ButtonBase
                    template='ActionBlue'
                    size='xs'
                    label={t('apply') || ''}
                    iconLeft="close-outline"
                    onClick={() => {
                        handleSave()
                    }}
                />
            </div>
        </div>
    )
})