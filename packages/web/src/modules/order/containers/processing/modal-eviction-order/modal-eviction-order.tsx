import { ListWareHousesModalContext } from "core-modules";
import { IOrderRevoke, IOrderV3, REJECT_REASON_TYPE, STATE_PROCESSING_ORDER_ASSIGN } from "core-server";
import { observer } from "mobx-react";
import { useContext, useState } from "react";
import { useTranslation } from "react-i18next";
import { ItemPackageProcessingOrder } from "src/modules/order/containers/processing/modal-assign-order/modal-one/item-package-processing-order";
import { Colors } from "web-assets";
import { hideLoading, showLoading } from "web-common";
import { ButtonBase, IconBase, RadioGroup, Toast } from "web-components";

interface IProps {
    orderItem: IOrderV3;
    onRefresh?: () => void;
    onCloseModal: (value: boolean) => void;
}

export const ModalEvictionOrder = observer(({ orderItem, onRefresh, onCloseModal }: IProps) => {
    const [t] = useTranslation("process_order", { keyPrefix: "modal_eviction_order" });
    const context = useContext(ListWareHousesModalContext);
    const [reason, setReason] = useState<string>();
    const [reasonType, setReasonType] = useState<REJECT_REASON_TYPE>();
    const [reasonTypeError, setReasonTypeError] = useState<string>()

    const handleEvictionOrder = async () => {
        if (!reasonType) {
            setReasonTypeError(t('reason_type_error')!)
            return
        }
        let params: IOrderRevoke = {
            order_ids: [orderItem?.id!],
            reason: reason,
            reason_type: reasonType
        }
        showLoading()
        let res = await context?.onRevokeOrder(params);
        if (res?.status) {
            Toast(res?.message || "", 'success');
            onCloseModal(false);
            clearState();
            onRefresh && onRefresh();
        } else {
            Toast(res?.message || "", 'error');
        }
        hideLoading()
    }

    const handleCloseModal = () => {
        onCloseModal(false);
        clearState();
    }

    const clearState = () => {
        setReason(undefined);
        setReasonType(undefined);
        setReasonTypeError(undefined);
    }

    const renderOrderStatus = (state: number) => {
        switch (state) {
            case STATE_PROCESSING_ORDER_ASSIGN.STATE_NEW:
                return { label: t("new"), color: "" }
            case STATE_PROCESSING_ORDER_ASSIGN.STATE_WAITING_RESPONSE:
                return { label: t("delivered"), color: "text-green-500" }
            case STATE_PROCESSING_ORDER_ASSIGN.STATE_REJECTED:
                return { label: t("deny"), color: "text-purple-300" }
            case STATE_PROCESSING_ORDER_ASSIGN.STATE_REVOKED:
                return { label: t("eviction"), color: "text-orange-400" }
            case STATE_PROCESSING_ORDER_ASSIGN.STATE_CANCELLED:
                return { label: t("cancel"), color: "text-red-400" }
            default:
                return { label: t("new"), color: "" }
        }
    }

    return (
        <div className='flex flex-col justify-between w-full' onClick={(e) => e.stopPropagation()}>
            <div className='flex-none h-[52px] w-full'>
                <div className='flex flex-row justify-between items-center h-full w-full border-b-[1px] px-4 border-gray-100'>
                    <span className='text-llg text-black font-medium'>{t('title')}</span>
                    <button onClick={handleCloseModal}
                    >
                        <IconBase icon='close-outline' size={20} color={Colors.black} />
                    </button>
                </div>
            </div>
            <div className="w-full flex flex-col gap-3 h-[496px]">
                <ItemPackageProcessingOrder item={orderItem!} />
                <div className="flex flex-col space-y-[6px] px-4">
                    <span className="font-medium text-lmd text-gray-900">{t('reason_label')}</span>
                    <span className="text-red-400 text-xs">{reasonTypeError}</span>
                    <RadioGroup
                        vertical
                        data={[
                            {
                                label: t('radio_label1'),
                                value: 1
                            },
                            {
                                label: t('radio_label2'),
                                value: 2
                            },
                            {
                                label: t('radio_label3'),
                                value: 3
                            },
                            {
                                label: t('radio_label4'),
                                value: 4
                            }
                        ]}
                        value={reasonType}
                        className='text-md text-black'
                        onChange={(value) => setReasonType(value)}
                    />
                </div>
                <div className="flex flex-col space-y-2 px-4">
                    <span className="font-medium text-lmd text-gray-900">{t('desc_label')}</span>
                    <textarea
                        placeholder={t('desc_placeholder') || ''}
                        className="w-full h-[120px] px-3 py-[10px] border border-gray-200 placeholder:text-gray-500 focus:outline-none"
                        style={{ resize: 'none' }}
                        value={reason}
                        onChange={(e) => setReason(e.target.value)}
                    />
                </div>
            </div>
            <div className='flex-none h-[52px] w-full flex items-center justify-end space-x-2 px-4 border-t-[1px] border-gray-100'>
                <ButtonBase label={t('cancel') || ''} size='xs'
                    onClick={handleCloseModal}
                />
                <ButtonBase
                    template='ActionBlue'
                    size='xs'
                    label={t('eviction') || ''}
                    iconLeft="storehouse-outline"
                    onClick={handleEvictionOrder}
                />
            </div>
        </div>
    )
})
