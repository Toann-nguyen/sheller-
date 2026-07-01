import { IPrintPosTemplate } from "core-model";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";

import QRCode from "qrcode.react";
import './print-preview.css';


interface IProps {
    dataBill?: IPrintPosTemplate
    componentRef?: React.MutableRefObject<any>
}


export const PrintPosTemplate = observer(({ dataBill, componentRef }: IProps) => {
    const [t, i18n, ready] = useTranslation("print_template", { keyPrefix: "pos_template" });

    return (
        <div
            ref={componentRef}
            className={`w-full h-full flex flex-col p-[30px] gap-4`}
        >
            <div className="flex flex-col gap-1.5 items-center">
                <span className="font-medium text-lmd">{dataBill?.company_name}</span>
                <span className="text-lxs text-center">{dataBill?.company_address}</span>
            </div>
            <div className="flex flex-col  border-y w-full border-dashed py-4 gap-3">
                <span className="text-llg font-medium w-full text-center">{t("sales_invoice")}</span>
                <div className="flex flex-col gap-2.5 text-lmd">
                    <span>{t("invoice_number")}: </span>
                    <span>{t("time")}: {dataBill?.created_at}</span>
                </div>
            </div>
            <div className="flex flex-col text-lmd">
                <div className="flex flex-col gap-2.5 border-b border-dashed pb-2.5">
                    <span>{t("customer")}: {dataBill?.customer?.fullname}</span>
                    <span>{t("phone")}: {dataBill?.customer?.phone_number}</span>
                    <span>{t("address")}: {dataBill?.customer?.default_address?.address} {dataBill?.customer?.default_address?.ward} {dataBill?.customer?.default_address?.district} {dataBill?.customer?.default_address?.province}</span>
                </div>
                <div className="flex flex-col ">
                    <div className="flex flex-row justify-between border-b py-2">
                        <span className="w-1/3">{t("quantity")}</span>
                        <span className="w-1/3">{t("unit_price")}</span>
                        <span className="w-1/3">{t("total_amount")}</span>
                    </div>
                    <div className="w-full flex flex-col py-3 border-b border-dashed gap-3">
                        {dataBill?.products?.map((item, index) => (
                            <div className="flex flex-col gap-2" key={index}>
                                <span>{item.name}</span>
                                <div className="flex flex-row justify-between">
                                    <span className="w-1/3">{item.quantity} {item.counting_unit_name}</span>
                                    <span className="w-1/3 text-left">{item.price}</span>
                                    <span className="w-1/3 text-end">{item.total_price}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                    <div className="w-full flex flex-col py-3 gap-2.5 border-b border-dashed">
                        <div className="flex flex-row justify-between">
                            <span>{t("total_goods_amount")}</span>
                            <span>{dataBill?.total_product_price}</span>
                        </div>
                        <div className="flex flex-row justify-between">
                            <span>{t("total_tax")}</span>
                            <span>{dataBill?.total_tax}</span>
                        </div>
                        <div className="flex flex-row justify-between">
                            <span>{t("discount")}</span>
                            <span>{dataBill?.total_discount}</span>
                        </div>
                    </div>
                    <div className="w-full flex flex-col py-3 gap-2.5 border-b border-dashed">
                        <div className="flex flex-row justify-between">
                            <span>{t("grand_total")}</span>
                            <span>{dataBill?.total_payment}</span>
                        </div>
                        <div className="flex flex-row justify-between">
                            <span>{t("amount_paid_by_customer")}</span>
                            <span>{dataBill?.customer_payment}</span>
                        </div>
                        <div className="flex flex-row justify-between">
                            <span>{t("amount_returned")}</span>
                            <span>{dataBill?.change}</span>
                        </div>
                    </div>
                    <div className="flex flex-col py-4 gap-4 items-center text-lmd">
                        {dataBill?.qr_code &&
                            <QRCode value={dataBill?.qr_code} />
                        }
                        <span>{t("thank_you_see_you_again")}</span>
                    </div>
                </div>
            </div>
        </div >
    )
})