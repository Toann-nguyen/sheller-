import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { IconBase } from "web-components";

export const DashboardVendorDetail = observer(() => {
    const [t, i18n, ready] = useTranslation('vendor', { keyPrefix: 'detail' });

    return <div className='flex flex-row w-full px-3 pt-3 gap-x-3'>
        <div className='flex flex-row gap-x-3 flex-none'>
            <div className='w-[100px] h-[100px] rounded flex flex-col bg-green-50 p-3 space-y-1'>
                <IconBase icon='contract-outline' size={28} color={Colors.green[500]} />
                <span className='text-lmd text-gray-500'>{t("contract")}</span>
                <span className='text-llg font-medium text-gray-900'>5</span>
            </div>
            <div className='w-[100px] h-[100px] rounded flex flex-col bg-blue-50 p-3 space-y-1'>
                <IconBase icon='bill-outline' size={28} color={Colors.blue[600]} />
                <span className='text-lmd text-gray-500'>{t("order")}</span>
                <span className='text-llg font-medium text-gray-900'>20</span>
            </div>
            <div className='w-[100px] h-[100px] rounded flex flex-col bg-yellow-50 p-3 space-y-1'>
                <IconBase icon='cashflow-outline' size={28} color={Colors.yellow[300]} />
                <span className='text-lmd text-gray-500'>{t("transaction")}</span>
                <span className='text-llg font-medium text-gray-900'>1.5B</span>
            </div>
            <div className='w-[100px] h-[100px] rounded flex flex-col bg-orange-50 p-3 space-y-1'>
                <IconBase icon='debt-outline' size={28} color={Colors.orange[400]} />
                <span className='text-lmd text-gray-500'>{t("still_debt")}</span>
                <span className='text-llg font-medium text-gray-900'>100M </span>
            </div>
        </div>
        <div className='space-y-2.5 w-full'>
            <div className='flex flex-row justify-between items-center'>
                <span className='font-medium text-lmd'>{t("debt")}</span>
                <span className='text-blue-400 text-lmd'>{t("more_payment")}</span>
            </div>
            <div className='border flex flex-col'>
                <div className='border-b flex flex-row h-9'>
                    <div className='w-1/6 flex justify-center items-center'>
                        <span className='text-xs'>{t("not_payment_date")}</span>
                    </div>
                    <div className='w-1/6 flex justify-center items-center'>
                        <span className='text-xs'>31-60 {t("day")}</span>
                    </div>
                    <div className='w-1/6 flex justify-center items-center'>
                        <span className='text-xs'>61-90 {t("day")}</span>
                    </div>
                    <div className='w-1/6 flex justify-center items-center'>
                        <span className='text-xs'>91-120 {t("day")}</span>
                    </div>
                    <div className='w-1/6 flex justify-center items-center'>
                        <span className='text-xs'>121-150 {t("day")}</span>
                    </div>
                    <div className='w-1/6 flex justify-center items-center'>
                        <span className='text-xs'>{`>151 ${t("day")}`}</span>
                    </div>
                </div>
                <div className='flex flex-row h-9'>
                    <div className='w-1/6 flex justify-center items-center'>
                        <span className='text-xs'>100.000.000</span>
                    </div>
                    <div className='w-1/6 flex justify-center items-center'>
                        <span className='text-xs'>0</span>
                    </div>
                    <div className='w-1/6 flex justify-center items-center'>
                        <span className='text-xs'>0</span>
                    </div>
                    <div className='w-1/6 flex justify-center items-center'>
                        <span className='text-xs'>0</span>
                    </div>
                    <div className='w-1/6 flex justify-center items-center'>
                        <span className='text-xs'>0</span>
                    </div>
                    <div className='w-1/6 flex justify-center items-center'>
                        <span className='text-xs'>0</span>
                    </div>
                </div>
            </div>
        </div>
    </div>
})