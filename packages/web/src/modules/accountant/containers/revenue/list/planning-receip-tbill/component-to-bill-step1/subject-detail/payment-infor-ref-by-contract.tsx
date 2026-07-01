import { currencyFormat } from "core-common";
import { BillType } from "core-model";
import { useCreateReceiptBillsContext } from "core-modules";
import { PayeerInformation } from "core-server";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { ItemOrderShortDetail } from "src/modules/accountant/components/income-planning/item-order-short-detail";
import { ItemReceiptShortDetail } from "src/modules/accountant/components/income-planning/item-receipt-short-detail";
import { ItemReceiptShortDetailV2 } from "src/modules/accountant/components/income-planning/item-receipt-short-detailV2";
import { IconBase } from "web-components";

interface IProps {
    isCloseable?: boolean;
    onClose?: () => void;
}

export const PaymentInforRefByContract = observer(({ isCloseable, onClose }: IProps) => {
    const [t, i18n, ready] = useTranslation("accountant", { keyPrefix: "receipt_bill" });
    const { data } = useCreateReceiptBillsContext()

    return (
        <div className="flex flex-col p-3 bg-gray-50 space-y-2">
            <div className="flex flex-col space-y-1.5 border-b border-gray-100 pb-2">
                <div className="flex flex-row justify-between">
                    <span className="text-md font-medium">{t("contract")}: #{data.contractSelect?.contract_number}</span>
                    <button
                        onClick={() => {
                            data.referenceSubjectTypeToBIll = undefined
                            data.contractSelect = undefined
                            data.payerInformation = new PayeerInformation()
                        }}
                    >
                        <IconBase icon="close-outline" size={16} />
                    </button>
                </div>
                <div className="flex flex-col space-y-1">
                    <span className="text-lmd">{data.contractSelect?.contract_number}</span>
                    <span className="text-lmd">{data.contractSelect?.contract_customer_serialized_data?.object_name}</span>
                    <span className="text-lmd">{t("contract_value")} {currencyFormat(Math.round(Number(data.contractSelect?.contract_value)))}</span>
                </div>
            </div>
            <div className="flex flex-col space-y-1 mb-2 border-b border-gray-100 pb-2">
                <span className="text-lmd">{t("collected")} {currencyFormat(Math.round(Number(data.contractSelect?.totalAmountCollectted)))}</span>
                <span className="text-lmd">{t("outstanding")} {currencyFormat(Math.round(Number(data.contractSelect?.totalUnColectionInBill)))}</span>
            </div>
            <div className="flex flex-col space-y-1.5 mb-2 border-b border-gray-100 pb-2">
                <span className="text-md font-medium">{t("order_list")}</span>
                <div className="flex flex-col space-y-1">
                    {data.contractSelect?.order?.map((item, index) => (
                        <div className="flex flex-row text-lmd" key={index}>
                            <ItemOrderShortDetail item={item} />
                        </div>
                    ))}
                </div>
            </div>
            <div className="flex flex-col space-y-1.5 mb-2 border-b border-gray-100 pb-2">
                <span className="text-md font-medium">{t("receipt_bill")}</span>
                <div className="flex flex-col space-y-1">
                    {data.contractSelect?.income_sheet.map((item, index) => (
                        <div className="flex flex-row text-lmd" key={index}>
                            <ItemReceiptShortDetailV2 item={item} />
                        </div>
                    ))}
                </div>
            </div>
            <div className="flex flex-col space-y-1.5 mb-2 border-b border-gray-100 pb-2">
                <span className="text-md font-medium">{t("income_plan")}</span>
                <div className="flex flex-col space-y-1">
                    {data.contractSelect?.income_plan?.map((item, index) => (
                        <div className="flex flex-row text-lmd" key={index}>
                            <ItemReceiptShortDetail
                                showCheckBox={(item.status == BillType.OVERDUE || item.status == BillType.NOT_YET_DONE) ? true : false}
                                item={item} />
                        </div>
                    ))}
                </div>
            </div>
        </div >
    )
})
