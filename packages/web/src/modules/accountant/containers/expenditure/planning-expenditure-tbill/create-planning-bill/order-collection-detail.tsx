import { CURRENCY_MONEY } from 'core-assets';
import { currencyFormat } from 'core-common';
import { useCreatePlanningExpenditureBillsContext } from 'core-modules';
import { observer } from 'mobx-react';
import { useTranslation } from 'react-i18next';

export const OrderColelctionDetail = observer(() => {
    const [t, i18n, ready] = useTranslation("accountant", { keyPrefix: "expenditure_bill" });
    const { data } = useCreatePlanningExpenditureBillsContext()
    return (
        <div className='flex flex-col py-2.5 px-3 w-full h-[180px]'>
            <div className='flex flex-row w-full font-medium text-lmd'>
                <span className='flex-1'>{t("order_value")} ({CURRENCY_MONEY.VND})</span>
                <span className='flex-1'>{t("collected")} ({CURRENCY_MONEY.VND})</span>
                <span className='flex-1'>{t("in_plan")} ({CURRENCY_MONEY.VND})</span>
                <span className='flex-1'>{t("out_plan")} ({CURRENCY_MONEY.VND})</span>
            </div>
            <div className='w-full overflow-y-auto  h-[160px]'>
                {!data.orderSelect?.id &&
                    <div className='flex flex-col h-full items-center justify-center'>
                        <span>{t("emty_plan")}</span>
                    </div>
                }
                {data.orderSelect?.id &&
                    <div className='flex flex-col w-full'>
                        <div className='flex flex-row'>
                            <span className='flex-1'>{currencyFormat(data.orderSelect?.value_total)}</span>
                            <span className='flex-1'>{currencyFormat(data.orderSelect?.totalAmountCollectted)}</span>
                            <span className='flex-1'>{currencyFormat(data.orderSelect.totalMoneyInColectionPlan)}</span>
                            <span className='flex-1'>{currencyFormat(data.orderSelect.totalUnColectionMenyPlan)}</span>
                        </div>
                    </div>
                }
            </div>
        </div>

    )
})
