import classNames from "classnames"
import { useCreateImportWarehousesContext } from "core-modules"
import { ICountingUnit, ProductImportExtends } from "core-server"
import { observer } from "mobx-react"
import { useTranslation } from "react-i18next"

export const TransferProductTable = observer(() => {
    const [t, i18n, ready] = useTranslation("warehouse-print-modal");
    const [tCreate] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });
    const { data } = useCreateImportWarehousesContext()
    const getRealExportItem = (unitId: number, product: ProductImportExtends) => {
        let quantity = 0
        if (product && product.real_quanity && product.real_quanity.length > 0) {
            for (let i = 0; i < product.real_quanity.length; i++) {
                if (product.real_quanity[i].unit?.id == unitId) {
                    quantity = product.real_quanity[i].quantity!
                }
            }
        }
        return quantity
    }
    const getExpectExportItem = (unitId: number, product: ProductImportExtends) => {
        let quantity = 0
        if (product && product.expected_quantity && product.expected_quantity.length > 0) {
            for (let i = 0; i < product.expected_quantity.length; i++) {
                if (product.expected_quantity[i].unit?.id == unitId) {
                    quantity = product.expected_quantity[i].quantity!
                }
            }
        }
        return quantity
    }

    const filterUnitUserUsing = (item: ProductImportExtends): ICountingUnit[] => {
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
                                    <span className="text-lsm font-medium text-gray-700">({t('need_import')})</span>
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
                            {data.getProductForPrintView?.map((item, index) =>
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
    )
})