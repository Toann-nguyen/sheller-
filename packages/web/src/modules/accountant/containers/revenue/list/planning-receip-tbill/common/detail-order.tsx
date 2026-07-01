import { Tooltip } from "antd";
import classNames from "classnames";
import { currencyFormat } from "core-common";
import { ExpenditureType } from "core-model";
import { usePlanningExpenseBillDetailContext } from "core-modules";
import { observer } from "mobx-react";
import moment from "moment";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { IconBase } from "web-components";

interface IProps {
}

export const DetailOrder = observer(({ }: IProps) => {
    const { data } = usePlanningExpenseBillDetailContext();
    const [t] = useTranslation('accountant', { keyPrefix: "expenditure_bill" })

    const renderOverdue = () => {
        if (data.billDetail?.status === ExpenditureType.DONE) {
            let numDays = moment(data.billDetail.expected_date).diff(moment(data.billDetail.finish_day), 'days')
            if (numDays < 0) {
                return <span className={classNames({ "text-red-300": numDays < 0 })}>{String(numDays).replace('-', "")} {t("day").toLocaleLowerCase()}</span>
            }
            if (numDays >= 0) {
                return <span></span>
            }
        } else {
            let numDays = moment(data.billDetail?.expected_date).diff(moment(), 'days')
            if (numDays < 0) {
                return <span className={classNames({ "text-red-300": numDays < 0 })}>{String(numDays).replace('-', "")} {t("day").toLocaleLowerCase()}</span>
            }
            if (numDays >= 0) {
                return <span></span>
            }
        }
        return null;
    }

    return (
        <div className="flex flex-col px-3">
            <div className="flex flex-col p-3 bg-gray-50 gap-2">
                <div className="flex flex-col">
                    <div className="flex flex-row justify-between items-center">
                        <span className="text-lmd font-medium">{data.billDetail?.contract?.contract_number}</span>
                        <div className="flex items-center jus flex-row gap-2">
                            <span className="font-medium text-lxl text-red-300">{currencyFormat(Math.round(Number(data.billDetail?.amount)))}</span>
                            <Tooltip
                                arrow={false}
                                overlayInnerStyle={{ backgroundColor: 'white', color: 'black' }}
                                title={t("money_in_plan")}>
                                <span>
                                    <IconBase icon="infor-outline" size={14} color={Colors.blue[600]} />
                                </span>
                            </Tooltip>
                        </div>
                    </div>
                    <div className="flex items-center justify-end flex-row gap-2">
                        <span className="font-medium text-llg text-gray-500">{data.billDetail?.contract?.contract_value ? currencyFormat(Math.round(Number(data.billDetail?.contract?.contract_value))) : ""}</span>
                        <Tooltip
                            arrow={false}
                            overlayInnerStyle={{ backgroundColor: 'white', color: 'black' }}
                            title={t("order_value")}>
                            <span>
                                <IconBase icon="infor-outline" size={14} color={Colors.blue[600]} />
                            </span>
                        </Tooltip>
                    </div>
                </div>
                <div className="flex flex-roww items-center text-lmd gap-2">
                    <span className="">{t("receiver")}:</span>
                    <span className="font-medium">{data.billDetail?.contract?.contract_customer_serialized_data?.object_name}</span>
                </div>
                <div className="flex flex-roww items-start text-lmd gap-2">
                    <span className="flex-none">{t("address")}:</span>
                    <span className="">{data.billDetail?.contract?.contract_customer_serialized_data?.address}</span>
                </div>
                <div className="flex flex-row justify-between">
                    <div className="flex flex-roww items-center text-lmd gap-2">
                        <span className="">{t("expense_deadline")}:</span>
                        <span className="">{moment(data.billDetail?.expected_date).format("DD/MM/YYYY")}</span>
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
