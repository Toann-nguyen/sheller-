import { FEE_CHECK_BILL_STATUS } from 'core-model';
import { useCreateControllingBillsContext, useManagementCodAndFeesContext } from "core-modules";
import { observer } from 'mobx-react';
import { useCallback, useRef, useState } from 'react';
import { useTranslation } from "react-i18next";
import { hideLoading, showLoading } from 'web-common';
import { ButtonBase, Toast } from "web-components";
import { InforControllingBill } from './bill-content';
import { ControllingBillHeader } from './bill-header';
import { TabSelectOptionToDoing } from './tab-select/tab-bill-infomation';


interface IProps {
}

let validateCallback = async () => {
    return true;
}
let validateDataListCallback = async () => {
    return true;
}

export const CreateCheckSheetScreen = observer((props: IProps) => {
    const [t, i18n, ready] = useTranslation('shipping', { keyPrefix: 'fee_and_code_reconciliation' });
    const { data, onSubmitDraft, rejectBill, clearData, onSubmitStep } = useCreateControllingBillsContext()
    const [clearErrorCallback, setClearErrorCallback] = useState<boolean>(false)
    const { setCreateOrUpdate, onRefresh } = useManagementCodAndFeesContext();
    const [barcode, setBarcode] = useState<string>();
    const [openPrintModal, setOpenPrintModal] = useState(false)
    const refInputScan = useRef<any>(null);

    const setValidateCallback = useCallback((value) => {
        validateCallback = value;
    }, []);
    const setValidateDataListCallback = useCallback((value) => {
        validateDataListCallback = value;
    }, []);

    const checkFillAllRequireInformation = async () => {
        if (validateCallback && await validateCallback()) {
            setClearErrorCallback(true)
            return true;
        }
        setClearErrorCallback(false)
        return false;
    }
    const checkValidateDDataList = async () => {
        if (validateDataListCallback && await validateDataListCallback()) {
            return true;
        }
        return false;
    }

    const onSaveDraft = async () => {
        try {
            showLoading()
            let res = await onSubmitDraft();
            if (!res.status) {
                Toast(res.message || '', 'error');
            } else {
                Toast(res.message || "", 'success');
                onClose()
            }
            hideLoading()
        } catch (error) {
            console.log(error)
        }
    }

    const onSave = async () => {
        try {
            data.isCheckValidate = await Promise.resolve(false)
            data.isCheckValidate = await Promise.resolve(true)
            let check1 = await checkFillAllRequireInformation();
            let check2 = await checkValidateDDataList();
            if (check1 && check2) {
                showLoading()
                let res = await onSubmitStep();
                if (!res.status) {
                    Toast(res.message || '', 'error');
                } else {
                    Toast(res.message || "", 'success');
                    data.isCheckValidate = await Promise.resolve(false)
                    onRefresh();
                }
                hideLoading()
            }
        } catch (e) {
            console.log(e)
        }
    }

    const onClose = () => {
        clearData()
        setClearErrorCallback(true)
        onRefresh();
    }


    const onReject = async () => {
        try {
            showLoading()
            let res = await rejectBill()
            if (res.status) {
                onClose()
                Toast(res.message || "", 'success');
            } else {
                Toast(res.message || '', 'error');
            }
            hideLoading()
        } catch (error) {
            console.log(error)
        }
    }


    // const handleKeyDown = async (event) => {
    //     if (event.key === 'Enter') {
    //         event.preventDefault();
    //         // Enter key was pressedp
    //         console.log('Enter key was pressed');
    //         console.log("scanvalue", barcode)
    //         if (barcode) {
    //             let uc = await addScan(barcode);
    //             if (!uc.status) {
    //                 Toast(t(uc.message || ""), 'error');
    //             }
    //         }
    //         setBarcode(undefined);
    //         refInputScan.current.value = '';
    //         // Your logic here
    //     }
    // };

    return (
        <div className='w-full z-0 bg-white'
        // onClick={() => refInputScan.current.focus()}
        >
            <div className="w-full border-dashed border-b-[1px] h-[48px] flex flex-start justify-between items-center px-4">
                <span className="text-[16px] leading-[20px] font-[500]">{t("header")}</span>
                <div className='flex flex-row space-x-3'>
                    <ButtonBase label={t("print_controlling_bill")!}
                        iconLeft='printer-outline' size='xs'
                        template='ActionBlueNoBorder'
                        onClick={() => {

                        }}
                    />
                    <ButtonBase
                        onClick={() => onClose()}
                        label={t("close")!}
                        iconLeft='close-outline'
                        size='xs'
                        template='ActionBase'
                    />
                </div>
            </div>
            <ControllingBillHeader />
            <InforControllingBill checkValidateCallBack={setValidateCallback} clearErrorCallBack={clearErrorCallback} />
            <input ref={refInputScan} className='-z-50 absolute'
                onChange={(e) => { setBarcode(e.target.value) }}
            // onKeyDown={handleKeyDown}
            />
            <TabSelectOptionToDoing checkValidateCallBack={setValidateDataListCallback} />

            <div className="w-full h-[52px] border-y py-[10px] px-3 flex flex-row items-center justify-end space-x-2">
                {(data?.step! < FEE_CHECK_BILL_STATUS.STATUS_FINISHED) &&
                    <>
                        <ButtonBase
                            label={t('button_cancel') || ''}
                            onClick={() => onReject()}
                            size='xs'
                        />
                        <ButtonBase
                            label={t('button_save') || ''}
                            size='xs'
                            onClick={() => onSaveDraft()}
                            template='ActionBlueOutline'
                            iconLeft='save'
                        />
                        <ButtonBase
                            label={t('button_save_more') || ''}
                            size='xs'
                            onClick={() => onSave()}
                            template='ActionBlue'
                            iconLeft='save'
                        />
                    </>
                }
                {data?.step === FEE_CHECK_BILL_STATUS.STATUS_FINISHED &&
                    <ButtonBase
                        label={t('bill_complete') || ''}
                        onClick={() => {
                            clearData()
                            onRefresh()
                        }}
                        size='xs'
                        template='ActionBlue'
                        iconLeft='complete'
                    />
                }
                {(data?.step! === FEE_CHECK_BILL_STATUS.STATUS_FINISHED) &&
                    <ButtonBase
                        label={t('close') || ''}
                        onClick={onClose}
                        size='xs'
                        template='ActionBaseBorder'
                    />
                }
            </div>
        </div >

    )
})