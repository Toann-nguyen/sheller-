import classNames from "classnames";
import { CURRENCY_MONEY } from "core-assets";
import { currencyFormat } from "core-common";
import { useAdvanceMoneyPrintBillContext } from "core-modules";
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

export const PrintHeader2 = observer((props: IProps) => {
    const { dataPrint } = useAdvanceMoneyPrintBillContext()
    const [t, i18n, ready] = useTranslation("warehouse-print-modal");
    const [tCreate] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });

    return (
        <div className={classNames('w-full h-[60px] flex-none flex flex-row items-center justify-between pl-4 h-p78',
            { "bg-green-500": dataPrint.is_profresinal },
        )}>
            <div className="flex flex-row items-center justify-between pr-5 px-p4">
                <div className="flex flex-col items-start gap-0.5 gap-p1 ">
                    <Barcode value={props.code || ''} lineColor={dataPrint.is_profresinal ? "#FFF" : "#000"} background={"transparent"} width={1} height={24} displayValue={false} margin={0} />
                    <span className={classNames("text-[8px] leading-[12px] text-p11",
                        { "text-white": dataPrint.is_profresinal },
                        { "text-black": !dataPrint.is_profresinal }
                    )}>{t("code")}: {props.code}</span>
                </div>
            </div>
            {props.showPrice && <div className={classNames('min-w-[148px] gap-1 h-full flex flex-col items-center justify-center text-black',
                { "bg-green-600 text-white": dataPrint.is_profresinal },
            )}>
                <span className="text-[10px] leading-[12px] text-p11">{t('total')} ({CURRENCY_MONEY.VND})</span>
                <span className="font-medium text-llg text-p30">{currencyFormat(props.totalPrice)}</span>
            </div>}
        </div>
    )
})