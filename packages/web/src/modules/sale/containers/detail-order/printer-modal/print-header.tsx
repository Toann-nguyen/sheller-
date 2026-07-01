import classNames from "classnames";
import { currencyFormat } from "core-common";
import { useWarehosuePrintBillContext } from "core-modules";
import { observer } from "mobx-react";
import moment from "moment";
import Barcode from "react-barcode";
import { useTranslation } from "react-i18next";

interface IProps {
    billName?: string
    status?: string
    purpose?: string
    showPrice: boolean
    code: string
    totalPrice?: number | string
    created_at?: string
}

export const PrintHeader = observer((props: IProps) => {
    const { dataPrint } = useWarehosuePrintBillContext()
    const [t, i18n, ready] = useTranslation("sale-order-detail");

    return (
        <div className={classNames('w-full h-[84px] flex-none flex flex-row items-center justify-between pl-8',
            { "bg-green-500": dataPrint.is_profresinal },
        )}>
            <div className="flex flex-col ">
                <Barcode value={props.code || ''} lineColor={dataPrint.is_profresinal ? "#FFF" : "#000"} background={"transparent"} width={1.3} height={30} displayValue={false} margin={0} />
                <span className={classNames("pt-1 text-[10px] leading-[12px]",
                    { "text-white": dataPrint.is_profresinal },
                    { "text-black": !dataPrint.is_profresinal }
                )}>{t("code")}: #{props.code}</span>
                <span className={classNames("pt-1 text-[10px] leading-[12px]",
                    { "text-white": dataPrint.is_profresinal },
                    { "text-black": !dataPrint.is_profresinal }
                )}>
                    {t("date_at")}: {moment(props.created_at).format("DD/MM/YYYY")}
                </span>
            </div>
            <div className={classNames(" w-[148px] h-full  flex flex-row justify-center items-center",
                { "bg-green-600": dataPrint.is_profresinal },
                { "bg-gray-400": !dataPrint.is_profresinal },
            )}>
                <div className="flex flex-col items-center justify-center text-white">
                    <span className="text-lsm ">{t('total')} (VND)</span>
                    <span className="font-medium text-llg ">{currencyFormat(props.totalPrice)}</span>
                </div>
            </div>
        </div>
    )
})