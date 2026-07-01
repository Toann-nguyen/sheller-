import classNames from "classnames";
import { useCreatePackingRequirementsgWarehousesContext, useWarehosuePrintBillContext } from "core-modules";
import { observer } from "mobx-react";
import moment from "moment";
import { useTranslation } from "react-i18next";
import { Signature } from "./signature";

export const ProductOfReqPackTable = observer(() => {
    const [t, i18n, ready] = useTranslation("warehouse-print-modal");
    const { data } = useCreatePackingRequirementsgWarehousesContext()

    const { dataPrint } = useWarehosuePrintBillContext();
    return (
        <div className="w-full space-y-4 px-8">
            <div className="w-full justify-start flex flex-row">
                <div className="w-2/3 space-y-1">
                    <span className="font-medium">{t("info_transfer")}: </span>
                    <div className="w-1/2 flex space-x-[20px]">
                        <div className="flex flex-col space-y-1 ">

                            <span className="font-medium text-lxs text-gray-900">{t('created_at')}:</span>

                            <span className="font-medium text-lxs text-gray-900 w-full">{t('req_by')}:</span>

                            <span className="font-medium text-lxs text-gray-900">{t('created_by')}:</span>

                            <span className="font-medium text-lxs text-gray-900">{t('warehouse_pack')}:</span>

                            <span className="font-medium text-lxs text-gray-900">{t('packing_due_date')}:</span>


                        </div>
                        <div className="w-1/2 flex flex-col space-y-1 items-start">
                            <span className="text-lxs text-gray-900">{moment(data?.created_at).format('DD/MM/YYYY')}</span>

                            <span className="text-lxs text-gray-900 ">{data?.request_by?.fullname}</span>

                            <span className="text-lxs text-gray-900">{data?.created_by?.fullname}</span>

                            <span className="text-lxs text-gray-900">
                                <span className="text-lxs text-gray-900">{ data.warehouse?.name && data.warehouse?.name}</span>
                            </span>
                            <span className=" text-lxs text-gray-900">{moment(data?.packing_due_date).format('DD/MM/YYYY')}</span>
                        </div>
                    </div>
                </div>

            </div>
            <table className="w-full ">
                <thead >
                    <tr>
                        <td className="p-0">
                            <div className={classNames("w-full h-[38px] flex flex-row items-center justify-between border-[1px] border-gray-400",
                                { 'border-r-[0px]': !dataPrint.is_money }
                            )}>
                                <div className="w-8 h-full flex justify-center items-center border-r border-gray-400">
                                    <span className="text-lxs text-black font-medium">STT</span>
                                </div>
                                <div className="w-1/2 h-full flex flex-col justify-center items-start px-[6px] border-r border-gray-400">
                                    <span className="text-lxs text-black font-medium">{t('combo')}/{t('new_product')}</span>
                                </div>
                                <div className="flex-[3] flex flex-row h-full">
                                    <div className="flex-1 h-full flex justify-center items-center border-r border-gray-400">
                                        <span className="text-lxs text-black font-medium">{t('quantity')}</span>
                                    </div>
                                    <div className="flex-1 h-full flex justify-center items-center ">
                                        <span className="text-lxs text-black font-medium">{t('unit')}</span>
                                    </div>
                                </div>
                            </div>
                        </td>
                    </tr>

                </thead>
                <tbody className="w-full">
                    <tr>
                        <td className="p-0">
                            <div className="w-full">
                                {data?.items?.map((item, index) =>
                                    <div key={index} className={classNames("w-full h-full break-inside-avoid flex flex-row justify-between border-[1px] border-t-[0px] border-gray-400",
                                        { 'border-r-[0px]': !dataPrint.is_money }
                                    )}>
                                        <div className="w-8 py-[6px] flex justify-center border-r border-gray-400">
                                            <span className="text-lxs text-black">{index + 1}</span>
                                        </div>
                                        <div className="w-1/2 py-[6px] flex flex-col justify-center items-start px-[6px] border-r border-gray-400">
                                            <span className="text-lxs text-black">{item?.name}</span>
                                            <span className="text-lsm">SKU: {item?.sku}</span>
                                            <span className="text-lsm">Barcode: {item?.barcode}</span>
                                        </div>

                                        <div className="flex-[3] flex flex-col">
                                            {item.request_qty.map((unit, index) => (
                                                <div className={classNames("flex flex-row w-full h-full",
                                                    { "border-b border-gray-400": index !== item.request_qty.length - 1 }
                                                )}>
                                                    <div className="flex-1 py-[6px] flex justify-center items-center border-r border-gray-400">
                                                        <span className="text-lxs text-black">{unit.qty}</span>
                                                    </div>
                                                    <div className="flex-1 py-[6px] flex justify-center items-center">
                                                        <span className="text-lxs text-black px-1">{unit.counting_unit_name}</span>
                                                    </div>

                                                </div>
                                            ))}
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