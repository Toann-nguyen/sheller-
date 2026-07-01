import { useCustomerOrderDetailContext } from "core-modules";
import { ORDER_PAY_TYPE } from "core-server";
import moment from "moment";
import { useTranslation } from "react-i18next";

interface IProps {
}

export const InfoOrderDetail = ({ }: IProps) => {
    const [t] = useTranslation("sale-order-detail")
    const { detail, customer } = useCustomerOrderDetailContext();
    let titlePayment = '';
    if (detail?.pay_type === 'PAY_OFF')
        titlePayment = t("pay_off")
    if (detail?.pay_type === ORDER_PAY_TYPE.MULTIPLE)
        titlePayment = t("pay_plan")
    if (detail?.pay_type === 'NO_PAY')
        titlePayment = t("no_pay")

    return <div className="flex flex-col w-full p-3">
        <span className="text-gray-700">{titlePayment}</span>
        <span className="text-gray-700">{t("created_at")}: {moment(detail?.created_at).format('HH:mm DD/MM/YYYY')}</span>
        <div className="w-full flex flex-row">
            <div className="w-1/4 flex flex-col">
                <span className="font-medium">{t('sale_name')}</span>
                <span>{detail?.created_by_name}</span>
            </div>
            <div className="w-1/4 flex flex-col">
                <span className="font-medium">{t('sale_name')}</span>
                <span>{customer?.fullname}</span>
                {customer?.phone_number &&
                    <span className="text-gray-700">{customer?.phone_number}</span>
                }
                {customer?.email &&
                    <span className="text-gray-700">{customer?.email}</span>
                }
            </div>
            {detail?.shipping_address &&
                <div className="w-1/4 flex flex-col">
                    <span className="font-medium">{t('address')}</span>
                    <span className="text-gray-700">{detail.shipping_address.name}</span>
                    <span className="text-gray-700">{detail.shipping_address.phone_number}</span>
                    <span className="text-gray-700">{detail.shipping_address.address}, {detail.shipping_address.ward}, {detail.shipping_address.district}, {detail.shipping_address.province}</span>
                </div>
            }
            
            <div className="w-1/4 flex flex-col">
                <span className="font-medium">{t('shipping_information')}</span>
            </div>
        </div>
    </div>
}