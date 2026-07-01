import { currencyFormat } from "core-common";
import { useImportReportTabContentContext } from "core-modules";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { ButtonSwitchFilter } from "src/modules/report/components/import-report/button-switch-filter";

export const InforDataProduct = observer(() => {
    const { dataView, dataTab, onFilterData } = useImportReportTabContentContext()
    const { t, } = useTranslation("import-report");
    console.log('dataView', dataView)
    return <div className="w-full h-full flex flex-col overflow-x-auto">
        <div className="w-full flex">
            <div className="px-2 py-2 border-y w-[160px] xl:w-[250px] flex-none flex flex-row space-x items-center justify-start">
                <span>{t("product_sku")}</span>
                <ButtonSwitchFilter onChange={(sortType) => onFilterData("product_sku", sortType)} />
            </div>
            <div className="py-2 border-y w-[216px] xl:w-[500px] flex-none flex flex-row space-x items-center justify-start">
                <span>{t("product_name")}</span>
                <ButtonSwitchFilter onChange={(sortType) => onFilterData("product_name", sortType)} />
            </div>
            <div className="py-2 border-y w-[108px] xl:w-[160px] flex-none flex flex-row space-x items-center justify-center" >
                <span>{t("product_counting_unit_name")}</span>
                <ButtonSwitchFilter onChange={(sortType) => onFilterData("product_counting_unit_name", sortType)} />
            </div>
            <div className="py-2 border-y w-[160px] xl:w-[250px] flex-none flex flex-row space-x items-center justify-end" >
                <span>{t("sl_bill")}</span>
                <ButtonSwitchFilter onChange={(sortType) => onFilterData("product_qty_total", sortType)} />
            </div>
            <div className="py-2 border-y w-[160px] xl:w-[250px] flex-none flex flex-row space-x items-center justify-end" >
                <span>{t("total_value")}</span>
                <ButtonSwitchFilter onChange={(sortType) => onFilterData("total_value", sortType)} />
            </div>
            <div className="py-2 border-y w-[160px] xl:w-[250px] flex-none flex flex-row space-x items-center justify-end" >
                <span>{t("product_tax_amount")}</span>
                <ButtonSwitchFilter onChange={(sortType) => onFilterData("product_tax_amount", sortType)} />
            </div>
            <div className="py-2  px-2 border-y w-[160px] xl:w-[250px] flex-none flex flex-row space-x items-center justify-end" >
                <span>{t("grand_total_product")}</span>
                <ButtonSwitchFilter onChange={(sortType) => onFilterData("product_sku", sortType)} />
            </div>
        </div>
        <div className="w-full flex font-medium text-gray-900">
            <span className="border-b py-2 px-2 w-[160px] xl:w-[250px] flex-none text-start">{t("total")} </span>
            <span className="border-b py-2 w-[216px] xl:w-[500px] flex-none text-start"></span>
            <span className="border-b py-2 w-[108px] xl:w-[160px]  text-end flex-none"></span>
            <span className="border-b py-2 w-[160px] xl:w-[250px]  text-end flex-none">{currencyFormat(dataTab.getTotalIQuanttyImport)}</span>
            <span className="border-b py-2 w-[160px] xl:w-[250px]  text-end flex-none">{currencyFormat(dataTab.getTotalBerforeTax)}</span>
            <span className="border-b py-2 w-[160px] xl:w-[250px]  text-end flex-none">{currencyFormat(dataTab.getTotalTax)}</span>
            <span className="border-b py-2 px-2 w-[160px] xl:w-[250px] text-end flex-none">{currencyFormat(dataTab.getTotalGrand)}</span>
        </div>
        <div className="w-full h-full">
            {dataView.map((item, index) =>
                <div key={index} className="w-full flex flex-row item-center">
                    <span className="py-2 px-2 border-b px xl:w-[250px] w-[160px] flex-none text-start">{item.product_sku} </span>
                    <span className="py-2 border-b flex-none w-[216px] xl:w-[500px] text-start">{item.product_name} </span>
                    <span className="py-2 border-b flex-none text-center w-[108px] xl:w-[160px]">{item.product_counting_unit_name} </span>
                    <span className="py-2 border-b flex-none text-end xl:w-[250px] w-[160px]">{Number(item?.product_qty_total || 0)} </span>
                    <span className="py-2 border-b flex-none xl:w-[250px] text-end w-[160px]">{currencyFormat(item.total_value)} </span>
                    <span className="py-2 border-b flex-none xl:w-[250px] text-end  w-[160px]">{currencyFormat(item.product_tax_amount)} </span>
                    <span className="py-2 px-2 border-b flex-none xl:w-[250px] text-end  w-[160px]">{currencyFormat(item.grand_total_product)} </span>
                </div>)}
        </div>
    </div>
})