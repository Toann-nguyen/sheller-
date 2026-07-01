import { SHIPPING_PROCESSING_TYPE } from "core-model";
import { useShippingOverViewContext } from "core-modules";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { IconBase } from "web-components";

export const StatusDeliveryCard = observer(() => {
    const { t, i18n, ready } = useTranslation("shipping", { keyPrefix: "shipping_overview" });
    const { dataOverView } = useShippingOverViewContext()
    const dataStatus = [
        {
            status: SHIPPING_PROCESSING_TYPE.WAITING_PICK.toString(),
            label: t("wait_pickup"),
            icon: "product-outline"
        },
        {
            status: SHIPPING_PROCESSING_TYPE.HAS_BILL_OF_LADING.toString(),
            label: t("had_bill_of_lading"),
            icon: "bill-outline"
        },
        {
            status: SHIPPING_PROCESSING_TYPE.SHIPPING.toString(),
            label: t("delivering"),
            icon: "delivery-outline"
        },
        {
            status: SHIPPING_PROCESSING_TYPE.SHIPPING_TO_CUSTOMER.toString(),
            label: t("ship_to_customer"),
            icon: "bikedelivery-outline"
        },
        {
            status: SHIPPING_PROCESSING_TYPE.ERROR.toString(),
            label: t("error"),
            icon: "close-outline"
        },
        {
            status: SHIPPING_PROCESSING_TYPE.CUSTOMER_RECEIVED.toString(),
            label: t("shipped"),
            icon: "done-outline"
        },
        {
            status: SHIPPING_PROCESSING_TYPE.OUT_OF_DATE.toString(),
            label: t("over_date"),
            icon: "clock-outline"
        },
        {
            status: SHIPPING_PROCESSING_TYPE.ROLLBACK.toString(),
            label: t("roll_back"),
            icon: "product-outline"
        }
    ]

    const caculateTotalBill = (temp) => {
        const result = dataOverView.dataBillTrackingStatus.reduce((acc, current) => {
            if (temp.status == current.status) {
                acc = acc + current.total_tracking
            }
            return acc
        }, 0);
        return result
    }

    return (
        <div className="w-full px-4 py-3 space-y-3">
            <span className="text-lmd font-medium" >{t("status_ship")}</span>
            <div className="flex justify-between flex-row space-x-3">
                {
                    dataStatus.map((temp, index) => <div key={index} className="w-[140px] h-[98px] flex-1 border rounded-[4px] items-center  justify-center">
                        <div className="py-4 flex flex-col items-center px-2">
                            <IconBase color={Colors.gray[500]} icon={temp.icon} size={"28px"} />
                            <span className="line-clamp-1">{temp.label}</span>
                            <span className="text-blue-600 font-medium">{caculateTotalBill(temp)} {t("package")}</span>
                        </div>
                    </div>)
                }
            </div>
        </div>
    )

})