import { useCreateInventorysContext, useManagementInventoryWarehousesContext } from "core-modules";
import { INVENTORY_STATUS } from "core-server";
import { observer } from 'mobx-react';
import { useCallback, useState } from 'react';
import { useTranslation } from "react-i18next";
import { hideLoading, showLoading } from "web-common";
import { ButtonBase, Toast } from "web-components";
import { ModalNotiFyWarning } from "web-container";
import { AddFileContainer } from "./create-bill/add-file-container";
import { BillHeader } from './create-bill/bill-header';
import { InfoInventory } from './create-bill/info-inventory-bill';
import { TabInventoryWarehouse } from './create-bill/tab-inventory-warehouse';

interface IProps {
    context: any;
}

let validateCallback = async () => {
    return true;
}

let validateProduct = async () => {
    return true
}

export const CreateInventoryBill = observer((props: IProps) => {
    const { onRefresh } = useManagementInventoryWarehousesContext()
    const [clearErrorCallback, setClearErrorCallback] = useState<boolean>(false)
    const [t, i18n, ready] = useTranslation('inventory', { keyPrefix: 'create_inventory' });
    const { data, onClear, onSaveData, onSubmitStep, } = useCreateInventorysContext()
    const [isOpenNotify, onOpenNotify] = useState(false)

    let buttonAction = ""
    if (data.step == INVENTORY_STATUS.STATUS_NEW) buttonAction = t('continue')
    if (data.step == INVENTORY_STATUS.STATUS_IN_PROGRESS) buttonAction = t('continue')
    if (data.step == INVENTORY_STATUS.STATUS_FINISHED) buttonAction = t('close')


    const retrunButtonICon = () => {
        if (data.step == INVENTORY_STATUS.STATUS_NEW) return 'save'
        if (data.step == INVENTORY_STATUS.STATUS_IN_PROGRESS) return 'save'
        if (data.step == INVENTORY_STATUS.STATUS_FINISHED) return 'close-outline'
        return "save"
    }

    const setValidateCallback = useCallback((value) => {
        validateCallback = value;
    }, []);

    const setValidateProductCallback = useCallback((value) => {
        validateProduct = value
    }, [])

    const checkInfor = async () => {
        if (await validateCallback()) {
            setClearErrorCallback(true)
            return true;
        }
        setClearErrorCallback(false)
        return false;
    }

    const checkProductInput = async () => {
        if (await validateProduct()) {
            return true;
        }
        return false;
    }

    const onClose = () => {
        onRefresh()
        onClear()
    }

    const onCheckProduct = async () => {
        let check1 = await checkInfor();
        let check2 = await checkProductInput()
        if (check1 && check2) {
            return true;
        } else {
            return false
        }
    }

    const onSaveDraft = async () => {
        let check1 = await checkInfor();
        if (check1) {
            try {
                let res = await onSaveData();
                showLoading()
                if (res.status) {
                    Toast(res.message || '', 'success');
                    onClose()
                } else {
                    Toast(res.message || '', 'error');
                }
                hideLoading()
            } catch (e) {
                console.log(e, "error")
            }
        }
    }

    const onNextStep = async (step) => {
        if (step == INVENTORY_STATUS.STATUS_NEW) {
            onSubmit()
        }
        if (step == INVENTORY_STATUS.STATUS_IN_PROGRESS) {
            onSubmit()
        }
        if (step == INVENTORY_STATUS.STATUS_FINISHED) {
            onClose()
        }
    }

    const onSubmit = async () => {
        data.isCheckValidate = await Promise.resolve(false)
        data.isCheckValidate = await Promise.resolve(true)
        let pass = await onCheckProduct();
        if (pass) {
            try {
                showLoading()
                let res = await onSubmitStep();
                if (res.status) {
                    Toast(res.message || '', 'success');
                    onRefresh()
                    data.isCheckValidate = false
                } else {
                    Toast(res.message || '', 'error');
                }
                hideLoading()
            } catch (e) {
                console.log(e)
            }
        }
    }

    const onCancel = () => {
        onClear()
        onRefresh()
        setClearErrorCallback(true)
    }

    return (
        <div className='w-full'>
            {/* title */}
            <div className="w-full border-dashed border-b-[1px] h-[48px] flex flex-row justify-between items-center px-4">
                <span className="text-[16px] leading-[20px] font-[500]">{t("inventory")}</span>
                <div className='flex flex-row space-x-4'>
                    <ButtonBase label={t("print_bill_inventory")!}
                        iconLeft='printer-outline' size='xs'
                        template='ActionBlueNoBorder'
                    />
                    <ButtonBase
                        onClick={() => onClose()}
                        label={t("close")!}
                        iconLeft='close-outline' size='xs'
                        template='ActionBase'
                    />

                </div>
            </div>
            {/* bill header */}
            <BillHeader />
            {/* bill content  */}
            <InfoInventory checkValidateCallBack={setValidateCallback} clearErrorCallBack={clearErrorCallback} />
            <AddFileContainer />
            {/* product reveal */}
            <TabInventoryWarehouse onCheckProuductCallBack={setValidateProductCallback} />

            {/* footer */}
            <div className="w-full h-[52px] border-b-[1px] border-t-[1px] py-[10px] px-3 flex flex-row items-center justify-end space-x-2">
                {data.step != INVENTORY_STATUS.STATUS_FINISHED && <ButtonBase
                    label={t('cancel') || ''}
                    onClick={() => {
                        onOpenNotify(true)
                    }}
                    size='xs'
                />}
                {data.step != INVENTORY_STATUS.STATUS_FINISHED && <ButtonBase
                    label={t('save') || ''}
                    size='xs'
                    onClick={() => {
                        onSaveDraft()
                    }}
                    template='ActionBlueOutline'
                    iconLeft='save'
                />}
                <ModalNotiFyWarning
                    icon="warning"
                    onCloseModal={onOpenNotify}
                    isOpenModal={isOpenNotify}
                    onCancel={() => { onOpenNotify(false) }}
                    onConfirm={() => window.alert("Tính năng đang phát triển")}
                    message={t("message_notify_cancel_inventory_bill")}
                />
                <ButtonBase
                    label={buttonAction}
                    size='xs'
                    onClick={() => { onNextStep(data.step) }}
                    template='ActionBlue'
                    iconLeft={retrunButtonICon()}
                />
            </div>
        </div >

    )
})