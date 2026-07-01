import { Divider } from "antd";
import classNames from "classnames";
import { CURRENCY_MONEY } from "core-assets";
import { currencyFormat } from "core-common";
import { useCreateProductPriceQuotesContext, useWarehosuePrintBillContext } from "core-modules";
import { ICountingUnit, IQuantityExportCompound } from "core-server";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";


export const PrintProductQuoteContent = observer(() => {
    const [tCreate] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });
    const [t, i18n, ready] = useTranslation("warehouse-print-modal");
    const { data } = useCreateProductPriceQuotesContext()
    const { dataPrint } = useWarehosuePrintBillContext()

    const getRealExportItem = (unitId: number, realExport: IQuantityExportCompound[]) => {
        let quantity = 0
        if (realExport && realExport.length > 0) {
            for (let i = 0; i < realExport.length; i++) {
                if (realExport[i].unit?.id == unitId) {
                    quantity = realExport[i].quantity!
                }
            }
        }
        return quantity
    }
    const getExpectExportItem = (unitId: number, expectExport: IQuantityExportCompound[]) => {
        let quantity = 0
        if (expectExport && expectExport.length > 0) {
            for (let i = 0; i < expectExport.length; i++) {
                if (expectExport[i].unit?.id == unitId) {
                    quantity = expectExport[i].quantity!
                }
            }
        }

        return quantity
    }
    const getImportPrice = (unitId: number, expectExport: IQuantityExportCompound[]) => {
        let price = 0
        if (expectExport && expectExport.length > 0) {
            for (let i = 0; i < expectExport.length; i++) {
                if (expectExport[i].unit?.id == unitId) {
                    price = expectExport[i].price!
                }
            }
        }
        return price
    }

    const filterUnitUserUsing = (units: ICountingUnit[], expectItem: IQuantityExportCompound[]): ICountingUnit[] => {
        let filterUnitArray: ICountingUnit[] = []
        units.forEach(unit => {
            let expectQuantity = getExpectExportItem(unit.id!, expectItem)
            if (expectQuantity > 0) {
                filterUnitArray.push(unit)
            }
        })
        return filterUnitArray
    }
    return (
        <div className="w-full px-8 mb-4">
            <div className="w-full flex flex-row">
                <div className="flex flex-col flex-1">
                    <div className="flex flex-col w-full">
                        <span className="text-xs font-medium">{tCreate('import_warehouse')}:</span>
                    </div>
                </div>
                <div className="flex flex-col flex-1">
                </div>
            </div>
            <div className={classNames("w-full h-[38px] flex flex-row items-center justify-between border-[1px] border-gray-400",
            )}>
                <div className="w-8 h-full flex justify-center items-center border-r border-gray-400">
                    <span className="text-xs font-medium text-black">STT</span>
                </div>
                <div className="w-1/4 h-full flex flex-col justify-center items-start px-[6px] border-r border-gray-400">
                    <span className="text-xs font-medium text-black">{t('product')}</span>
                </div>
                <div className="w-3/4 flex flex-row h-full">
                    <div className="w-[53px] h-full flex flex-col justify-center items-center border-r border-gray-400">
                        <span className="text-xs font-medium text-black">{t('quantity')}</span>
                    </div>
                    <div className="w-[79px] h-full flex justify-center items-center border-r border-gray-400">
                        <span className="text-xs font-medium text-black">{t('unit')}</span>
                    </div>
                    <div className="flex-1 h-full flex justify-center items-center border-r border-gray-400">
                        <span className="text-xs font-medium text-black">{t('price')}</span>
                    </div>
                    <div className="flex-1 h-full flex justify-center items-center">
                        <span className="text-xs font-medium text-black">{t('money')}</span>
                    </div>
                </div>
            </div>
            <div className="w-full">
                {data.product_list?.map((item, index) =>
                    <div key={index} className={classNames("w-full h-full break-inside-avoid flex",
                    )}>
                        <div className="w-full h-full flex flex-row justify-between border-[1px] border-t-[0px] border-gray-400">
                            <div className="w-8 py-[6px] flex justify-center border-r border-gray-400">
                                <span className="text-xs text-black">{index + 1}</span>
                            </div>
                            <div className="w-1/4 py-[6px] flex flex-col justify-center items-start px-[6px] border-r border-gray-400">
                                <span className="text-xs text-black">{item.name}</span>
                                <span className="text-lsm">SKU: {item.sku}</span>
                                <span className="text-lsm">Barcode: {item.barcode}</span>
                            </div>
                            <div className="w-3/4">
                                <div className="flex flex-col h-full flex-1 w-full">
                                    {filterUnitUserUsing(item.counting_units!, item.expected_quantity!).map((el, index) => (
                                        <div key={index} className={classNames("flex w-full h-full flex-row",
                                            { "border-b": filterUnitUserUsing(item.counting_units!, item.expected_quantity!).length > 1 })
                                        }>
                                            <div className="w-[53px] py-[6px] flex justify-center items-center  border-r border-gray-400">
                                                <span className="text-xs text-black px-1">{getExpectExportItem(el.id!, item.expected_quantity!)}</span>
                                            </div>
                                            <div className="w-[79px] py-[6px] flex justify-center items-center border-r border-gray-400">
                                                <span className="text-xs text-black">{el.name}</span>
                                            </div>
                                            <div className="flex-1 py-[6px] flex justify-end items-center border-r border-gray-400">
                                                <span className="text-xs text-black px-1">{currencyFormat(getImportPrice(el.id!, item.expected_quantity!))}</span>
                                            </div>
                                            <div className="flex-1 py-[6px] flex justify-end items-center">
                                                <span className="text-xs text-black px-1">{currencyFormat(Number(getImportPrice(el.id!, item.expected_quantity!)) * Number(getExpectExportItem(el.id!, item.expected_quantity!)))}</span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
            <div className="flex flex-row w-full break-inside-avoid my-4">
                <div className="flex-1"></div>
                <div className="flex flex-col flex-1 space-y-1.5">
                    <div className="flex flex-row justify-between">
                        <span className="text-xs">{t("total_amount")} ({CURRENCY_MONEY.VND})</span>
                        <span className="text-xs">{currencyFormat(Math.round(data.totalProductAmount))}</span>
                    </div>
                    <div className="flex flex-row justify-between">
                        <span className="text-xs">{t("total_tax")} ({CURRENCY_MONEY.VND})</span>
                        <span className="text-xs">{currencyFormat(Math.round(data.totalProductTax))}</span>
                    </div>
                    <div className="flex flex-row justify-between">
                        <span className="text-xs">{t("total_discount")} ({CURRENCY_MONEY.VND})</span>
                        <span className="text-xs">{currencyFormat(Math.round(0))}</span>
                    </div>
                    <Divider style={{ margin: '5px 0' }} />
                    <div className="flex flex-row justify-between">
                        <span className="text-xs font-medium">{t("Total")} ({CURRENCY_MONEY.VND})</span>
                        <span className="text-xs font-medium">{currencyFormat(Math.round(data.totalProductPayment))}</span>
                    </div>
                </div>
            </div>
        </div>
    )
})