import { CURRENCY_MONEY } from "core-assets";
import { currencyFormat } from "core-common";
import { IOrderDetailV3 } from "core-server";
import { observer } from "mobx-react";
import moment from "moment";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { IconBase, ListEmpty } from "web-components";

interface IProps {
    order: IOrderDetailV3;
}
export const IncomeSheetTabOrder = observer(({ order }: IProps) => {
    const [t] = useTranslation("process_order", { keyPrefix: "modal_action_process" })
    return (
            <div className="h-full px-3 py-2 flex flex-col gap-1 overflow-y-auto">
                {
                    order?.income && order?.income.length > 0 ?
                        order?.income.map((item, index) => {
                            return (
                                <div key={index} className="w-full flex flex-row items-start gap-1">
                                    <span className="min-w-[168px] w-[20%] flex-none">{item?.code}</span>
                                    <span className="min-w-[168px] w-full line-clamp-2">{item?.descriptions}</span>
                                    <span className="min-w-[100px] w-[10%] flex-none">{moment(item?.payment_duedate)?.format("DD/MM/YYYY")}</span>
                                    <span className="min-w-[120px] w-[15%] flex-none">{currencyFormat(item?.amount)} {CURRENCY_MONEY.VND}</span>
                                    {item?.payment_at ?
                                        <span className="min-w-[168px] w-[20%] flex-none">{t('deposit_refunded_on')}: {moment(item?.payment_at)?.format("DD/MM/YYYY")}</span>
                                        :
                                        <span className="min-w-[168px] w-[20%] flex-none"></span>
                                    }
                                </div>

                            )
                        })
                        :
                        <ListEmpty
                            icon={<IconBase icon="card-outline" size={60} color={Colors.gray[300]} />}
                            title={t('no_payment')}
                        />
                }
            </div>
    )
})
