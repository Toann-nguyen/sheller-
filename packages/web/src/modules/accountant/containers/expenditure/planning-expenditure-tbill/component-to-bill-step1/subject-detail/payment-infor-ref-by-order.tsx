import { currencyFormat } from "core-common";
import { useCreateExpenditureBillsContext } from "core-modules";
import { ReceiptBillReferenceByOrder } from "core-server";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { ItemReceiptShortDetail } from "src/modules/accountant/components/income-planning/item-receipt-short-detail";
import { ItemReceiptShortDetailV2 } from "src/modules/accountant/components/income-planning/item-receipt-short-detailV2";
import { ItemExpensePlanShortDetailInOrder } from "src/modules/accountant/components/spending-plan/item-expense-plan-short-detail-in-order";
import { ItemExpenseShortDetail } from "src/modules/accountant/components/spending-plan/item-expense-short-detail";
import { IconBase } from "web-components";

interface IProps {
    item?: ReceiptBillReferenceByOrder;
}

export const PaymentInforRefByOrder = observer(({ }: IProps) => {
    const [t, i18n, ready] = useTranslation("accountant", { keyPrefix: "expenditure_bill" });
    const { data } = useCreateExpenditureBillsContext()

    return (
        <div className="flex flex-col p-3 bg-gray-50 space-y-2">
            <div className="flex flex-col space-y-1.5 border-b border-gray-100 pb-2">
                <div className="flex flex-row justify-between">
                    <span className="text-md font-medium">{t("order")}: #{data.orderSelect?.code}</span>
                    <button
                        onClick={() => {
                            data.referenceSubjectTypeToBIll = undefined
                            data.orderSelect = undefined
                        }
                        }
                    >
                        {data.step == 1 && <IconBase icon="close-outline" size={16} />}
                    </button>
                </div>
                <div className="flex flex-col space-y-1">
                    <span className="text-lmd">{data.orderSelect?.buyer_name}</span>
                    <span className="text-lmd">{data.orderSelect?.buyer_address}</span>
                    <span className="text-lmd">{t("order_value")} {currencyFormat(data.orderSelect?.value_total)}</span>
                </div>
            </div>
            <div className="flex flex-col space-y-1 mb-2 border-b border-gray-100 pb-2">
                <span className="text-lmd">{t("collected")} {currencyFormat(Math.round(Number(data.orderSelect?.totalAmountCollectted)))}</span>
                <span className="text-lmd">{t("outstanding")} {currencyFormat(Math.round(Number(data.orderSelect?.totalUnColectionMenyPlan)))}</span>
            </div>
            <div className="flex flex-col space-y-1.5 mb-2 border-b border-gray-100 pb-2">
                <span className="text-md font-medium">{t("receipt_bill")}</span>
                <div className="flex flex-col space-y-1">
                    {data.orderSelect?.income?.map((item, index) => (
                        <div className="flex flex-row text-lmd" key={index}>
                            <ItemReceiptShortDetailV2 item={item} />
                        </div>
                    ))}
                </div>
            </div>
            <div className="flex flex-col space-y-1.5 mb-2 border-b border-gray-100 pb-2">
                <span className="text-md font-medium">{t("income_plan")}</span>
                <div className="flex flex-col space-y-1">
                    {data.orderSelect?.income_plan?.map((item, index) => (
                        <div className="flex flex-row text-lmd" key={index}>
                            <ItemReceiptShortDetail item={item} />
                        </div>
                    ))}
                </div>
            </div>
            <div className="flex flex-col space-y-1 mb-2 border-b border-gray-100 pb-2">
                <span className="text-lmd">{t("spended")} {currencyFormat(Math.round(Number(data.orderSelect?.totalAmountSpended)))}</span>
                <span className="text-lmd">{t("unspend")} {currencyFormat(Math.round(Number(data.orderSelect?.totalMoneyInExpensesPlan)))}</span>
            </div>
            <div className="flex flex-col space-y-1.5 mb-2 border-b border-gray-100 pb-2">
                <span className="text-md font-medium">{t("expense_voucher")}</span>
                <div className="flex flex-col space-y-1">
                    {data.orderSelect?.expense.map((item, index) => (
                        <div className="flex flex-row text-lmd" key={index}>
                            <ItemExpenseShortDetail item={item} />
                        </div>
                    ))}
                </div>
            </div>
            <div className="flex flex-col space-y-1.5 mb-2 border-b border-gray-100 pb-2">
                <span className="text-md font-medium">{t("expense_plan")}</span>
                <div className="flex flex-col space-y-1">
                    {data.orderSelect?.expense_plans?.map((item, index) => (
                        <div className="flex flex-row text-lmd" key={index}>
                            <ItemExpensePlanShortDetailInOrder item={item} />
                        </div>
                    ))}
                </div>
            </div>
        </div >
    )
})
