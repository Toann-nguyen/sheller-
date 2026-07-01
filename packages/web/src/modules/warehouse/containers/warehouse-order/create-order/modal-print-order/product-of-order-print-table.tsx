import classNames from "classnames";
import { convertToInt, currencyFormat } from "core-common";
import { useCreateOrderWarehouseContext, useWarehosuePrintBillContext } from "core-modules";
import { observer } from "mobx-react";
import moment from "moment";
import { useTranslation } from "react-i18next";
import { Signature } from "./signature";



export const ProductOfOrderTable = observer(() => {
    const [t, i18n, ready] = useTranslation("warehouse-print-modal");
    const { data } = useCreateOrderWarehouseContext();
    const { dataPrint } = useWarehosuePrintBillContext()
    return (
        <div className="w-full space-y-4 px-8">
            <div className="w-full flex flex-row">
                <div className="flex-1 flex flex-col items-start space-y-[6px]">
                    {dataPrint.is_warehouse &&
                        <>
                            <span className='text-lxs text-gray-500'>{t('warehouse')}:</span>
                            <div className="flex flex-col items-start space-y-[2px]">
                                <span className="font-medium text-lxs text-gray-900">{data?.warehouse?.name}</span>
                            </div>
                        </>
                    }
                </div>
                <div className="flex-1 flex flex-row jsutify-end space-x-[20px]">
                    <div className="w-1/2 flex flex-col space-y-1 items-end">
                        {dataPrint.is_created_at &&
                            <span className="font-medium text-lxs text-gray-900">{t('created_at')}:</span>
                        }
                        {dataPrint.is_created_by &&
                            <span className="font-medium text-lxs text-gray-900">{t('created_by')}:</span>
                        }
                        {dataPrint.is_imported_at &&
                            <span className="font-medium text-lxs text-gray-900">{t('imported_at')}:</span>
                        }
                    </div>
                    <div className="w-1/2 flex flex-col space-y-1 items-start">
                        {dataPrint.is_created_at &&
                            <span className="text-lxs text-gray-900">{moment(data?.created_at).format('DD/MM/YYYY')}</span>
                        }
                        {dataPrint.is_created_by &&
                            <span className="text-lxs text-gray-900">{data?.created_by?.fullname}</span>
                        }
                        {dataPrint.is_imported_at &&
                            <span className="text-lxs text-gray-900">{moment(data?.imported_at).format('DD/MM/YYYY')}</span>
                        }
                    </div>
                </div>
            </div>
            <table className="w-full ">
                <thead >
                    <tr>
                        <td>
                            <div className={classNames("w-full h-[38px] flex flex-row items-center justify-between border-[1px] border-gray-400",
                                { 'border-r-[0px]': !dataPrint.is_money }
                            )}>
                                <div className="w-8 h-full flex justify-center items-center border-r border-gray-400">
                                    <span className="text-lxs text-black">STT</span>
                                </div>
                                <div className="w-1/4 h-full flex flex-col justify-center items-start px-[6px] border-r border-gray-400">
                                    <span className="text-lxs text-black">{t('product')}</span>
                                </div>
                                {dataPrint.is_vendor &&
                                    <div className="flex-1 h-full flex justify-center items-center border-r border-gray-400">
                                        <span className="text-lxs text-black">{t('vendor')}</span>
                                    </div>
                                }
                                <div className="flex-[3] flex flex-row h-full">
                                    <div className="flex-1 h-full flex justify-center items-center border-r border-gray-400">
                                        <span className="text-lxs text-black">{t('quantity')}</span>
                                    </div>
                                    <div className="flex-1 h-full flex justify-center items-center border-r border-gray-400">
                                        <span className="text-lxs text-black">{t('unit')}</span>
                                    </div>
                                    {dataPrint.is_price &&
                                        <div className="flex-1 h-full flex justify-center items-center border-r border-gray-400">
                                            <span className="text-lxs text-black">{t('price')}</span>
                                        </div>
                                    }
                                </div>
                                {dataPrint.is_tax &&
                                    <div className="flex-1 h-full flex justify-center items-center border-r border-gray-400">
                                        <span className="text-lxs text-black">{t('tax')}</span>
                                    </div>
                                }
                                {dataPrint.is_money &&
                                    <div className="flex-1 h-full flex justify-center items-center">
                                        <span className="text-lxs text-black">{t('money')}</span>
                                    </div>
                                }
                            </div>
                        </td>
                    </tr>

                </thead>
                <tbody className="w-full">
                    <tr>
                        <td>
                            <div className="w-full">
                                {data?.products?.map((item, index) =>
                                    <div key={index} className={classNames("w-full h-full break-inside-avoid flex flex-row justify-between border-[1px] border-t-[0px] border-gray-400",
                                        { 'border-r-[0px]': !dataPrint.is_money }
                                    )}>
                                        <div className="w-8 py-[6px] flex justify-center border-r border-gray-400">
                                            <span className="text-lxs text-black">{index + 1}</span>
                                        </div>
                                        <div className="w-1/4 py-[6px] flex flex-col justify-center items-start px-[6px] border-r border-gray-400">
                                            <span className="text-lxs text-black">{item?.name}</span>
                                            <span className="text-lsm">SKU: {item?.sku}</span>
                                            <span className="text-lsm">Barcode: {item?.barcode}</span>
                                        </div>
                                        {dataPrint.is_vendor &&
                                            <div className="flex-1 py-[6px] flex justify-center items-center  border-r border-gray-400">
                                                <span className="text-lxs text-black px-1">{item?.vendors?.name}</span>
                                            </div>
                                        }
                                        <div className="flex-[3] flex flex-col">
                                            {item.unit.map((unit, index) => (
                                                <div className={classNames("flex flex-row w-full h-full",
                                                    { "border-b border-gray-400": index !== item.unit.length - 1 }
                                                )}>
                                                    <div className="flex-1 py-[6px] flex justify-center items-center border-r border-gray-400">
                                                        <span className="text-lxs text-black">{unit.expected_qty}</span>
                                                    </div>
                                                    <div className="flex-1 py-[6px] flex justify-center items-center border-r border-gray-400">
                                                        <span className="text-lxs text-black px-1">{unit.counting_unit?.name}</span>
                                                    </div>
                                                    {dataPrint.is_price &&
                                                        <div className="flex-1 py-[6px] flex justify-center items-center border-r border-gray-400">
                                                            <span className="text-lxs text-black px-1">{currencyFormat((convertToInt(unit.import_price, "")))}</span>
                                                        </div>
                                                    }
                                                </div>
                                            ))}
                                        </div>
                                        {dataPrint.is_tax &&
                                            <div className="flex-1 py-[6px] flex justify-center items-center border-r border-gray-400">
                                                <span className="text-lxs text-black px-1">{currencyFormat(Math.round(item?.total_taxe_value))}</span>
                                            </div>
                                        }
                                        {dataPrint.is_money &&
                                            <div className="flex-1 py-[6px] flex justify-center items-center">
                                                <span className="text-lxs text-black px-1">{currencyFormat(item?.total_unit)}</span>
                                            </div>
                                        }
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