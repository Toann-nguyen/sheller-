import { convertNumberToCurrency, currencyFormat } from "core-common";
import { ExpensePrintTemplateModal } from "core-model";
import { useWarehosuePrintBillContext } from "core-modules";
import { observer } from "mobx-react";
import moment from "moment";
import { useTranslation } from "react-i18next";
import { PrintFooter } from "./print/print-footer";
import { PrintHeader } from "./print/print-header";

import './print-preview.css';
import { Signature } from "./print/signature";


interface IProps {
    dataBill?: ExpensePrintTemplateModal
    componentRef?: React.MutableRefObject<any>
    contentRef?: React.MutableRefObject<any>
    headerRef?: React.MutableRefObject<any>
    footerRef?: React.MutableRefObject<any>
    pageSize?: "A4" | "A3"
    type?: "preview" | "print"
}

const templateData = {
    "A4": {
        ratio: "aspect-[210/297]",
        header: "text-lmd",
        header1: "text-lsm",
        subtitle: "text-lsm1",
    },
}

export const PrintPreviewExpenseBill = observer(({ dataBill, pageSize = "A4", contentRef, componentRef, type = "print", headerRef, footerRef }: IProps) => {
    const { dataPrint } = useWarehosuePrintBillContext()
    const [t, i18n, ready] = useTranslation("accountant", { keyPrefix: "expenditure_bill" });
    const template = templateData[pageSize]

    return (
        <div
            ref={componentRef}
            className={` w-[210mn] ${template.ratio}`}
        >
            <table className=" w-full h-full bg-white border-collapse border-0 ">
                <thead>
                    <tr>
                        <td className='p-0'>
                            <div className="w-full mb-4 print-header">
                                <PrintHeader headerRef={headerRef} dataBill={dataBill?.header} template={template} />
                            </div>
                        </td>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td className="p-0">
                            <div className="w-full h-full flex flex-col items-start print-body"
                                ref={contentRef}
                            >
                                <div className="w-full h-full flex flex-col p-5">
                                    <div className="flex flex-col w-full space-y-5">
                                        <div className={`w-full flex flex-row justify-end mb-14  ${template.header}`}>
                                            <span>{t('template_number')}: 01 - TT</span>
                                        </div>
                                        <div className={`flex flex-col space-y-1 items-center ${template.header}`}>
                                            <span className="font-semibold">{t("expense_voucher").toUpperCase()}</span>
                                            <span className="">{t("date")} {moment(dataBill?.created_at).date()} {t("month")} {moment(dataBill?.created_at).month() + 1} {t("year")} {moment(dataBill?.created_at).year()}</span>
                                        </div>
                                        <div className={`flex flex-col space-y-1 ${template.header}`}>
                                            <span>{t("name_of_the_payer")}: {dataBill?.receiver_name}</span>
                                            <span>{t("address")}: {dataBill?.receiver_address ? `${dataBill?.receiver_address + ","}` : ""} {dataBill?.ward ? `${dataBill?.ward + ","}` : ""} {dataBill?.district ? `${dataBill?.district + ","}` : ""} {dataBill?.province ? `${dataBill?.province + ","}` : ""}</span>
                                            <span>{t("reason_for_payment")}: <span className="font-medium">{dataBill?.descriptions}</span></span>
                                            <div className="flex flex-row gap-10 items-center text-lmd">
                                                <span className="flex-none">{t("monney_count")}: <span className="font-medium">{currencyFormat(Number(dataBill?.amount))}</span></span>
                                                <span>({t("written_in_letters")}): {dataBill?.amount ? (convertNumberToCurrency(Math.round(Number(dataBill?.amount)))) : ""}</span>
                                            </div>
                                            {dataBill?.order?.code &&
                                                <span className="">{t("reference")}: <span className="font-medium">{t("order")} {dataBill?.order?.code}</span></span>
                                            }
                                            {dataBill?.contract?.contract_number &&
                                                <span className="">{t("reference")}: <span className="font-medium">{t("contract")} {dataBill?.contract?.contract_number}</span> </span>
                                            }
                                        </div>
                                        <div className="flex flex-col space-y-3">
                                            <div className={`flex flex-row justify-end ${template.header}`}>
                                                <span className="">{t("date")} {moment(dataBill?.created_at).date()} {t("month")} {moment(dataBill?.created_at).month() + 1} {t("year")} {moment(dataBill?.created_at).year()}</span>
                                            </div>
                                            <Signature template={template} />
                                        </div>
                                    </div>
                                    <div className={`flex flex-col space-y-1 ${template.header}`}>
                                        <span className="">{t("create_by")}: {dataBill?.created_by?.fullname}</span>
                                        {dataBill?.payment_method && <span className="">{t("payment_method")}: {dataBill?.payment_method?.name}</span>}
                                        {dataBill?.money_account?.bank_name && <span className="">{t("money_account")}: {dataBill?.money_account?.number}</span>}
                                        {dataBill?.money_account?.bank_name && <span className="">{t("beneficiary_bank")}: {dataBill?.money_account?.bank_name}</span>}
                                    </div>
                                </div>
                            </div>
                        </td>
                    </tr>
                </tbody>
                <tfoot>
                    <tr>
                        <td>
                            <div className="w-full">
                                <div className="h-[90px] receipt-footer--real"></div>
                                {dataPrint.is_display_footer && <div className="w-full receipt-footer--fake" > <PrintFooter footerRef={footerRef} template={template} /></div>}
                            </div>
                        </td>
                    </tr>
                </tfoot>
            </table>
            <div className="receipt-footer--real fixed bottom-0 w-full print-footer"> {dataPrint.is_display_footer && <PrintFooter template={template} />}</div>
        </div >
    )
})