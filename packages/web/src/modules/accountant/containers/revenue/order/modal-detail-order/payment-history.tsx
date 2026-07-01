import { currencyFormat } from "core-common";
import { InCommingPlanModel } from "core-model";
import { useOrderPlanDetailContext } from "core-modules";
import { AccountingAPI } from "core-server";
import { useCoreStores } from "core-store";
import moment from "moment";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { IconBase, ListEmpty, Loading } from "web-components";

export const PaymentHistory = (() => {
    const [t] = useTranslation('order', { keyPrefix: 'order_detail' })
    const { data, loading, addMutipleIncomePlan } = useOrderPlanDetailContext()
    const { cacheStore } = useCoreStores();
    const paymentMethods = cacheStore.listPaymentMethods;
    const [isFetching, setIsFetching] = useState(false)
    const [dataPaymentHistory, setDataPaymentHistory] = useState<any[]>([])

    // Hàm này gộp cả hai dữ liệu từ API và itemView.income
    const combineAndFormatData = (apiData: any[] = [], incomeData: InCommingPlanModel[] | undefined = []) => {
        let combinedData: any[] = []

        // Format dữ liệu từ API nếu có
        apiData?.forEach((item) => {
            combinedData.push({
                time: item?.payment_at,
                amount: item?.amount,
                description: item?.descriptions,
                account_number: item?.bank_account_number,
                bank_name: item?.bank_info?.bank_name,
                note: ''
            })
        })

        // Format dữ liệu từ itemView.income
        incomeData?.forEach((item) => {
            combinedData.push({
                time: item?.payment_at,
                amount: item?.amount,
                description: item?.descriptions,
                account_number: item?.money_account?.number,
                bank_name: item?.money_account?.bank_name,
                note: ''
            })
        })

        // Set dataPaymentHistory với dữ liệu đã gộp và format
        setDataPaymentHistory(combinedData)
    }

    const getDataExpenditureBillByOrderId = async () => {
        let params = {
            order_id: data?.id //1161
        }
        await setIsFetching(true)
        try {
            const res = await AccountingAPI.listExpenseSheets(params)
            if (res.Status && res?.Data?.data?.length > 0) {
                // Nếu dữ liệu từ API có, gộp nó với data.income
                combineAndFormatData(res?.Data?.data, data?.income)
            } else {
                // Nếu không có dữ liệu từ API, chỉ render dữ liệu từ data.income
                combineAndFormatData([], data?.income)
            }
        } catch (error) {
            console.error("Error: ", error)
            // Nếu có lỗi xảy ra, vẫn render dữ liệu từ data.income
            combineAndFormatData([], data?.income)
        } finally {
            await setIsFetching(false)
        }
    }

    useEffect(() => {
        if (data?.income) {
            getDataExpenditureBillByOrderId()
        }
    }, [data?.id])

    return (
        <>
            {(!isFetching && dataPaymentHistory?.length > 0) && (
                <div className="min-h-[140px] w-full flex flex-col text-lmd text-gray-700 ">
                    <div className="w-full h-9 font-medium flex items-center border-b border-gray-100 bg-gray-50">
                        <div className="flex min-w-[101px] w-[10%] flex-none px-3">{t('time')}</div>
                        <div className="flex min-w-[136px] w-[10%] flex-none px-3">{t('amount2')}</div>
                        <div className="flex min-w-[135px] w-full px-3">{t('content')}</div>
                        <div className="flex min-w-[250px] w-[20%] flex-none px-3">{t('beneficiary_account')}</div>
                        <div className="flex min-w-[136px] flex-none px-3">{t('note')}</div>
                    </div>

                    {dataPaymentHistory.map((item, index) => (
                        <div key={index} className="w-full h-[52px] flex items-center border-b border-gray-100">
                            <div className="flex min-w-[101px] w-[10%] flex-none px-3">{moment(item?.time)?.format("DD/MM/YYYY")}</div>
                            <div className="flex min-w-[136px] w-[10%] flex-none px-3">{currencyFormat(Number(item?.amount))}</div>
                            <div className="flex min-w-[135px] w-full px-3 line-clamp-1">{item?.description}</div>
                            <div className="flex flex-col min-w-[250px] w-[20%] flex-none px-3 gap-0.5">
                                <span className="text-gray-900 font-medium">{item?.account_number}</span>
                                <span className="text-lxs text-gray-500 line-clamp-1">{item?.bank_name}</span>
                            </div>
                            <div className="flex min-w-[136px] flex-none px-3 line-clamp-1">{t('no_information')}</div>
                        </div>
                    ))}

                </div>)}
            <div className="w-full min-h-[140px] flex items-center justify-center">
                {(!isFetching && dataPaymentHistory?.length === 0) && (
                    <ListEmpty
                        icon={<IconBase icon="card-outline" size={40} color={Colors.gray[300]} />}
                        title={t('no_payment_history_yet')}
                    />
                )}
                {isFetching && <Loading />}
            </div>
        </>
    )
})

