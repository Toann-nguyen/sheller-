import classNames from "classnames";
import { REFERENCE_TYPE } from "core-model";
import { useCreateExportWarehousesContext, useWarehosuePrintBillContext } from "core-modules";
import { EXPORT_TYPE, ExtenSaleOrderItem, ICountingUnit, ProductExportExtends } from "core-server";
import { useCoreStores } from "core-store";
import { observer } from "mobx-react";
import moment from "moment";
import { useTranslation } from "react-i18next";
import { Signature } from "./signature";
interface Iprops {
    onCloseModal?: (value: boolean) => void
}

export const PrintTemplateExportForPacking = observer((porps: Iprops) => {
    const [t, i18n, ready] = useTranslation("warehouse-print-modal");
    const [tCreate] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });
    const { data } = useCreateExportWarehousesContext();
    const { dataPrint } = useWarehosuePrintBillContext();
    const { sessionStore } = useCoreStores()

    let dataView: any[] = []

    if (data.type === EXPORT_TYPE.PACKING && data.reference_type.includes(REFERENCE_TYPE.REFERENCE_TYPE_ORDER)) {
        dataView = data.dataToPrintSaleItem
    }

    if (data.type === EXPORT_TYPE.PACKING && data.reference_type.includes(REFERENCE_TYPE.REFERENCE_TYPE_REQUEST_PACKING)) {
        dataView = data.dataToPrintProductInRequestPackingBill
    }

    if (data.type === EXPORT_TYPE.PACKING && data.reference_type.includes(REFERENCE_TYPE.REFERENCE_TYPE_PACKING)) {
        dataView = data.dataToPrintProductInPackingBill
    }


    const getRealExportItem = (unitId: number, product: ExtenSaleOrderItem & ProductExportExtends) => {
        let quantity = 0
        if (product && product.real_qty_export && product.real_qty_export.length > 0) {
            for (let i = 0; i < product.real_qty_export.length; i++) {
                if (product.real_qty_export[i].unit?.id == unitId) {
                    quantity = product.real_qty_export[i].quantity!
                }
            }
        }
        return quantity
    }
    const getExpectExportItem = (unitId: number, product: ExtenSaleOrderItem & ProductExportExtends) => {
        let quantity = 0
        if (product && product.quantity && product.quantity.length > 0) {
            for (let i = 0; i < product.quantity.length; i++) {
                if (product.quantity[i].counting_unit_id == unitId) {
                    quantity = product.quantity[i].qty_ordered!
                }
            }
        }
        if (product && product.qty_export && product.qty_export.length > 0) {
            for (let i = 0; i < product.qty_export.length; i++) {
                if (product.qty_export[i].unit?.id == unitId) {
                    quantity = product.qty_export[i].quantity!
                }
            }
        }
        return quantity
    }

    const filterUnitUserUsing = (item: ExtenSaleOrderItem & ProductExportExtends): ICountingUnit[] => {
        let filterUnitArray: ICountingUnit[] = []
        item.counting_units?.forEach(unit => {
            let expectQuantity = getExpectExportItem(unit.id!, item)
            let realQuantity = getRealExportItem(unit.id!, item)
            if (expectQuantity > 0 || realQuantity > 0) {
                filterUnitArray.push(unit)
            }
        })
        return filterUnitArray
    }

    return (
        <div className="w-full px-8 mb-4 space-y-4">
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
                        <span className="text-xs font-medium">{tCreate('info_packing')}:</span>
                        {dataPrint.is_receiver && <div className="flex flex-row space-x-1">
                            <span className="text-xs w-[100px]">{tCreate('receiver')}:</span>
                            <span className="text-xs ">{data.packing_by?.fullname}</span>
                        </div>}
                        {dataPrint.is_receive_in_advance && <div className="flex flex-row space-x-1">
                            <span className="text-xs w-[100px]">{tCreate('packing_due_date')}:</span>
                            <span className="text-xs ">{data.packing_due_date}</span>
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
                            </div>
                        </td>
                    </tr>

                </thead>
                <tbody className="w-full">
                    <tr>
                        <td>
                            <div className="w-full">
                                {dataView?.map((item, index) =>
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
                                                    {filterUnitUserUsing(item!)?.map((el, index) => (
                                                        <div key={index} className={classNames("flex w-full h-full flex-row", { "border-b": index !== filterUnitUserUsing(item).length - 1 })}>
                                                            <div className="w-4/12 py-[6px] flex justify-center items-center  border-r border-gray-400">
                                                                <span className="text-xs text-black px-1">{getExpectExportItem(el.id!, item)}</span>
                                                            </div>
                                                            <div className="w-4/12 py-[6px] flex justify-center items-center  border-r border-gray-400">
                                                                <span className="text-xs text-black px-1">{getRealExportItem(el.id!, item!)}</span>
                                                            </div>
                                                            <div className="w-4/12 py-[6px] flex justify-center items-center border-gray-400">
                                                                <span className="text-xs text-black">{el.name}</span>
                                                            </div>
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
            <div className="flex flex-col w-full">
                <Signature />
                {data.type === EXPORT_TYPE.PACKING && data.reference_type.includes(REFERENCE_TYPE.REFERENCE_TYPE_ORDER) &&
                    <div className="w-full flex flex-col ">
                        <span className="font-medium text-xs">{tCreate("reference")} ({tCreate("order")})</span>
                        {data.orders_selected.map((el, index) => (
                            <span key={index} className="text-xs">#{el.code} - {el?.created_by_name} - {moment(el.created_at).format("DD/MM/YYYY")}</span>
                        ))}
                    </div>

                }
                {data.type === EXPORT_TYPE.PACKING && data.reference_type.includes(REFERENCE_TYPE.REFERENCE_TYPE_REQUEST_PACKING) &&
                    <div className="w-full flex flex-col ">
                        <span className="font-medium text-xs">{tCreate("reference")} ({tCreate("request_packing")})</span>
                        {data.data_request_packing.map((el, index) => (
                            <span key={index} className="text-xs">#{el.code} - {el?.created_by.fullname} - {moment(el.created_at).format("DD/MM/YYYY")}</span>
                        ))}
                    </div>

                }
                {data.type === EXPORT_TYPE.PACKING && data.reference_type.includes(REFERENCE_TYPE.REFERENCE_TYPE_PACKING) &&
                    <div className="w-full flex flex-col ">
                        <span className="font-medium text-xs">{tCreate("reference")} ({tCreate("bill_packing_warehouse")})</span>
                        {data.data_packing_bill.map((el, index) => (
                            <span key={index} className="text-xs">#{el.code} - {el?.created_by?.fullname} - {moment(el.created_at).format("DD/MM/YYYY")}</span>
                        ))}
                    </div>
                }
            </div>
        </div>
    )
})