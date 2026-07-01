import { Modal } from 'antd';
import classNames from 'classnames';
import { INVENTORY_IMPORT_STATUS } from 'core-model';
import { useCreateImportWarehousesContext, useManagementImportWarehousesContext } from 'core-modules';
import { observer } from 'mobx-react';
import { useCallback, useState } from 'react';
import Barcode from 'react-barcode';
import { useTranslation } from 'react-i18next';
import { Colors } from 'web-assets';
import { hideLoading, showLoading } from 'web-common';
import { ButtonBase, IconBase, Toast } from 'web-components';
import { ModalNotiFyWarning } from 'web-container';
import { CompleteImport } from '../../../components/create-import-warehouse/complete-import';
import { InforImportWarehouse } from '../../../components/create-import-warehouse/information-import/infor-import-warehouse';
import { ModalConfirmImport } from '../../../components/create-import-warehouse/modal-confirm-import/modal-confirm-import';
import '../../../components/create-import-warehouse/modal-confirm-import/modal-confirm-import.css';
import { PrintImportModal } from '../print-bill-modal/print-bill-import-modal';
import { TabImportWarehouse } from './tab-create-import-warehouse';
interface IProps {
}

let validateCallback = async () => {
    return true;
}
let validateDataListCallback = async () => {
    return true;
}


