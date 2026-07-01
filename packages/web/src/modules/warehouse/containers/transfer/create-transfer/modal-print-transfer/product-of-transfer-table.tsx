import classNames from "classnames";
import { useCreateTrasferContext, useWarehosuePrintBillContext } from "core-modules";
import { observer } from "mobx-react";
import moment from "moment";
import { useTranslation } from "react-i18next";
import { ItemPackage } from "./item-package";
import { ItemProduct } from "./item-product";
import { Signature } from "./signature";



export const ProductOfTransferTable = observer(() => {
    const [t, i18n, ready] = useTranslation("warehouse-print-modal");
    const { data } = useCreateTrasferContext();
    const { dataPrint } = useWarehosuePrintBillContext();
    return (
        <div className="w-full space-y-4 px-8">
            <div className="w-full justify-start flex flex-row">
                <div className="w-2/3 space-y-1">
                    <span className="font-medium">{t("info_transfer")}: </span>
                    <div className="w-1/2 flex space-x-[20px]">
                        <div className="flex flex-col space-y-1 ">
                            {dataPrint.is_created_at &&
                                <span className="font-medium text-lxs text-gray-900">{t('created_at')}:</span>
                            }
                            {dataPrint.is_created_by &&
                                <span className="font-medium text-lxs text-gray-900">{t('created_by')}:</span>
                            }
                            {dataPrint.is_export_date &&
                                <span className="font-medium text-lxs text-gray-900">{t('transfer_warehouse')}:</span>
                            }
                            {dataPrint.is_reference &&
                                <span className="font-medium text-lxs text-gray-900">{t('inventory_management')}:</span>
                            }
                            {dataPrint.is_bill_note &&
                                <span className="font-medium text-lxs text-gray-900">{t('delivery_date')}:</span>
                            }

                        </div>
                        <div className="w-1/2 flex flex-col space-y-1 items-start">
                            {dataPrint.is_created_at &&
                                <span className="text-lxs text-gray-900">{moment(data?.created_at).format('DD/MM/YYYY')}</span>
                            }
                            {dataPrint.is_created_by &&
                                <span className="text-lxs text-gray-900">{data?.created_by?.fullname}</span>
                            }
                            {dataPrint.is_export_date &&
                                <span className="text-lxs text-gray-900">
                                    <span className="text-lxs text-gray-900">{data.from_warehouse?.name}</span>
                                </span>
                            }
                            {dataPrint.is_reference &&
                                <span className="font-medium text-lxs text-gray-900">{data?.storekeeper?.fullname}</span>
                            }
                            {dataPrint.is_bill_note &&
                                <span className="font-medium text-lxs text-gray-900 w-[300px]">{data.transfer_date}</span>
                            }
                        </div>
                    </div>
                </div>
                <div className="w-1/2 space-y-1">
                    <span className="font-medium">{t("info_receiver")}: </span>
                    <div className="w-1/2 flex space-x-[20px]">
                        <div className=" flex flex-col space-y-1 ">
                            {dataPrint.is_receive_in_advance &&
                                <span className="w-full font-medium text-lxs text-gray-900">{t('warehouse_receiver')}:</span>
                            }
                            {dataPrint.is_receiver &&
                                <span className=" font-medium text-lxs text-gray-900 w-[70px]">{t('receiver')}:</span>
                            }
                        </div>
                        <div className="w-1/2 flex flex-col space-y-1">
                            {dataPrint.is_receive_in_advance &&
                                <span className="text-lxs text-gray-900">{data.to_warehouse?.name} </span>
                            }
                            {dataPrint.is_receiver &&
                                <span className="text-lxs text-gray-900 w-[200px] ">{data?.receive_by?.fullname}</span>
                            }
                        </div>
                    </div>

                </div>

            </div>
            { }
            <table className="w-full p-0 ">
                <thead >
                    <tr>
                        <td className="p-0">
                            {data.reason_type === 1 ? <div className={classNames("w-full h-[38px] flex flex-row items-center justify-between border-[1px] border-gray-400",
                                { 'border-r-[0px]': !dataPrint.is_money }
                            )}>
                                <div className="w-8 h-full flex justify-center items-center border-r border-gray-400">
                                    <span className="text-lxs text-black">STT</span>
                                </div>
                                <div className="w-1/2 h-full flex flex-col justify-center items-start px-[6px] border-r border-gray-400">
                                    <span className="text-lxs text-black">{t('product')}</span>
                                </div>
                                <div className="flex-[3] flex flex-row h-full">
                                    <div className="flex-1 h-full flex justify-center items-center border-r border-gray-400">
                                        <span className="text-lxs text-black">{t('quantity')}</span>
                                    </div>
                                    <div className="flex-1 h-full flex justify-center items-center ">
                                        <span className="text-lxs text-black">{t('unit')}</span>
                                    </div>
                                </div>
                            </div> :
                                <div className={classNames("w-full h-[38px] flex flex-row items-center justify-between border-[1px] border-gray-400",
                                    { 'border-r-[0px]': !dataPrint.is_money }
                                )}>
                                    <div className="w-8 h-full flex justify-center items-center border-r border-gray-400">
                                        <span className="text-lxs text-black">STT</span>
                                    </div>
                                    <div className="w-1/2 h-full flex flex-col justify-center items-start px-[6px] border-r border-gray-400">
                                        <span className="text-lxs text-black">{t('packages')}</span>
                                    </div>
                                    <div className="flex-[3] flex flex-row h-full">
                                        <div className="flex-1 h-full flex justify-center items-center border-r border-gray-400">
                                            <span className="text-lxs text-black">{t('step')} (mm )</span>
                                        </div>
                                        <div className="flex-1 h-full flex justify-center items-center ">
                                            <span className="text-lxs text-black">{t('mass')}(g) </span>
                                        </div>
                                    </div>
                                </div>}

                        </td>
                    </tr>

                </thead>
                <tbody className="w-full">
                    <tr>
                        <td className="p-0">
                            <div className="w-full">
                                {data.reason_type === 1 ?
                                    data?.items?.map((item, index) =>
                                        <ItemProduct key={index} item={item} index={index} />) :
                                    data?.packages?.map((item, index) =>
                                        <ItemPackage key={index} item={item} index={index} />)}
                            </div>
                        </td>
                    </tr>
                </tbody>
            </table>
            <Signature />
        </div>
    )
})