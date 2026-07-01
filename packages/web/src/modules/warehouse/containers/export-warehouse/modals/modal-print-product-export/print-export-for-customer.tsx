import { Divider } from "antd";
import classNames from "classnames";
import { CURRENCY_MONEY } from "core-assets";
import { currencyFormat } from "core-common";
import { INVENTORY_EXPORT_STATUS } from "core-model";
import { useCreateExportWarehousesContext, useWarehosuePrintBillContext } from "core-modules";
import { ICountingUnit, IQuantityCreateOrder, IQuantityExportCompound } from "core-server";
import { useCoreStores } from "core-store";
import { observer } from "mobx-react";
import moment from "moment";
import { useTranslation } from "react-i18next";
import { Signature } from "./signature";

interface Iprops {
    onCloseModal?: (value: boolean) => void
}

export const PrintTemplateExportCustomer = observer((porps: Iprops) => {
    const [t, i18n, ready] = useTranslation("warehouse-print-modal");
    const [tCreate] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });
    const { data } = useCreateExportWarehousesContext();
    const { dataPrint } = useWarehosuePrintBillContext();
    const { sessionStore } = useCoreStores()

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
    const getExpectExportItem = (unitId: number, expectExport: IQuantityCreateOrder[]) => {
        let quantity = 0
        if (expectExport && expectExport.length > 0) {
            for (let i = 0; i < expectExport.length; i++) {
                if (expectExport[i].counting_unit_id == unitId) {
                    quantity = expectExport[i].qty_ordered!
                }
            }
        }

        return quantity
    }
    const getImportPrice = (unitId: number, expectExport: IQuantityCreateOrder[]) => {
        let price = 0
        if (expectExport && expectExport.length > 0) {
            for (let i = 0; i < expectExport.length; i++) {
                if (expectExport[i].counting_unit_id == unitId) {
                    price = expectExport[i].real_price!
                }
            }
        }
        return price
    }

    const filterUnitUserUsing = (units: ICountingUnit[], expectItem: IQuantityCreateOrder[], realItem: IQuantityExportCompound[]): ICountingUnit[] => {
        let filterUnitArray: ICountingUnit[] = []
        units.forEach(unit => {
            let expectQuantity = getExpectExportItem(unit.id!, expectItem)
            let realQuantity = getRealExportItem(unit.id!, realItem)
            if (expectQuantity > 0 || realQuantity > 0) {
                filterUnitArray.push(unit)
            }
        })
        return filterUnitArray
    }

    return (
        <div className="w-full px-8 space-y-4">
            <div className="flex flex-row w-full mb-4">
                <div className="flex flex-col flex-1">
                    <div className="flex flex-col w-full">
                        <span className="text-xs font-medium">{tCreate('export_warehouse')}:</span>
                        <span className="text-xs ">{data.warehouse.name} - {sessionStore.warehouse_working?.address}, {sessionStore.warehouse_working?.ward?.name}, {sessionStore.warehouse_working?.district?.name}, {sessionStore.warehouse_working?.province?.name}</span>
                    </div>
                    {dataPrint.is_created_at && <div className="flex flex-row w-full space-x-3">
                        <span className="text-xs font-medium w-[72px]">{t('created_at')}:</span>
                        <span className="text-xs ">{moment(data?.created_at).format('DD/MM/YYYY')}</span>
                    </div>}
                    {dataPrint.is_created_by && <div className="flex flex-row w-full space-x-3">
                        <span className="text-xs font-medium w-[72px]">{t('created_by')}:</span>
                        <span className="text-xs ">{data.created_by?.fullname}</span>
                    </div>}
                    {dataPrint.is_exporter && <div className="flex flex-row w-full space-x-3">
                        <span className="text-xs font-medium w-[72px]">{t('exporter')}:</span>
                        <span className="text-xs ">{data.export_by?.fullname}</span>
                    </div>}
                    {dataPrint.is_export_date && <div className="flex flex-row w-full space-x-3">
                        <span className="text-xs font-medium w-[72px]">{t('export_date')}:</span>
                        <span className="text-xs ">{moment(data?.export_at).format('DD/MM/YYYY hh:mm:ss')}</span>
                    </div>}
                </div>
                <div className="flex flex-row flex-1">
                    <div className="flex flex-col w-full">
                        <span className="text-xs font-medium">{tCreate('customer')}:</span>
                        <div className="flex flex-row space-x-1">
                            <span className="text-xs ">{data.customer?.fullname}</span>
                            {dataPrint.is_phone_number && <span className="text-xs ">- {data.customer?.phone_number}</span>}
                        </div>
                        {dataPrint.is_address && <span className="text-xs ">{data.customer?.address}</span>}
                    </div>
                </div>
            </div>

            <table className="w-full">
                <thead >
                    <tr>
                        <td>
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
                                        <span className="text-lsm font-medium text-gray-700">({tCreate('need_export')})</span>
                                    </div>
                                    <div className="w-[53px] h-full flex flex-col justify-center items-center border-r border-gray-400">
                                        <span className="text-xs font-medium text-black">{t('quantity')}</span>
                                        <span className="text-lsm font-medium text-gray-700">({t('real')})</span>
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
                        </td>
                    </tr>

                </thead>
                <tbody className="w-full">
                    <tr>
                        <td>
                            <div className="w-full">
                                {data.dataToPrintSaleItem?.map((item, index) =>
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
                                                    {filterUnitUserUsing(item.counting_units!, item.quantity!, item.real_qty_export!)?.map((el, index) => (
                                                        <div key={index} className={classNames("flex w-full h-full flex-row", { "border-b": index !== filterUnitUserUsing(item.counting_units!, item.quantity!, item.real_qty_export!).length - 1 })}>
                                                            <div className="w-[53px] py-[6px] flex justify-center items-center  border-r border-gray-400">
                                                                <span className="text-xs text-black px-1">{getExpectExportItem(el.id!, item.quantity!)}</span>
                                                            </div>
                                                            <div className="w-[53px] py-[6px] flex justify-center items-center  border-r border-gray-400">
                                                                <span className="text-xs text-black px-1">{getRealExportItem(el.id!, item.real_qty_export!)}</span>
                                                            </div>
                                                            <div className="w-[79px] py-[6px] flex justify-center items-center border-r border-gray-400">
                                                                <span className="text-xs text-black">{el.name}</span>
                                                            </div>
                                                            <div className="flex-1 py-[6px] flex justify-end items-center border-r border-gray-400">
                                                                <span className="text-xs text-black px-1">{currencyFormat(getImportPrice(el.id!, item.quantity!))}</span>
                                                            </div>
                                                            {(data.step == INVENTORY_EXPORT_STATUS.STATUS_FINISHED || data.step == INVENTORY_EXPORT_STATUS.STATUS_IN_PROGRESS) &&
                                                                <div className="flex-1 py-[6px] flex justify-end items-center">
                                                                    <span className="text-xs text-black px-1">{currencyFormat(Number(getImportPrice(el.id!, item.quantity!)) * Number(getRealExportItem(el.id!, item.real_qty_export!)))}</span>
                                                                </div>
                                                            }
                                                            {(data.step == INVENTORY_EXPORT_STATUS.STATUS_NEW) &&
                                                                <div className="flex-1 py-[6px] flex justify-end items-center">
                                                                    <span className="text-xs text-black px-1">{currencyFormat(Number(getImportPrice(el.id!, item.quantity!)) * Number(getExpectExportItem(el.id!, item.quantity!)))}</span>
                                                                </div>
                                                            }
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </td>
                    </tr>
                </tbody>
            </table>

            <div className="flex flex-row w-full break-inside-avoid my-4">
                <div className="flex-1"></div>
                <div className="flex flex-col flex-1 space-y-1.5">
                    <div className="flex flex-row justify-between">
                        <span className="text-xs">{t("total_amount")} ({CURRENCY_MONEY.VND})</span>
                        <span className="text-xs">{currencyFormat(data.totalProductMoney)}</span>
                    </div>
                    <div className="flex flex-row justify-between">
                        <span className="text-xs">{t("total_tax")} ({CURRENCY_MONEY.VND})</span>
                        <span className="text-xs">{currencyFormat(data.totalProductTax)}</span>
                    </div>
                    <div className="flex flex-row justify-between">
                        <span className="text-xs">{t("total_discount")} ({CURRENCY_MONEY.VND})</span>
                        <span className="text-xs">{currencyFormat(data.totalOrderDiscount + data.totalProductDiscount)}</span>
                    </div>
                    <Divider style={{ margin: '5px 0' }} />
                    <div className="flex flex-row justify-between">
                        <span className="text-xs font-medium">{t("Total")} ({CURRENCY_MONEY.VND})</span>
                        <span className="text-xs font-medium">{currencyFormat(data.TotalPayment)}</span>
                    </div>
                </div>
            </div>
            <Signature />
            {/* bil reference */}
            <div className="w-full flex flex-col ">
                <span className="font-medium text-xs">{tCreate("reference")} ({tCreate("order")})</span>
                {data.orders_selected.map((el, index) => (
                    <span key={index} className="text-xs">#{el.code} - {el?.created_by_name} - {moment(el.created_at).format("DD/MM/YYYY")}</span>
                ))}
            </div>
        </div>
    )
})