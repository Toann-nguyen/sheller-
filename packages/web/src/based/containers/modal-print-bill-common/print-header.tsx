import classNames from "classnames";
import { CURRENCY_MONEY } from "core-assets";
import { currencyFormat } from "core-common";
import { useWarehosuePrintBillContext } from "core-modules";
import { observer } from "mobx-react";
import Barcode from "react-barcode";
import { useTranslation } from "react-i18next";

interface IProps {
    billName?: string
    status?: string
    purpose?: string
    showPrice: boolean
    code: string
    totalPrice?: number | string
}

export const PrintHeader = observer((props: IProps) => {
    const { dataPrint } = useWarehosuePrintBillContext()
    const [t, i18n, ready] = useTranslation("warehouse-print-modal");
    const [tCreate] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });

    return (
        <div className={classNames('w-full h-[84px] flex-none flex flex-row items-center justify-between pl-8',
            { "bg-green-500": dataPrint.is_profresinal },
        )}>
            <div className="w-full flex flex-row items-center justify-between pr-5">
                <div className={classNames("flex flex-col items-start pt-1 text-black", { "text-white": dataPrint.is_profresinal })}>
                    <span className="font-medium text-xl uppercase">{props.billName}</span>
                    <span className="font-normal text-lmd ">{props.purpose}</span>
                    {props.status && <span className="font-normal text-xs ">{tCreate("status")}: {props.status}</span>}
                </div>
                <div className="flex flex-col items-start">
                    <Barcode value={props.code || ''} lineColor={dataPrint.is_profresinal ? "#FFF" : "#000"} background={"transparent"} width={1} height={28} displayValue={false} margin={0} />
                    <span className={classNames("text-[10px] leading-[12px]",
                        { "text-white": dataPrint.is_profresinal },
                        { "text-black": !dataPrint.is_profresinal }
                    )}>{t("code")}: {props.code}</span>
                </div>
            </div>
            {props.showPrice && <div className={classNames('min-w-[148px] h-full flex flex-col items-center justify-center text-black',
                { "bg-green-600 text-white": dataPrint.is_profresinal },
            )}>
                <span className="text-lsm ">{t('total')} ({CURRENCY_MONEY.VND})</span>
                <span className="font-medium text-llg ">{currencyFormat(props.totalPrice)}</span>
            </div>}
        </div>
    )
})