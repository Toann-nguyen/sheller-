import { INVENTORY_EXPORT_STATUS } from 'core-model';
import { useCreateExportWarehousesContext, useManagementExportWarehousesContext } from "core-modules";
import { observer } from 'mobx-react';
import { useCallback, useRef, useState } from 'react';
import { useTranslation } from "react-i18next";
import { hideLoading, showLoading } from 'web-common';
import { ButtonBase, Toast } from "web-components";
import { ModalNotiFyWarning } from 'web-container';
import { HeaderCreateExport } from './create-bill/header-create-export';
import { InforExporttWarehouse } from './create-bill/infor-export-warehouse';
import { AddShippingPartnerModal } from './modals/add-shipping-partner-modal';
import { ModalPrintProductExport } from './modals/modal-print-product-export/modal-print-product-export';
import { TabExportWarehouse } from './tab-export-warehouse';

interface IProps {
}

let validateCallback = async () => {
    return true;
}
let validateDataListCallback = async () => {
    return true;
}

export const CreateExportWareHouseBill = observer((props: IProps) => {
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });
    const { data, onSubmitDraft, rejectBill, clearData, onSubmitStep, addScan } = useCreateExportWarehousesContext()
    const [clearErrorCallback, setClearErrorCallback] = useState<boolean>(false)
    const { setCreateOrUpdate, onRefresh } = useManagementExportWarehousesContext();
    const [barcode, setBarcode] = useState<string>();
    const [isOpenNotify, onOpenNotify] = useState(false)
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
            data.isCheckValidate = await Promise.resolve(false)
            data.isCheckValidate = await Promise.resolve(true)
            let check1 = await checkFillAllRequireInformation();
            let check2 = await checkValidateDDataList();
            if (check1 && check2) {
                showLoading()
                let res = await onSubmitDraft();
                if (!res.status) {
                    Toast(res.message || '', 'error');
                } else {
                    Toast(t('save_success'), 'success');
                    clearData()
                    onRefresh();
                }
                hideLoading()
            }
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
                    Toast(t('save_success'), 'success');
                    data.isCheckValidate = await Promise.resolve(false)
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
            onOpenNotify(false)
            showLoading()
            let res = await rejectBill()
            if (res.status) {
                onClose()
            }
            hideLoading()
        } catch (error) {
            console.log(error)
        }
    }

    const handleKeyDown = async (event) => {
        if (event.key === 'Enter') {
            event.preventDefault();
            if (barcode) {
                let uc = await addScan(barcode);
                if (!uc.status) {
                    Toast(t(uc.message || ""), 'error');
                }
            }
            setBarcode(undefined);
            refInputScan.current.value = '';

            // Your logic here
        }
    };

    return (
        <div className='w-full z-0 bg-white'
        // onClick={() => refInputScan.current.focus()}
        >

            <div className="w-full border-dashed border-b-[1px] h-[48px] flex flex-start justify-between items-center px-4">
                <span className="text-[16px] leading-[20px] font-[500]">{t("export")}</span>
                <div className='flex flex-row space-x-3'>
                    <ButtonBase label={t("print_bill_export")!}
                        iconLeft='printer-outline' size='xs'
                        template='ActionBlueNoBorder'
                        onClick={() => {
                            if (data.type != undefined) {
                                setOpenPrintModal(true)
                            }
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
            <HeaderCreateExport />
            <InforExporttWarehouse checkValidateCallBack={setValidateCallback} clearErrorCallBack={clearErrorCallback} />
            <input ref={refInputScan} className='-z-50 absolute'
                onChange={(e) => { setBarcode(e.target.value) }}
                onKeyDown={handleKeyDown}
            />
            <TabExportWarehouse checkValidateCallBack={setValidateDataListCallback} />

            <div className="w-full h-[52px] border-y py-[10px] px-3 flex flex-row items-center justify-end space-x-2">
                {(data?.step! < INVENTORY_EXPORT_STATUS.STATUS_FINISHED) &&
                    <>
                        <ButtonBase
                            label={t('button_cancel') || ''}
                            onClick={() => onOpenNotify(true)}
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
                {data?.step === INVENTORY_EXPORT_STATUS.STATUS_FINISHED &&
                    <ButtonBase
                        label={t('complete') || ''}
                        onClick={() => {
                            clearData()
                            onRefresh()
                        }}
                        size='xs'
                        template='ActionBlue'
                        iconLeft='complete'
                    />
                }
                {(data?.step! === INVENTORY_EXPORT_STATUS.STATUS_FINISHED) &&
                    <ButtonBase
                        label={t('close') || ''}
                        onClick={onClose}
                        size='xs'
                        template='ActionBaseBorder'
                    />
                }
            </div>

            {/* package modal */}
            <AddShippingPartnerModal />
            <ModalNotiFyWarning
                icon="warning"
                onCloseModal={onOpenNotify}
                isOpenModal={isOpenNotify}
                onCancel={() => { onOpenNotify(false) }}
                onConfirm={() => onReject()}
                message={t("message_notify_cancel_export_bill")}
            />
            <ModalPrintProductExport isOpen={openPrintModal}
                data={data}
                onCloseModal={(value) => setOpenPrintModal(value)}
            />
        </div >

    )
})