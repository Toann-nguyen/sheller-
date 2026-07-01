import { currencyFormat } from "core-common";
import { useCreateExpenditureBillsContext } from "core-modules";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { ItemOrderShortDetail } from "src/modules/accountant/components/income-planning/item-order-short-detail";
import { ItemReceiptShortDetail } from "src/modules/accountant/components/income-planning/item-receipt-short-detail";
import { ItemReceiptShortDetailV2 } from "src/modules/accountant/components/income-planning/item-receipt-short-detailV2";
import { ItemExpensePlanShortDetail } from "src/modules/accountant/components/spending-plan/item-expense-plan-short-detail";
import { ItemExpenseShortDetail } from "src/modules/accountant/components/spending-plan/item-expense-short-detail";
import { IconBase } from "web-components";

interface IProps {
    isCloseable?: boolean;
    onClose?: () => void;
}

export const PaymentInforRefByContract = observer(({ isCloseable, onClose }: IProps) => {
    const [t, i18n, ready] = useTranslation("accountant", { keyPrefix: "expenditure_bill" });
    const { data } = useCreateExpenditureBillsContext()

    return (
        <div className="flex flex-col p-3 bg-gray-50 space-y-2">
            <div className="flex flex-col space-y-1.5 border-b border-gray-100 pb-2">
                <div className="flex flex-row justify-between">
                    <span className="text-md font-medium">{t("contract")}: #{data.contractSelect?.contract_number}</span>
                    <button
                        onClick={() => {
                            data.referenceSubjectTypeToBIll = undefined
                            data.contractSelect = undefined
                        }
                        }
                    >
                        {data.step == 1 && <IconBase icon="close-outline" size={16} />}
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
                <span className="text-lmd">{t("outstanding")} {currencyFormat(Math.round(Number(data.contractSelect?.totalUnColectionMenyPlan)))}</span>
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
                            <ItemReceiptShortDetail item={item} />
                        </div>
                    ))}
                </div>
            </div>
            <div className="flex flex-col space-y-1 mb-2 border-b border-gray-100 pb-2">
                <span className="text-lmd">{t("spended")} {currencyFormat(Math.round(Number(data.contractSelect?.totalAmountSpended)))}</span>
                <span className="text-lmd">{t("unspend")} {currencyFormat(Math.round(Number(data.contractSelect?.totalMoneyInExpensesPlan)))}</span>
            </div>
            <div className="flex flex-col space-y-1.5 mb-2 border-b border-gray-100 pb-2">
                <span className="text-md font-medium">{t("expense_voucher")}</span>
                <div className="flex flex-col space-y-1">
                    {data.contractSelect?.expense.map((item, index) => (
                        <div className="flex flex-row text-lmd" key={index}>
                            <ItemExpenseShortDetail item={item} />
                        </div>
                    ))}
                </div>
            </div>
            <div className="flex flex-col space-y-1.5 mb-2 border-b border-gray-100 pb-2">
                <span className="text-md font-medium">{t("expense_plan")}</span>
                <div className="flex flex-col space-y-1">
                    {data.contractSelect?.expense_plan?.map((item, index) => (
                        <div className="flex flex-row text-lmd" key={index}>
                            <ItemExpensePlanShortDetail item={item} />
                        </div>
                    ))}
                </div>
            </div>
        </div >
    )
})
