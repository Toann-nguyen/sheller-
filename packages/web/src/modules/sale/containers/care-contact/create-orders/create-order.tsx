import { useCretateOrderProductContext, useManagerStateOrderContext } from "core-modules";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { hideLoading, showLoading } from "web-common";
import { ButtonBase, Toast } from "web-components";
import { OrderMenu } from "./order-step/order-menu";
import { OrderStep1 } from "./order-step/order-step-1";
import { OrderStep2 } from "./order-step/order-step-2";
import { OrderStep3 } from "./order-step/order-step-3";
import { OrderStep4 } from "./order-step/order-step-4";

export const CreateOrder = observer(() => {
    const [t, i18n, ready] = useTranslation("order", { keyPrefix: 'create_order' });
    const { data, step, nextStep, prevStep, onConfirmOrder, paynow } = useCretateOrderProductContext();
    const { setType } = useManagerStateOrderContext();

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
                Toast(t("create_order_sucess") || "", "success");
                setType("create_order_success")
            }
        } catch (e) {
            hideLoading();
        }
    }

    const onLastPay = () => {
        setType('cart');
    }

    const onClose = () => {
        setType('cart');
    }

    const onPrevStep = () => {
        prevStep();
    }

    return <div className="w-full h-full flex flex-col border-t " style={{ minHeight: 0 }}>
        <div className="flex flex-col h-full overflow-y-auto">
            <OrderMenu />
            {step === "order" &&
                <OrderStep1 />
            }
            {step === "shipping" &&
                <OrderStep2 />
            }
            {step === "create_order" &&
                <OrderStep3 />
            }
            {step === "payment" &&
                <OrderStep4 />
            }
        </div>
        <div className="flex flex-row items-center justify-between px-4 py-2 border-t">
            <div>
                {step !== "order" && step !== "payment" &&
                    <ButtonBase iconLeft="arrowleft" size="xs"
                        label={t("back")!}
                        template="ActionBase"
                        onClick={onPrevStep}
                    />
                }
            </div>
            <div className="flex flex-row space-x-2 items-center">
                {(step === "order" || step === "shipping") &&
                    <ButtonBase iconRight="arrowright" size="xs"
                        label={t("next_step")!}
                        template="ActionBlueOutline"
                        onClick={onNextStep}
                    />
                }
                {step === "create_order" &&
                    <ButtonBase iconRight="arrowright" size="xs"
                        label={t("confirm")!}
                        template="ActionBlueOutline"
                        onClick={onConfirm}
                    />
                }
                {step === "payment" &&
                    <ButtonBase
                        size="xs"
                        label={t("payment_last")!}
                        template="ActionBase"
                        onClick={onLastPay}
                    />
                }
                {step === "payment" &&
                    <ButtonBase
                        size="xs"
                        label={t("payment")!}
                        template="ActionBlueOutline"
                        onClick={onPaynow}
                    />
                }
            </div>
        </div>
    </div>
})