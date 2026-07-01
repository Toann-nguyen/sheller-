import classNames from "classnames";
import { CURRENCY_MONEY } from "core-assets";
import { currencyFormat } from "core-common";
import { AccountingPrintheaderType, TemplatePrintPageType } from "core-model";
import { useWarehosuePrintBillContext } from 'core-modules';
import { observer } from 'mobx-react';
import Barcode from "react-barcode";
import { useTranslation } from 'react-i18next';

interface IProps {
    template: TemplatePrintPageType
    headerRef?: React.MutableRefObject<any>
    dataBill?: AccountingPrintheaderType
}

export const PrintHeader = observer(({ template, dataBill, headerRef }: IProps) => {
    const { dataPrint } = useWarehosuePrintBillContext()
    const [t, i18n, ready] = useTranslation("warehouse-print-modal");

    return (
        <div
            ref={headerRef}
            className={classNames(`w-full h-[84px] flex-none flex flex-row items-center justify-between pl-8 ${template.header1}`,
                { "bg-green-500": dataPrint.is_profresinal },
                { "bg-white": !dataPrint.is_profresinal },
            )}>
            <div className="w-full flex flex-row items-center justify-between pr-5">
                <div className="flex flex-col space-y-1 items-start">
                    {dataBill?.code && <Barcode value={dataBill?.code || ""} lineColor={dataPrint.is_profresinal ? "#FFF" : "#000"} background={"transparent"} width={1} height={28} displayValue={false} margin={0} />}
                    <div className={classNames("flex flex-col",
                        { "text-white": dataPrint.is_profresinal },
                        { "text-black": !dataPrint.is_profresinal }
                    )}>
                        {dataBill?.code && <span className="">{t("code")}: {dataBill?.code}</span>}
                        <span className="">{t("create_bill")}: {dataBill?.created_at ? dataBill?.created_at?.format("DD/MM/YYYY") : ""}</span>
                    </div>
                </div>
            </div>
            <div className={classNames('min-w-[148px] h-full flex flex-col items-center justify-center text-black',
                { "bg-green-600 text-white": dataPrint.is_profresinal },
            )}>
                <span className=" ">{t('total')} ({CURRENCY_MONEY.VND})</span>
                <span className="font-medium text-llg ">{currencyFormat(Number(dataBill?.amount))}</span>
            </div>
        </div>
    )
})