export const CreateImportWarehouseContainer = observer((props: IProps) => {
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });

    const { setCreateOrUpdate, onRefresh, itemUpdate } = useManagementImportWarehousesContext()
    const { rejectBill, data, onSubmitStep, onSubmitDraft, clearData } = useCreateImportWarehousesContext();
    const [closeModal, onCloseModal] = useState<boolean>(false)
    const [isOpenNotify, onOpenNotify] = useState(false)
    const [openPrintBill, setOpenPrintBill] = useState<boolean>(false)
    const [clearErrorCallback, setClearErrorCallback] = useState<boolean>(false)

    const setValidateCallback = useCallback((value) => {
        validateCallback = value;
    }, []);

    const setValidateDataListCallback = useCallback((value) => {
        validateDataListCallback = value;
    }, []);

    const checkValidateDDataList = async () => {
        if (validateDataListCallback && await validateDataListCallback()) {
            return true;
        }
        return false;
    }


    let buttonAction = ""
    if (data.step == INVENTORY_IMPORT_STATUS.STATUS_NEW) buttonAction = t('button_save_more')
    if (data.step == INVENTORY_IMPORT_STATUS.STATUS_IN_PROGRESS) buttonAction = t('button_save_more')
    if (data.step == INVENTORY_IMPORT_STATUS.STATUS_FINISHED) buttonAction = t('complete')
    const dataStep = [
        { key: 1, label: t('create') },
        { key: 2, label: t('check') },
        { key: 3, label: t('complete') },
    ]

    const onClose = () => {
        setClearErrorCallback(true)
        clearData()
        onRefresh()
    }

    const onCancel = async () => {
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

    const onComplete = () => {
        clearData()
        onRefresh()
    }

    const onNextStep = async (step) => {
        if (step == INVENTORY_IMPORT_STATUS.STATUS_NEW || step == INVENTORY_IMPORT_STATUS.STATUS_IN_PROGRESS) {
            onSave()
        }
        if (step == INVENTORY_IMPORT_STATUS.STATUS_FINISHED) {
            onComplete()
        }
    }

    const checkChoseTypeOption = async () => {
        if (await validateCallback()) {
            setClearErrorCallback(true)
            return true
        }
        setClearErrorCallback(false)
        return false
    }

    const onSave = async () => {
        try {
            data.isCheckValidate = await Promise.resolve(false)
            data.isCheckValidate = await Promise.resolve(true)
            let check1 = await checkChoseTypeOption()
            let check2 = await checkValidateDDataList();
            if (check1 && check2) {
                showLoading()
                let res = await onSubmitStep();
                if (!res.status) {
                    Toast(t("update_inventory_warehouse_failed") || '', 'error');
                    onRefresh()
                } else {
                    Toast(t('update_inventory_warehouse_success') || '', 'success');
                    data.isCheckValidate = false
                }
                hideLoading()
            }
        } catch (error) {
        }
    }

    const onSaveDraft = async () => {
        try {
            data.isCheckValidate = await Promise.resolve(false)
            data.isCheckValidate = await Promise.resolve(true)
            let check1 = await checkChoseTypeOption()
            let check2 = await checkValidateDDataList();
            if (check1 && check2) {
                showLoading()
                let res = await onSubmitDraft();
                if (!res.status) {
                    Toast(t("update_inventory_warehouse_failed") || '', 'error');
                } else {
                    Toast(t('update_inventory_warehouse_success') || '', 'success');
                    setCreateOrUpdate(false)
                    setClearErrorCallback(true)
                    clearData()
                    onRefresh()
                }
                hideLoading()
            }
        } catch (error) {
        }
    }

    const onPrintBill = () => {
        setOpenPrintBill(true);
    }

    return (
        <div
            className='w-full border-b border-gray-100'>
            <PrintImportModal data={data} isOpen={openPrintBill} onClose={(value) => setOpenPrintBill(value)} />
            <div className="w-full flex flex-none justify-between items-center h-[48px] px-3 py-3 border-b-[1px] border-gray-100">
                <span className='text-llg text-black font-medium'>{t('header')}</span>
                <div className="flex flex-row items-center space-x-[20px]">
                    <button className="flex flex-row space-x-2 items-center"
                        onClick={onPrintBill}
                    >
                        <IconBase icon='printer-outline' size={16} color={Colors.blue[600]} />
                        <span className='font-medium text-blue-600'>{t('print_import_sheet')}</span>
                    </button>
                    <ButtonBase
                        onClick={() => onClose()}
                        label={t("close")!}
                        iconLeft='close-outline'
                        size='xs'
                        template='ActionBase'
                    />
                </div>
            </div>
            <div className="w-full relative">
                {data?.step === INVENTORY_IMPORT_STATUS.STATUS_FINISHED &&
                    <CompleteImport />
                }
                <div className='w-full flex flex-row justify-between pl-1 pr-3 pb-3 pt-1 items-center border-b-[1px] border-dashed border-gray-200'>
                    <div className="flex flex-col items-start">
                        <div className="w-[165px] h-[78px] flex flex-col flex-none">
                            {data.code &&
                                <>
                                    <Barcode value={data?.code || ''} width={1} height={44} displayValue={false} marginLeft={0} />
                                    <span className='font-normal text-lxs px-[9px]'>{t('code')}: {data?.code}</span>
                                </>
                            }
                        </div>
                    </div>
                    <div className="flex flex-col items-center">
                        <span className='text-xl text-black font-medium'>{t('header')}</span>
                    </div>
                    <div className="flex flex-row items-center space-x-1">
                        {dataStep.map((item, i) =>
                            <div key={i} className="flex flex-row items-center space-x-1">
                                <div className={classNames('w-4 h-4 flex-none rounded-full flex text-center justify-center border border-gray-400',
                                    { ' bg-blue-600 border-0': (data?.step! >= item.key) })}>
                                    <span className={classNames('text-lsm text-gray-900',
                                        { ' text-white': (data?.step! >= item.key) })}>
                                        {item.key}
                                    </span>
                                </div>
                                <span className={classNames('text-lxs',
                                    { ' text-blue-600': (data?.step! >= item.key) }
                                )}>
                                    {item.label}
                                </span>
                                {(item.key < 3) &&
                                    <div className='w-[18px] border border-gray-500'></div>
                                }
                            </div>
                        )}
                    </div>
                </div>
                <InforImportWarehouse checkValidateCallBack={setValidateCallback} clearErrorCallBack={clearErrorCallback} />
            </div>

            <TabImportWarehouse checkValidateCallBack={setValidateDataListCallback} />
            {itemUpdate?.status !== INVENTORY_IMPORT_STATUS.STATUS_CANCELED &&
                <div className="w-full h-[52px] py-[10px] px-3 flex flex-row items-center justify-end space-x-2">
                    {data.step == INVENTORY_IMPORT_STATUS.STATUS_FINISHED ?
                        <ButtonBase
                            label={t('close') || ''}
                            onClick={() => {
                                onClose()
                            }}
                            size='xs'
                        />
                        :
                        <ButtonBase
                            label={t('button_cancel') || ''}
                            onClick={() => {
                                onOpenNotify(true)
                            }}
                            size='xs'
                        />
                    }
                    {data.step != INVENTORY_IMPORT_STATUS.STATUS_FINISHED &&
                        <ButtonBase
                            label={t('button_save') || ''}
                            size='xs'
                            onClick={() => {
                                onSaveDraft()
                            }
                            }
                            template='ActionBlueOutline'
                            iconLeft='save'
                        />}
                    <ButtonBase
                        label={buttonAction}
                        size='xs'
                        onClick={() => { onNextStep(data.step) }}
                        template='ActionBlue'
                        iconLeft='save'
                    />
                </div>
            }
            <ModalNotiFyWarning
                icon="warning"
                onCloseModal={onOpenNotify}
                isOpenModal={isOpenNotify}
                onCancel={() => { onOpenNotify(false) }}
                onConfirm={() => onCancel()}
                message={t("message_notify_cancel_import_bill")}
            />

            <Modal
                closable={false}
                open={closeModal}
                footer={null}
                onCancel={() => {
                    onCloseModal(false);
                }}
                className='ant-confirm'
            >
                <ModalConfirmImport
                    onCloseModal={(value) => onCloseModal(value)}
                />
            </Modal>
        </div>
    );
});

