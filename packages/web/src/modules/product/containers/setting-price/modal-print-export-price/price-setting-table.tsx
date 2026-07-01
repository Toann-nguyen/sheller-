import { currencyFormat } from "core-common";
import { PrintPriceSettingTableType } from "core-model";
import { useWarehosuePrintBillContext } from "core-modules";
import { observer } from "mobx-react";
import Barcode from "react-barcode";
import { useTranslation } from "react-i18next";

interface IProps {
    data: PrintPriceSettingTableType[]
}

export const PriceSettingTable = observer(({ data }: IProps) => {
    const { dataPrint } = useWarehosuePrintBillContext()
    const [t, i18n, ready] = useTranslation('product', { keyPrefix: 'print_export_price' });

    return (
        <div className="w-full px-4 py-[20px] flex flex-col space-y-[10px]">
            <span className="font-medium text-llg text-gray-900">{t('products')}:</span>

            <table className="w-full">
                <thead >
                    <tr>
                        <td>
                            <div className="h-[35px] flex flex-row border border-gray-200 bg-gray-50">
                                <div className="w-[100px] flex-none flex items-center px-4 border-r border-gray-200">
                                    <span className="font-medium text-lxs text-gray-900">{t('product')}</span>
                                </div>
                                <div className="w-[100px] flex-none flex items-center px-4 border-r border-gray-200">
                                    <span className="font-medium text-lxs text-gray-900">{t('attribute')}</span>
                                </div>
                                <div className="flex-1 flex justify-center items-center border-r border-gray-200">
                                    <span className="font-medium text-lxs text-gray-900">{t('unit')}</span>
                                </div>
                                <div className="flex-1 flex justify-center items-center border-r border-gray-200">
                                    <span className="font-medium text-lxs text-gray-900">{t('sku')}</span>
                                </div>
                                <div className="w-[150px] flex-none flex justify-center items-center border-r border-gray-200">
                                    <span className="font-medium text-lxs text-gray-900">{t('barcode')}</span>
                                </div>
                                <div className="flex-1 flex justify-center items-center border-r border-gray-200">
                                    <span className="font-medium text-lxs text-gray-900">{t('import_price')}</span>
                                </div>
                                <div className="flex-1 flex justify-center items-center">
                                    <span className="font-medium text-lxs text-gray-900">{t('price')}</span>
                                </div>
                            </div>
                        </td>
                    </tr>

                </thead>
                <tbody className="w-full">
                    <tr>
                        <td>
                            <div className="w-full">
                                {data?.map((item, index) =>
                                    <div key={index} className="w-full break-inside-avoid">
                                        <div className="flex flex-row border border-t-[0px] border-gray-200">
                                            <div className="w-[100px] flex-none flex items-center px-4 py-[10px] border-r border-gray-200">
                                                <span className="text-lsm text-gray-900">{item.productName}</span>
                                            </div>
                                            <div className="w-[100px] flex-none flex flex-col items-start justify-center px-4 py-[10px] border-r border-gray-200">
                                                <span className="text-lsm text-gray-900">{item.atributeName}</span>
                                            </div>
                                            <div className="flex-1 flex flex-col justify-center items-center py-[10px] border-r border-gray-200">
                                                {item.unit?.map((unit, i) => (
                                                    <span className="text-lsm text-gray-900">{unit}</span>
                                                ))}
                                            </div>
                                            <div className="flex-1 flex justify-center items-center py-[10px] border-r border-gray-200">
                                                <span className="text-lsm text-gray-900">{item.sku}</span>
                                            </div>
                                            <div className="w-[150px] flex-none flex flex-col justify-center items-start py-[10px] border-r border-gray-200">
                                                {item.barcode && <Barcode value={item.barcode} width={0.85} height={35} displayValue={false} marginLeft={0} />}
                                                <span className='text-lsm text-gray-900 pl-[10px]'>{item.barcode}</span>
                                            </div>
                                            <div className="flex-1 flex justify-center items-center py-[10px] border-r border-gray-200">
                                                <span className="text-lsm text-gray-900">{currencyFormat(item.importPrice)}</span>
                                            </div>
                                            <div className="flex-1 flex justify-center items-center py-[10px]">
                                                <span className="text-lsm text-gray-900">{currencyFormat(item.sellerPrice)}</span>
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </td>
                    </tr>

                </tbody>
            </table>
        </div>
    )
})
