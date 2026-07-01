import { ADVANCE_REFUND_MONEY_RETURN_STATUS, ADVANCE_REFUND_MONEY_STATUS } from "core-model";
import { AdvanceRefundMoneyContextType } from "core-modules";
import { observer } from "mobx-react";
import { useContext } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { IconBase } from "web-components";

interface IProps {
    context: any;
    status: ADVANCE_REFUND_MONEY_STATUS;
}

const LIST_STATUS = [
    {
        key: ADVANCE_REFUND_MONEY_RETURN_STATUS.NEW,
        label: 'not_yet_done',
        textColor: 'text-yellow-400',
        bgColor: 'bg-yellow-100',
        isDueAndRefund: true
    },
    {
        key: ADVANCE_REFUND_MONEY_RETURN_STATUS.OVERDUE,
        label: 'over_due',
        textColor: 'text-red-300',
        bgColor: 'bg-red-50',
        isDueAndRefund: true
    },
    {
        key: ADVANCE_REFUND_MONEY_RETURN_STATUS.DONE,
        label: 'done',
        textColor: 'text-green-600',
        bgColor: 'bg-green-50',
        isDueAndRefund: false
    }
]

export const AdvanceRefundMoneyFilterContainer = observer(({ context, status }: IProps) => {
    const [t] = useTranslation('accountant', { keyPrefix: 'advance_refund_money' });
    const { filter, onRefresh } = useContext(context) as AdvanceRefundMoneyContextType;

    console.log('filter', filter.return_advances_status);
    return (
        <div className="flex gap-2 px-3 pt-1 pb-2">
            <div className="flex flex-row space-x-1 items-center text-gray-500 mr-2">
                <IconBase icon="diamond-outline" size={"12px"} color={Colors.gray[500]} />
                <span>{t("status")}:</span>
            </div>
            {
                LIST_STATUS?.map(item => {
                    return (
                        <button
                            key={item?.key}
                            className={`flex items-center justify-center py-1 px-2.5 rounded-full
                                 ${filter?.return_advances_status?.includes(item.key) ? item.bgColor : 'bg-gray-100'} 
                                 ${status === ADVANCE_REFUND_MONEY_STATUS.STATUS_OVERDUE && !item.isDueAndRefund ? 'hidden' : 'block'}`}
                            onClick={() => {
                                if (filter?.return_advances_status?.includes(item.key)) {
                                    console.log('filter', item.key);
                                    filter.return_advances_status = filter.return_advances_status.filter(x => x != item.key)
                                    console.log('filter', filter.return_advances_status);
                                } else {
                                    console.log('filter1', item.key);
                                    filter.return_advances_status = [...(filter.return_advances_status || []), item.key]
                                }
                                onRefresh()
                            }}
                        >
                            {/*    */}
                            <span
                                className={`text-lmd  ${filter?.return_advances_status?.includes(item.key) ? item.textColor : 'text-gray-500'}`}
                            >
                                {t(item.label)}
                            </span>
                        </button>
                    )
                })
            }
        </div>
    )
})