import { convertNumberToCurrency, currencyFormat } from "core-common";
import { PaymentOrderTemplateModel } from "core-model";
import { useWarehosuePrintBillContext } from "core-modules";
import { useCoreStores } from "core-store";
import { observer } from "mobx-react";
import moment from "moment";
import { useTranslation } from "react-i18next";
import { ImageView } from "web-components";
import '../print-preview.css';
import { PrintFooter } from "../print/print-footer";
import { PrintHeader } from "../print/print-header";
import { Signature } from "../print/signature";
import { RequestSinature } from "./request-signature";

interface IProps {
    dataBill: PaymentOrderTemplateModel
    componentRef?: React.MutableRefObject<any>
    contentRef?: React.MutableRefObject<any>
    headerRef?: React.MutableRefObject<any>
    footerRef?: React.MutableRefObject<any>
    pageSize?: "A4" | "A3" | "auto"
    type?: "preview" | "print"
}

const templateData = {
    "A4": {
        ratio: "aspect-[210/297]",
        header: "text-lmd",
        header1: "text-lsm",
        subtitle: "text-lsm1",
    },
    "auto": {
        ratio: "",
        header: "text-lmd",
        header1: "text-lsm",
        subtitle: "text-lsm1",
    }
}

export const PrintPreviewPaymentOrderBill = observer(({ dataBill, pageSize = "A4", componentRef, headerRef, footerRef, contentRef, type = "print" }: IProps) => {
    const { dataPrint } = useWarehosuePrintBillContext()
    const [t, i18n, ready] = useTranslation("print_template", { keyPrefix: "payment_order_template" });
    const template = templateData[pageSize]
    const { cacheStore } = useCoreStores()
    let { infoCompany } = cacheStore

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
                                    <div className="flex flex-col w-full h-full space-y-5">
                                        <div className={`w-full flex flex-row justify-between items-center mb-14  ${template.header}`}>
                                            <div className=" flex flex-row items-start space-x-3">
                                                <div className="w-[110px] h-[46px] rounded-[2px] border-gray-200 flex justify-center items-center">
                                                    {infoCompany.image_ids ?
                                                        <ImageView id={infoCompany.image_ids} className="w-full h-full object-contain flex-none" />
                                                        :
                                                        <div className="w-full h-full object-contain flex justify-center items-center flex-none">
                                                            <img src={"/images/logo.png"} />
                                                        </div>
                                                    }
                                                </div>
                                                <div className={`flex-1 flex flex-col space-y-0.5 ${template.header1}`}>
                                                    <span className="font-medium  text-black">{infoCompany.name}</span>
                                                    <span className="">{infoCompany.address} {infoCompany.ward} {infoCompany.district} {infoCompany.province}</span>
                                                </div>
                                            </div>
                                            <span>{t('template_number')}: 01 - TT</span>
                                        </div>
                                        <div className={`flex flex-col space-y-1 items-center ${template.header}`}>
                                            <span className="font-semibold">{t("payment_order").toUpperCase()}</span>
                                            <span className="">{t("date")} {moment(dataBill?.created_at).date()} {t("month")} {moment(dataBill?.created_at).month() + 1} {t("year")} {moment(dataBill?.created_at).year()}</span>
                                        </div>
                                        <div className={`flex flex-col space-y-1 ${template.header}`}>
                                            <span>{t("requester")}: {dataBill?.request_by_name}</span>
                                            <span>{t("name_of_the_receiver")}: {dataBill?.receiver_name}</span>
                                            <span>{t("address")}: {dataBill?.receiver_address ? `${dataBill?.receiver_address + ","}` : ""} {dataBill?.ward ? `${dataBill?.ward + ","}` : ""} {dataBill?.district ? `${dataBill?.district + ","}` : ""} {dataBill?.province ? `${dataBill?.province + ","}` : ""}</span>
                                            <span>{t("reason_for_request")}: {dataBill?.descriptions}</span>
                                            <div className="flex flex-row gap-10 items-center">
                                                <span className="flex-none">{t("monney_count")}: {currencyFormat(Number(dataBill?.amount))}</span>
                                                <span>({t("written_in_letters")}): {dataBill?.amount ? (convertNumberToCurrency(Math.round(Number(dataBill?.amount)))) : ""}</span>
                                            </div>

                                            <span>{t("spending_plan")}: {dataBill.spending_plan_code}</span>
                                            <span>{t("document")}: </span>
                                        </div>
                                        <div className="flex flex-col space-y-3">
                                            <div className={`flex flex-row justify-end ${template.header}`}>
                                                <span className="">{t("date")} {moment(dataBill?.created_at).date()} {t("month")} {moment(dataBill?.created_at).month() + 1} {t("year")} {moment(dataBill?.created_at).year()}</span>
                                            </div>
                                            <RequestSinature dataBill={dataBill} template={template} />
                                            <Signature template={template} />
                                        </div>
                                        <div className={`flex flex-col ${template.header} gap-1`}>
                                            <span>{t("create_by")}: {dataBill.created_by_name}</span>
                                            <span>{t("payment_method")}: {dataBill.payment_method_name}</span>
                                            {dataBill.bank_account_name && <span>{t("bank_account_receiver")}: {dataBill.bank_account_name} - {dataBill.bank_account_number}</span>}
                                            {dataBill.bank_receiver_name && <span>{t("bank_receiver")}: {dataBill.bank_receiver_name}</span>}
                                        </div>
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
