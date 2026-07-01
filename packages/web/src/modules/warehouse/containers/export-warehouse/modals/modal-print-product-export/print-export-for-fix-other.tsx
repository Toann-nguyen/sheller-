import classNames from "classnames";
import { useCreateExportWarehousesContext, useWarehosuePrintBillContext } from "core-modules";
import { ICountingUnit, IQuantityExportCompound } from "core-server";
import { useCoreStores } from "core-store";
import { observer } from "mobx-react";
import moment from "moment";
import { useTranslation } from "react-i18next";
import { Signature } from "./signature";

interface Iprops {
    onCloseModal?: (value: boolean) => void
}

export const PrintTemplateExportFixOther = observer((porps: Iprops) => {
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

    const filterUnitUserUsing = (units: ICountingUnit[], expectItem: IQuantityExportCompound[], realItem: IQuantityExportCompound[]): ICountingUnit[] => {
        let filterUnitArray: ICountingUnit[] = []
        units?.forEach(unit => {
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
            <div className="flex flex-row w-full">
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
                        <span className="text-xs font-medium">{tCreate('info_fix')}:</span>
                        {dataPrint.is_receiver && <div className="flex flex-row space-x-1">
                            <span className="text-xs w-[100px]">{tCreate('receiver')}:</span>
                            <span className="text-xs ">{data.receive_by?.fullname}</span>
                        </div>}
                        {dataPrint.is_receive_in_advance && <div className="flex flex-row space-x-1">
                            <span className="text-xs w-[100px]">{tCreate('packing_due_date')}:</span>
                            <span className="text-xs ">{data.receive_due_date}</span>
                        </div>}
                        {dataPrint.is_bill_note && <div className="flex flex-row space-x-1">
                            <span className="text-xs w-[100px]">{tCreate('notes')}:</span>
                            <span className="text-xs ">{data.notes}</span>
                        </div>}
                    </div>
                </div>
            </div>
            <table className="w-full">
                <thead >
                    <tr>
                        <td>
                            <div className={classNames("w-full h-[38px] flex flex-row items-center border-[1px] border-r-[0px] border-gray-400",
                            )}>
                                <div className="w-8 h-full flex justify-center items-center border-r border-gray-400">
                                    <span className="text-xs font-medium text-black">STT</span>
                                </div>
                                <div className="flex-1 h-full flex flex-col justify-center items-start px-[6px] border-r border-gray-400">
                                    <span className="text-xs font-medium text-black">{t('product')}</span>
                                </div>
                                <div className="w-6/12 flex flex-row h-full">
                                    <div className="w-4/12 h-full flex flex-col justify-center items-center border-r border-gray-400">
                                        <span className="text-xs font-medium text-black">{t('quantity')}</span>
                                        <span className="text-lsm font-medium text-gray-700">({tCreate('need_export')})</span>
                                    </div>
                                    <div className="w-4/12 h-full flex flex-col justify-center items-center border-r border-gray-400">
                                        <span className="text-xs font-medium text-black">{t('quantity')}</span>
                                        <span className="text-lsm font-medium text-gray-700">({t('real')})</span>
                                    </div>
                                    <div className="w-4/12 h-full flex justify-center items-center border-r border-gray-400">
                                        <span className="text-xs font-medium text-black">{t('unit')}</span>
                                    </div>
                                </div>
                                {dataPrint.is_product_note && <div className="w-2/12 h-full flex justify-center items-center border-r border-gray-400">
                                    <span className="text-xs font-medium text-black">{tCreate('notes')}</span>
                                </div>}
                            </div>
                        </td>
                    </tr>

                </thead>
                <tbody className="w-full">
                    <tr>
                        <td>
                            <div className="w-full">
                                {data.products?.map((item, index) =>
                                    <div key={index} className="w-full h-full break-inside-avoid">
                                        <div className="w-full h-full flex flex-row justify-between border-[1px] border-t-[0px] border-gray-400">
                                            <div className="w-8 py-[6px] flex justify-center border-r border-gray-400">
                                                <span className="text-xs text-black">{index + 1}</span>
                                            </div>
                                            <div className="flex-1 py-[6px] flex flex-col justify-center items-start px-[6px] border-r border-gray-400">
                                                <span className="text-xs text-black">{item.name}</span>
                                                <span className="text-lsm">SKU: {item.sku}</span>
                                                <span className="text-lsm">Barcode: {item.barcode}</span>
                                            </div>
                                            <div className="w-6/12">
                                                <div className="w-full flex flex-col h-full">
                                                    {filterUnitUserUsing(item.counting_units!, item.qty_export!, item.real_qty_export!)?.map((el, index) => (
                                                        <div key={index} className={classNames("flex w-full h-full flex-row", { "border-b": index !== filterUnitUserUsing(item.counting_units!, item.qty_export!, item.real_qty_export!).length - 1 })}>
                                                            <div className="w-4/12 py-[6px] flex justify-center items-center  border-r border-gray-400">
                                                                <span className="text-xs text-black px-1">{getExpectExportItem(el.id!, item.qty_export!)}</span>
                                                            </div>
                                                            <div className="w-4/12 py-[6px] flex justify-center items-center  border-r border-gray-400">
                                                                <span className="text-xs text-black px-1">{getRealExportItem(el.id!, item.real_qty_export!)}</span>
                                                            </div>
                                                            <div className="w-4/12 py-[6px] flex justify-center items-center border-gray-400">
                                                                <span className="text-xs text-black">{el.name}</span>
                                                            </div>
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                            {dataPrint.is_product_note && <div className="w-2/12 py-[6px] px-2 flex justify-center items-center border-l border-gray-400">
                                                <span className="text-xs text-black break-all">{item.note}</span>
                                            </div>}
                                        </div>
                                    </div>
                                )}
                            </div>
                        </td>
                    </tr>

                </tbody>

            </table>
            <Signature />
        </div>
    )
})