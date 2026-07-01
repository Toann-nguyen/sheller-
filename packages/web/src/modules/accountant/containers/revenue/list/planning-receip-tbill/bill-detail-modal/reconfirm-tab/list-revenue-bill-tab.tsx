import { currencyFormat } from "core-common";
import { InCommingPlanModel, ListAccountModel } from "core-model";
import { usePlanningReceiptBillDetailContext } from "core-modules";
import { useCoreStores } from "core-store";
import { observer } from "mobx-react";
import moment from "moment";
import { useTranslation } from "react-i18next";
import { ContractDetail } from "./contract-detail";
import { OrderDetail } from "./order-detail";

export const ListRevenueBillTab = observer(() => {
    const [t] = useTranslation('accountant', { keyPrefix: "list" })
    const { data, loading } = usePlanningReceiptBillDetailContext();
    const { cacheStore } = useCoreStores();
    const paymentMethods = cacheStore.listPaymentMethods;

    const returnMoneyAccout = (item: InCommingPlanModel): ListAccountModel | undefined => {
        if (data.billDetail?.order?.id) {
            let paymentMethodChoose = paymentMethods.find(el => el.id == item.payment_method_id)
            let moneyAccountChose = paymentMethodChoose?.money_accounts.find(el => el.id == item.money_account_id)
            return moneyAccountChose
        }
        return undefined
    }


    return (
        <div className="flex flex-col h-full  gap-4">
            {data.billDetail?.order?.id &&
                <OrderDetail />
            }
            {
                data.billDetail?.contract?.id &&
                <ContractDetail />
            }
            <div className="flex flex-col gap-2  h-full">
                <span className="text-lmd font-medium px-4">{t("receipt_history")}</span>
                <div className="flex flex-col h-full overflow-y-auto">
                    {data.billDetail?.order?.id && data.billDetail?.order?.income?.map((item, index) => {
                        return (
                            <div className="flex flex-row border-b" key={index}>
                                <div className="flex-[1.5]  text-xs">
                                    <div className="py-[5px] px-4 bg-red-50 inline-block">
                                        <span className="text-black">{t("update")}: {moment(item.created_at).format("DD/MM/YYYY")}</span>
                                    </div>
                                    <div className="flex flex-col py-1.5 px-4 gap-1 text-lmd">
                                        <span className="">
                                            {t("payer")}: {" "}
                                            <span className="font-medium">{item.payer_name}</span>
                                        </span>
                                        <span className="">
                                            {t("phone_number")}: {" "} {item.payer_phone_number}
                                        </span>
                                        <span className="">
                                            {t("address")}: {" "} {item.payer_address} {item.ward} {item.district} {item.province}
                                        </span>
                                    </div>
                                </div>
                                <div className="flex-1 flex flex-col py-2 px-9 gap-1">
                                    <span className="text-lmd">{t("collected_this_time")}: {currencyFormat(Number(item.amount))} ({paymentMethods?.find(el => el.id == item.payment_method_id)?.name})</span>
                                    <div className="flex flex-row gap-2">
                                        <div className="w-[78px] h-[34px] border border-gray-100">
                                            {
                                                item.money_account?.bank_logo ?
                                                    <img className="w-full h-full object-contain" src={item.money_account?.bank_logo} />
                                                    : <img className="w-full h-full object-contain" src="/images/icons-new/icon-bank.png" />
                                            }
                                        </div>
                                        <div className="flex flex-col gap-1">
                                            <span className="text-lmd font-medium">{returnMoneyAccout(item)?.owner}</span>
                                            <span className="text-xs">{returnMoneyAccout(item)?.number}</span>
                                        </div>
                                    </div>
                                    <span className="text-xs">{t("pay_at")}: {item.payment_at ? moment(item.payment_at).format("DD/MM/YYYY") : undefined} </span>
                                    <span className="text-xs">{t("collector")}: {item?.created_by_name}</span>
                                </div>
                            </div>
                        )
                    })}
                    {data.billDetail?.contract?.id && data.billDetail?.contract?.income_sheet?.map((item, index) => {
                        return (
                            <div className="flex flex-row border-b" key={index}>
                                <div className="flex-[1.5]  text-xs">
                                    <div className="py-[5px] px-4 bg-red-50 inline-block">
                                        <span className="text-black">{t("update")}: {moment(item.created_at).format("DD/MM/YYYY")}</span>
                                    </div>
                                    <div className="flex flex-col py-1.5 px-4 gap-1 text-lmd">
                                        <span className="">
                                            {t("payer")}: {" "}
                                            <span className="font-medium">{item.payer_name}</span>
                                        </span>
                                        <span className="">
                                            {t("phone_number")}: {" "} {item.payer_phone_number}
                                        </span>
                                        <span className="">
                                            {t("address")}: {" "} {item.payer_address} {item.ward} {item.district} {item.province}
                                        </span>
                                    </div>
                                </div>
                                <div className="flex-1 flex flex-col py-2 px-9 gap-1">
                                    <span className="text-lmd">{t("collected_this_time")}: {currencyFormat(Number(item.amount))} ({paymentMethods?.find(el => el.id == item.payment_method_id)?.name})</span>
                                    <div className="flex flex-row gap-2">
                                        <div className="w-[78px] h-[34px] border border-gray-100">
                                            {
                                                item.money_account?.bank_logo ?
                                                    <img className="w-full h-full object-contain" src={item.money_account?.bank_logo} />
                                                    : <img className="w-full h-full object-contain" src="/images/icons-new/icon-bank.png" />
                                            }
                                        </div>
                                        <div className="flex flex-col gap-1">
                                            <span className="text-lmd font-medium">{returnMoneyAccout(item)?.owner}</span>
                                            <span className="text-xs">{returnMoneyAccout(item)?.number}</span>
                                        </div>
                                    </div>
                                    <span className="text-xs">{t("pay_at")}: {item.payment_at ? moment(item.payment_at).format("DD/MM/YYYY") : undefined} </span>
                                    <span className="text-xs">{t("collector")}: {item?.created_by_name}</span>
                                </div>
                            </div>
                        )
                    })}
                    {(data.billDetail?.order?.income && data.billDetail?.order?.income.length == 0) && <div className="flex flex-col h-full overflow-y-auto items-center justify-center">
                        <div className="flex flex-col w-full h-[200px] items-center justify-center">
                            <img src='/images/app/not-found.jpg' className='w-[200px] h-[200px] object-cover' />
                        </div>
                    </div>}
                    {(data.billDetail?.contract?.income_sheet && data.billDetail?.contract?.income_sheet?.length == 0) && <div className="flex flex-col h-full overflow-y-auto items-center justify-center">
                        <div className="flex flex-col w-full h-full items-center justify-center">
                            <img src='/images/app/not-found.jpg' className='w-[200px] h-[200px] object-cover' />
                        </div>
                    </div>}
                </div>
            </div>
        </div >
    )
})