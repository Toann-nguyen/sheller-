import { Modal } from "antd";
import { useSaleOrderDetailContext } from "core-modules";
import { observer } from "mobx-react";
import { useRef } from "react";
import { useTranslation } from "react-i18next";
import { ButtonBase, Toast } from "web-components";
import { PaymentBillsModal } from "../modal-payment-bills/payment-bills-modal";
const { confirm } = Modal;
export const FooterInOrder = observer(() => {
    const [t] = useTranslation("sale-order-detail")
    const { detail, bills, cancelOrder } = useSaleOrderDetailContext();
    const paymetnBillRef = useRef<any>();
    let isShowPayment = false;
    if (bills && bills?.filter(x => x.status !== 2).length > 0) {
        isShowPayment = true;
    }
    const onPayment = async () => {
        let lstBill = bills?.filter(x => x.isSelect === true);
        console.log('lstBill', lstBill)
        if (!lstBill || lstBill.length === 0) {
            Toast(t("error_select_bill_payment"), "error");
            return;
        }
        paymetnBillRef.current.open(lstBill)
    }

    const onCancelOrder = async () => {
        confirm({
            title: t("confirm_cancel_title"),
            content: t('confirm_cancel_order'),
            onOk() {
                onConfirmCancel();
            },
            onCancel() {
                console.log('Cancel');
            },
        });
    }

    const onConfirmCancel = async () => {
        const res = await cancelOrder();
        if (res.status) {
            Toast(t(res.message!), "success");
        } else {
            Toast(res.message || "", "error");
        }
    }

    if (!isShowPayment || detail?.status === "CANCELED") return null;
    return <div className="border-t h-12 flex flex-row items-center justify-end px-3 space-x-4">
        {detail?.status !== "CANCELED" && detail?.payment_status === 1 &&
            <ButtonBase label={t('cancel_order')!} template="ActionBaseBorder" size="xs"
                onClick={onCancelOrder}
            />
        }
        {detail?.pay_type !== 'NO_PAY' &&
            detail?.status === 'NEW' &&
            <ButtonBase template="ActionBlue" label={t('payment')!} size="xs"
                onClick={onPayment}
            />
        }
        <PaymentBillsModal ref={paymetnBillRef} />
    </div>
})