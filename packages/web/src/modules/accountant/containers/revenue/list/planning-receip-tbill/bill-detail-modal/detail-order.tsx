import { Tooltip } from "antd";
import classNames from "classnames";
import { currencyFormat } from "core-common";
import { usePlanningReceiptBillDetailContext } from "core-modules";
import { observer } from "mobx-react";
import moment from "moment";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { IconBase } from "web-components";

interface IProps {
}

export const DetailOrder = observer(({ }: IProps) => {
    const { data, onColectMoneyForPlanning } = usePlanningReceiptBillDetailContext();
    const [t] = useTranslation('accountant', { keyPrefix: "list" })

    const renderOverdue = () => {
        let numDays = moment(data.billDetail?.payment_duedate).diff(moment(data.billDetail?.collected_date), 'days')
        if (numDays < 0) {
            return <span className={classNames({ "text-red-300": numDays < 0 })}>{String(numDays).replace('-', "")} {t("day").toLocaleLowerCase()}</span>
        }
        if (numDays >= 0) {
            return <span>{0} {t("day").toLocaleLowerCase()}</span>
        }
        return null;
    }

    return (
        <div className="flex flex-col px-3">
            <div className="flex flex-col p-3 bg-gray-50 gap-2">
                <div className="flex flex-col">
                    <div className="flex flex-row justify-between items-center">
                        <span className="text-lmd font-medium">#{data.billDetail?.order?.code}</span>
                        <div className="flex items-center flex-row gap-2">
                            <span className="font-medium text-lxl text-red-300">{currencyFormat(Math.round(Number(data.billDetail?.amount)))}</span>
                            <Tooltip
                                className="-translate-y-[2px]"
                                arrow={false}
                                overlayInnerStyle={{ backgroundColor: 'white', color: 'black' }}
                                title={t("money_in_plan")}>
                                <span>
                                    <IconBase icon="infor-outline" size={18} color={Colors.blue[600]} />
                                </span>
                            </Tooltip>
                        </div>
                    </div>
                    <div className="flex items-center justify-end flex-row gap-2">
                        <span className="font-medium text-llg text-gray-500">{data.billDetail?.order?.value_total ? currencyFormat(Math.round(Number(data.billDetail?.order?.value_total))) : ""}</span>
                        <Tooltip
                            className="-translate-y-[2px]"
                            arrow={false}
                            overlayInnerStyle={{ backgroundColor: 'white', color: 'black' }}
                            title={t("order_value")}>
                            <span>
                                <IconBase icon="infor-outline" size={16} color={Colors.blue[600]} />
                            </span>
                        </Tooltip>
                    </div>
                </div>
                <div className="flex flex-roww items-center text-lmd gap-2">
                    <span className="">{t("payer")}:</span>
                    <span className="font-medium">{data.billDetail?.order?.buyer_name}</span>
                </div>
                <div className="flex flex-roww items-start text-lmd gap-2">
                    <span className="flex-none">{t("payer_address_money")}:</span>
                    <span className="">{data.billDetail?.order?.buyer_address}</span>
                </div>
                <div className="flex flex-row justify-between">
                    <div className="flex flex-roww items-center text-lmd gap-2">
                        <span className="">{t("payment_due_date")}:</span>
                        <span className="">{moment(data.billDetail?.payment_duedate).format("DD/MM/YYYY")}</span>
                    </div>
                    <div className="flex flex-roww items-center text-lmd gap-2">
                        <span className="">{t("overdue")}:</span>
                        {renderOverdue()}
                    </div>
                </div>
            </div>
        </div>
    )
})
