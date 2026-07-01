import { Spin } from "antd";
import { useCustomerOrderDetailContext } from "core-modules";
import { useTranslation } from "react-i18next";

interface IProps {
}

export const OrderDetailHeader = ({ }: IProps) => {
    const [t] = useTranslation("sale-order-detail")
    const { detail, loading } = useCustomerOrderDetailContext();
    let title_statusBill;
    let status_bill = "text-blue-600";
    if (detail?.status !== 'CANCELED' && detail?.total_bill_amount !== detail?.value_total) {
        title_statusBill = t("bill_not_success");
        status_bill = "text-orange-400";
    } else if (detail?.status !== 'CANCELED' && detail?.total_bill_amount === 0 && detail?.value_total && detail?.value_total > 0) {
        title_statusBill = t("not_bill");
        status_bill = "text-red-400";
    }
    else {
        title_statusBill = t('bill_success')
    }
    return <div className="h-12 flex-none flex items-center px-3 text-lg font-medium border-b w-full">
        <span className="text-black">{t('order_detail')} {detail?.code}</span>
        <span className="mx-1">-</span>
        {detail?.status === 'NEW' ?
            <div>
                <span className="text-blue-600">{detail?.payment_status_title}</span>
                <span>/</span>
                <span className={status_bill}>{title_statusBill}</span>
            </div>
            :
            <span className="text-red-400">{t('cancel')}</span>
        }
        {loading &&
            <div className="w-full h-full absolute opacity-100 left-0 right-0 bottom-0 top-0 z-50
                                    flex justify-center items-center flex-col"
                style={{ backgroundColor: "rgba(255,255,255,0.5)" }}>
                <Spin />
                <span>Loading...</span>
            </div>
        }
    </div>
}