import { Modal } from 'antd';
import { POSProductExtend } from 'core-model';
import { useCretateOrderProductInPosContext } from 'core-modules';
import { observer } from 'mobx-react';
import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { hideLoading, showLoading } from 'web-common';
import { ButtonBase, ButtonIcon, Toast } from 'web-components';
import "./modal-placing-order.css";
import { PlacingOrderPlayground } from './placing-order-playground';

interface IProps {
    product: POSProductExtend[]
    onOpneModal?: (value: boolean) => void
    isOpenModal?: boolean
}

export const ModalPlacingOrder = observer((({ product, onOpneModal, isOpenModal }: IProps, ref) => {
    const [openModal, setOpenModal] = useState<boolean>(false)
    const componentRef = useRef<any>();
    const [t] = useTranslation("order", { keyPrefix: 'create_order' });
    const { data, step, nextStep, prevStep, onClear, onConfirmOrder, paynow, setProductsOrder } = useCretateOrderProductInPosContext();

    const onCloseModal = () => {
        onOpneModal && onOpneModal(false)
    }

    useEffect(() => {
        if (isOpenModal) {
            setProductsOrder(product)
        }
    }, [product, isOpenModal])

    const onNextStep = () => {
        let res = nextStep()
        if (!res.status) {
            Toast(t(res.message!), "error")
            return;
        }
    }

    const onConfirm = async () => {
        try {
            showLoading();
            let res = await onConfirmOrder()
            hideLoading();
            if (!res.status) {
                Toast(t(res.message!), "error")
                return;
            } else {
            }
        } catch (e) {
            hideLoading();
        }
    }

    const onPaynow = async () => {
        try {
            showLoading();
            let res = await paynow()
            hideLoading();
            if (!res.status) {
                Toast(t(res.message!), "error")
                return;
            } else {
                Toast(res.message || "", "success");
                onCancel()
            }
        } catch (e) {
            hideLoading();
        }
    }

    const onLastPay = () => {
        onCancel()
    }

    const onPrevStep = () => {
        prevStep();
    }

    const onCancel = () => {
        onClear()
        onCloseModal()
    }

    return (
        <Modal
            className='ant-modal-placing-order'
            style={{ top: "5vh", padding: 0, paddingLeft: "12%", paddingRight: "10%" }}
            bodyStyle={{ height: "90vh", padding: 0 }}
            closable={false}
            width={"100vw"}
            footer={null}
            open={isOpenModal} >
            <div className='h-full w-full flex flex-col'>
                <div className='flex flex-row justify-between items-center p-2 border-b border-gray-100'>
                    <span className='text-llg font-medium'>{t("placing_order")}</span>
                    <ButtonIcon
                        size='xs'
                        icon='close-outline'
                        onClick={() => {
                            onCancel()
                        }}
                    />
                </div>
                <div className='w-full h-full overflow-y-auto  flex flex-row justify-center'>
                    <div className='w-full' >
                        <PlacingOrderPlayground />
                    </div>
                </div>
                <div className="flex flex-row p-3 justify-end space-x-2 border-t border-gray-100">
                    {step != "payment" &&
                        <ButtonBase
                            size="xs"
                            label={t("close")!}
                            template="ActionBase"
                            onClick={() =>
                                onCancel()
                            }
                        />}

                    {step !== "order" && step !== "payment" &&
                        <ButtonBase iconLeft="arrowleft" size="xs"
                            label={t("comback")!}
                            template="ActionBlueOutline"
                            onClick={onPrevStep}
                        />
                    }
                    {(step === "order" || step === "shipping") &&
                        <ButtonBase iconLeft="arrowright" size="xs"
                            label={t("continue")!}
                            template="ActionBlue"
                            onClick={onNextStep}
                        />
                    }
                    {step === "create_order" &&
                        <ButtonBase iconLeft="complete" size="xs"
                            label={t("confirm")!}
                            template="ActionBlue"
                            onClick={onConfirm}
                        />
                    }
                    {step === "payment" &&
                        <ButtonBase
                            size="xs"
                            label={t("pay_later")!}
                            template="ActionBase"
                            onClick={onLastPay}
                        />
                    }
                    {step === "payment" &&
                        <ButtonBase
                            size="xs"
                            iconLeft='pricing-outline'
                            label={t("pay_now")!}
                            template="ActionBlue"
                            onClick={onPaynow}
                        />
                    }
                </div>
            </div>
        </Modal >
    )
}));
