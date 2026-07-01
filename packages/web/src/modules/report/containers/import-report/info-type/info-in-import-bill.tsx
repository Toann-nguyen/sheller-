import { currencyFormat } from "core-common";
import { useImportReportTabContentContext } from "core-modules";
import { observer } from "mobx-react";
import moment from "moment";
import { useTranslation } from "react-i18next";
import { ButtonSwitchFilter } from "src/modules/report/components/import-report/button-switch-filter";

export const InfoInImportBill = observer(() => {
    const { dataView, dataTab, onFilterData } = useImportReportTabContentContext()
    const { t, } = useTranslation("import-report");
    return <div className="w-full h-full flex flex-col overflow-x-auto">
        <div className="w-full flex">
            <div className="w-[160px] xl:w-[205px] flex-none border-y py-2 px-2 flex flex-row space-x-2 items-center justify-start">
                <span>{t("code")}</span>
                <ButtonSwitchFilter onChange={(sortType) => onFilterData("code", sortType)} />
            </div>
            <div className="w-[160px] xl:w-[205px] flex-none border-y py-2  flex flex-row space-x-2 items-center">
                <span>{t("import_at")}</span>
                <ButtonSwitchFilter onChange={(sortType) => onFilterData("import_at", sortType)} />
            </div>
            <div className="w-[250px] xl:w-[400px] flex-none border-y py-2  flex flex-row space-x-2 items-center" >
                <span>{t("vendor_name")}</span>
                <ButtonSwitchFilter onChange={(sortType) => onFilterData("vendor_name", sortType)} />
            </div>
            <div className="w-[160px] xl:w-[205px] flex-none border-y py-2  flex flex-row space-x-2 items-center justify-end" >
                <span>{t("import_amount")}</span>
                <ButtonSwitchFilter onChange={(sortType) => onFilterData("import_amount", sortType)} />
            </div>
            <div className="w-[160px] xl:w-[205px] flex-none border-y py-2  flex flex-row space-x-2 items-center justify-end" >
                <span>{t("discount_amount")}</span>
                <ButtonSwitchFilter onChange={(sortType) => onFilterData("discount_amount", sortType)} />
            </div>
            <div className="w-[160px] xl:w-[205px] flex-none border-y py-2  flex flex-row space-x-2 items-center justify-end" >
                <span>{t("total_value")}</span>
                <ButtonSwitchFilter onChange={(sortType) => onFilterData("total_amount_before_tax", sortType)} />
            </div>
            <div className="w-[160px] xl:w-[205px] flex-none border-y py-2  flex flex-row space-x-2 items-center justify-end" >
                <span>{t("product_tax_amount")}</span>
                <ButtonSwitchFilter onChange={(sortType) => onFilterData("tax_amount", sortType)} />
            </div>
            <div className="w-[160px] xl:w-[205px] flex-none border-y py-2  px-3 flex flex-row space-x-2 items-center justify-end" >
                <span>{t("grand_total_product")}</span>
                <ButtonSwitchFilter onChange={(sortType) => onFilterData("total_amount_after_tax", sortType)} />
            </div>
        </div>
        <div className="w-full flex text-gray-900 font-medium">
            <span className="w-[160px] xl:w-[205px] flex-none border-b py-2 px-3 text-start">{t("total")} </span>
            <span className="w-[160px] xl:w-[205px] flex-none border-b py-2  "></span>
            <span className="w-[250px] xl:w-[400px] flex-none border-b py-2 "></span>
            <span className="w-[160px] xl:w-[205px] flex-none border-b py-2 text-end">{currencyFormat(dataTab.getTotalImportAmount)}</span>
            <span className="w-[160px] xl:w-[205px] flex-none border-b py-2 text-end">{currencyFormat(dataTab.getTotalDiscount)}</span>
            <span className="w-[160px] xl:w-[205px] flex-none border-b py-2 text-end">{currencyFormat(dataTab.getTotalBerforeTaxV1)}</span>
            <span className="w-[160px] xl:w-[205px] flex-none border-b py-2 text-end">{currencyFormat(dataTab.getTotalTaxV2)}</span>
            <span className="w-[160px] xl:w-[205px] flex-none border-b py-2 text-end  px-3">{currencyFormat(dataTab.getTotalGrandV2)}</span>
        </div>
        <div className="w-full h-full ">
            {dataView.map((item, index) =>
                <div key={index} className="w-full flex flex-row">
                    <span className="w-[160px] xl:w-[205px] flex-none border-b py-2 px-3 text-start">{item.code} </span>
                    <span className="w-[160px] xl:w-[205px] flex-none border-b py-2  ">{moment(item.import_at).format('DD/MM/YYYY')} </span>
                    <span className="w-[250px] xl:w-[400px] flex-none border-b py-2 ">{item.vendor_name} </span>
                    <span className="w-[160px] xl:w-[205px] flex-none border-b py-2 text-end">{currencyFormat(item.import_amount)} </span>
                    <span className="w-[160px] xl:w-[205px] flex-none border-b py-2 text-end">{currencyFormat(item.discount_amount)} </span>
                    <span className="w-[160px] xl:w-[205px] flex-none border-b py-2 text-end">{currencyFormat(item.total_amount_before_tax)} </span>
                    <span className="w-[160px] xl:w-[205px] flex-none border-b py-2 text-end">{currencyFormat(item.tax_amount)} </span>
                    <span className="w-[160px] xl:w-[205px] flex-none border-b py-2 text-end px-3">{currencyFormat(item.total_amount_after_tax)} </span>
                </div>)}
        </div>

    </div>

})