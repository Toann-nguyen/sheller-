import { InfoCompanyStatic } from "core-assets";
import { useCreatePackingWarehousesContext, useCreatePrintListBillPackageModalContext } from "core-modules";
import { PackingPackageModel } from "core-server";
import { observer } from "mobx-react";
import moment from "moment";
import QRCode from 'qrcode.react';
import Barcode from "react-barcode";
import { useTranslation } from "react-i18next";
interface IProps {
    item?: PackingPackageModel;
}

export const ItemPrintA775BillPackage = observer(({ item }: IProps) => {
    const [t, i18n, ready] = useTranslation('warehouse-packing', { keyPrefix: 'print_list_bill_package_modal' });
    const { data } = useCreatePackingWarehousesContext();
    const { dataCreate } = useCreatePrintListBillPackageModalContext();
    let order = data.order_selected.find(x => x.id === item?.order_id);

    return (
        <div className=' max-w-2/3 h-full flex justify-center bg-gray-100 rounded-sm '>
            <div className='w-[283px]  h-[400px] bg-white  rounded-sm p-3'>
                <div className=' border border-gray-700 rounded-sm'>
                    <div className=' flex border-dashed border-b  border-gray-900'>
                        <div className="flex h-[63px] w-full items-center flex-row justify-center">
                            {dataCreate.display_logo &&
                                <div className="w-1/3 justify-center flex flex-col">
                                    <span className=' w-full text-center text-xl font-bold'>{t("ores")}</span>
                                    <span className=' text-[5.5px] block font-medium'>{t("text")}</span>
                                </div>
                            }
                            <div className=''>
                                <Barcode value={item?.code!} width={1} height={30} displayValue={true} marginLeft={0} fontSize={10} />
                            </div>
                        </div>
                    </div>
                    <div className="flex  w-full  px-2 py-1 text-lsm  h-[95px]">
                        {dataCreate.display_sender &&
                            <div className='w-1/2 flex text-gray-900 flex-col text-lsm'>
                                <span>{t("person_send")}</span>
                                <span className='font-semibold '>{InfoCompanyStatic?.name}</span>
                                <span className=''>{InfoCompanyStatic.address}</span>
                                <span className=''>{t("sdt")} {InfoCompanyStatic.phone}</span>
                            </div>
                        }
                        <div className='w-1/2 text-lsm'>
                            <span> {t("receiver")}</span>
                            <span className='font-bold block'>{order?.buyer_name}</span>
                            <span className='block'>{order?.buyer_address}</span>
                            <span className='block'>{t("sdt")} {order?.buyer_phone_number}</span>
                        </div>
                    </div>
                    {(dataCreate.display_created_at || dataCreate.display_qr) && (
                        <div className="border-dashed border-t border-gray-900"></div>
                    )}
                    <div className='flex w-full text-lsm justify-center h-[100px]'>
                        {dataCreate.display_qr &&
                            <div className="w-1/2 flex items-center justify-center">
                                <QRCode value={item?.code!} renderAs="canvas" size={80} style={{ padding: 6 }} />
                            </div>
                        }
                        {dataCreate.display_created_at &&
                            <div className='w-1/2  px-3.5 flex flex-col justify-center items-center'>
                                <span className="font-medium text-sm text-start w-full">{t("created_at")}</span>
                                <div className="font-bold text-llg  text-center">
                                    <div> {moment(order?.created_at).format('DD-MM-YYYY HH:mm')}</div>
                                </div>
                            </div>}
                    </div>

                    <div className="">
                        <div className="flex justify-between p-1 text-lsm border-dashed border-t border-gray-900 ">
                            <span className="font-medium" >{t("code_order")}:<span className="font-bold"> {order?.code} </span> </span>
                            {dataCreate.display_mass &&
                                <span>{Math.round(parseFloat(item?.config?.weight as string) || 0)}g</span>
                            }
                        </div>
                    </div>
                    <div>
                        <div className="flex w-full text-lsm border-t border-gray-900 h-[88px]">
                            <div className="w-1/2 text-center ">
                                <span className="font-bold">{t("closer_signature")}</span>
                            </div>
                            <div className=" w-1/2 border-l  border-gray-900 text-center">
                                <span className="font-bold"> {t("checked_signature")}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div >
    )
})