import { ADVANCE_REFUND_MONEY_STATUS } from "core-model";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";

interface IProps {
    type: ADVANCE_REFUND_MONEY_STATUS
}

export const TitleListAdvanceRefundMoney = observer(({ type }: IProps) => {
    const [t] = useTranslation('accountant', { keyPrefix: 'advance_refund_money' });
    return <>
        {(
            type === ADVANCE_REFUND_MONEY_STATUS.STATUS_OVERDUE ||
            type === ADVANCE_REFUND_MONEY_STATUS.STATUS_REIMEBURSEMENT
        ) &&
            <div className="w-full flex items-center gap-4 p-3 text-lmd text-gray-700 font-medium border-b border-gray-100">
                <span className=" min-w-[161px] w-[13%]">{t('status')}</span>
                <span className=" min-w-[108px] w-[13%]">{t('due_date')}</span>
                <span className=" min-w-[108px] w-[13%]">{t('deadline')}</span>
                <span className=" min-w-[108px] w-[13%]">{t('refund_real')}</span>
                <span className=" min-w-[108px] w-[13%]">{t('reference')}</span>
                <span className=" min-w-[269px] w-full">{t('beneficiary')}</span>
                <span className=" min-w-[162px] w-[13%]">{t('advance_amount')}</span>
                <span className=" w-[200px] flex-none"></span>
            </div>
        }
        {
            (
                !(type === ADVANCE_REFUND_MONEY_STATUS.STATUS_OVERDUE) &&
                !(type === ADVANCE_REFUND_MONEY_STATUS.STATUS_REIMEBURSEMENT)
            ) &&
            <div className="w-full flex items-center gap-4 p-3 text-lmd text-gray-700 font-medium border-b border-gray-100">
                {type === ADVANCE_REFUND_MONEY_STATUS.STATUS_ALL && <span className=" min-w-[108px] w-[10%]">{t('status')}</span>}
                <span className=" min-w-[108px] w-[13%]">{t('advance_date')}</span>
                <span className=" min-w-[108px] w-[13%]">{t('refund_deadline')}</span>
                <span className=" min-w-[108px] w-[13%]">{t('reference')}</span>
                <span className=" min-w-[216px] w-[15%]">{t('beneficiary')}</span>
                <span className="min-w-[323px] w-full">{t('beneficiary_account')}</span>
                <span className=" min-w-[162px] w-[13%]">{t('number_advance')}</span>
                <span className=" w-[200px] flex-none"></span>
            </div>
        }
    </>

})
