// import { currencyFormat } from "core-common";
// import { useImportReportTabContentContext, useSaleReportTabContentContext } from "core-modules";
// import { observer } from "mobx-react";
// import { useTranslation } from "react-i18next";
// import { ButtonSwitchFilter } from "src/modules/report/components/import-report/button-switch-filter";

// export const ListItemByProductTab = observer(() => {
//     const { dataView, dataTab, onFilterData } = useSaleReportTabContentContext()
//     const { t, } = useTranslation("import-report");

//     return <div className="w-full h-full flex flex-col">
//         <div className="w-full flex  items-end space-x-2 text-end border-y py-1.5 px-2">
//             <div className="w-[10%] flex flex-row space-x-2 items-center justify-start">
//                 <span>{t("product_sku")}</span>
//                 <ButtonSwitchFilter onChange={(sortType) => onFilterData("product_sku", sortType)} />
//             </div>
//             <div className="w-[20%] flex flex-row space-x-2 items-center justify-start">
//                 <span>{t("product_name")}</span>
//                 <ButtonSwitchFilter onChange={(sortType) => onFilterData("product_name", sortType)} />
//             </div>
//             <div className="w-[10%] flex flex-row space-x-2 items-center justify-end" >
//                 <span>{t("product_counting_unit_name")}</span>
//                 <ButtonSwitchFilter onChange={(sortType) => onFilterData("product_counting_unit_name", sortType)} />
//             </div>
//             <div className="w-[10%] flex flex-row space-x-2 items-center justify-end" >
//                 <span>{t("sl_bill")}</span>
//                 <ButtonSwitchFilter onChange={(sortType) => onFilterData("product_qty_total", sortType)} />
//             </div>
//             <div className="w-[10%] flex flex-row space-x-2 items-center justify-end" >
//                 <span>{t("total_value")}</span>
//                 <ButtonSwitchFilter onChange={(sortType) => onFilterData("total_value", sortType)} />
//             </div>
//             <div className="w-[10%] flex flex-row space-x-2 items-center justify-end" >
//                 <span>{t("product_tax_amount")}</span>
//                 <ButtonSwitchFilter onChange={(sortType) => onFilterData("product_tax_amount", sortType)} />
//             </div>
//             <div className="w-[10%] flex flex-row space-x-2 items-center justify-end" >
//                 <span>{t("grand_total_product")}</span>
//                 <ButtonSwitchFilter onChange={(sortType) => onFilterData("product_sku", sortType)} />
//             </div>
//         </div>
//         <div className="w-full flex  items-end space-x-2 text-end font-medium py-2  border-b-2 shadow-md px-2">
//             <span className="w-[10%] text-start">{t("total")} </span>
//             <span className="w-[20%] text-start"></span>
//             <span className="w-[10%]"></span>
//             <span className="w-[10%]">{currencyFormat(dataTab.getTotalIQuanttyImport)}</span>
//             <span className="w-[10%]">{currencyFormat(dataTab.getTotalBerforeTax)}</span>
//             <span className="w-[10%]">{currencyFormat(dataTab.getTotalTax)}</span>
//             <span className="w-[10%]">{currencyFormat(dataTab.getTotalGrand)}</span>
//         </div>
//         <div className="w-full h-full overflow-y-auto ">
//             {dataView.map((item, index) =>
//                 <div key={index} className="w-full flex  items-end space-x-2 text-end  py-2  border-b-2 px-2">
//                     <span className="w-[10%] text-start">{item.product_sku} </span>
//                     <span className="w-[20%] text-start">{item.product_name} </span>
//                     <span className="w-[10%]">{item.product_counting_unit_name} </span>
//                     <span className="w-[10%]">{item.product_qty_total} </span>
//                     <span className="w-[10%]">{currencyFormat(item.total_value)} </span>
//                     <span className="w-[10%]">{currencyFormat(item.product_tax_amount)} </span>
//                     <span className="w-[10%]">{currencyFormat(item.grand_total_product)} </span>
//                 </div>)}
//         </div>
//     </div>
// })