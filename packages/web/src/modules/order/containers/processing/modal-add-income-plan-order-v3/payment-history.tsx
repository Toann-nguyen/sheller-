import { currencyFormat } from "core-common";
import { InCommingPlanModel, ListAccountModel } from "core-model";
import { useOrderPlanDetailContext } from "core-modules";
import { useCoreStores } from "core-store";
import moment from "moment";
import { useTranslation } from "react-i18next";

export const PaymentHistory = (() => {
    const [t] = useTranslation("accountant", { keyPrefix: "list" });
    const { data, loading, addMutipleIncomePlan } = useOrderPlanDetailContext()
    const { cacheStore } = useCoreStores();
    const paymentMethods = cacheStore.listPaymentMethods;

    const returnMoneyAccout = (item: InCommingPlanModel): ListAccountModel | undefined => {
        if (data.OrderReferenceInComePlan?.id) {
            let paymentMethodChoose = paymentMethods.find(el => el.id == item.payment_method_id)
            let moneyAccountChose = paymentMethodChoose?.money_accounts.find(el => el.id == item.money_account_id)
            return moneyAccountChose
        }
        return undefined
    }

    return (
        <div className='w-full h-full flex flex-col '>
            <div className='flex flex-row h-[44px] bg-gray-50 border-b border-gray-100 px-4 items-center'>
                <div className=' flex-1'>{t("pay_date")}</div>
                <div className=' flex-1'>{t("reconciliation")}</div>
                <div className=' flex-1'>{t("payer")}</div>
                <div className=' flex-1'>{t("bill_code")}</div>
                <div className=' flex-1'>{t("money_amount")}</div>
            </div>
            <div className='w-full h-full flex flex-col'>
                {data.OrderReferenceInComePlan?.id && data.OrderReferenceInComePlan.income?.map((item, index) => (
                    <div key={index} className='flex flex-row h-[44px] border-b border-gray-100 px-4 items-center'>
                        <div className='flex-1'>{item.created_at ? moment(item.created_at).format("DD/MM/YYYY") : undefined}</div>
                        <div className='flex-1'>{item.payment_at ? moment(item.payment_at).format("DD/MM/YYYY") : undefined}</div>
                        <div className='flex-1'>{item.payer_name}</div>
                        <div className='flex-1'>#{item.code}</div>
                        <div className='flex-1'>{currencyFormat(Number(item.amount))}</div>
                    </div>
                )
                )}
            </div>
        </div>
    )
})
