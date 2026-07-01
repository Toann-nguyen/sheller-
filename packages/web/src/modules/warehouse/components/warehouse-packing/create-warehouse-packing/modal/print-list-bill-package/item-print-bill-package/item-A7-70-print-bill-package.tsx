import { InfoCompanyStatic } from "core-assets";
import { useCreatePackingWarehousesContext, useCreatePrintListBillPackageModalContext } from "core-modules";
import { PackingPackageModel } from "core-server";
import { observer } from "mobx-react";
import moment from "moment";
import QRCode from "qrcode.react";
import Barcode from "react-barcode";
import { useTranslation } from "react-i18next";
interface IProps {
    item?: PackingPackageModel;
}

export const ItemPrintA770BillPackage = observer(({ item, }: IProps) => {
    const [t, i18n, ready] = useTranslation('warehouse-packing', { keyPrefix: 'print_list_bill_package_modal' });
    const { data } = useCreatePackingWarehousesContext();
    const { dataCreate } = useCreatePrintListBillPackageModalContext();
    let order = data.order_selected.find(x => x.id === item?.order_id);
    return (
        <div className=' max-w-2/3 h-full flex justify-center bg-gray-100 rounded-sm'>
            <div className='w-[264px] h-[400px] bg-white rounded-sm py-2.5 px-1.5'>
                <div className=' relative w-[251px] h-[380px] border border-gray-700 rounded-sm'>
                    <div className=' flex border-dashed border-b  border-gray-900'>
                        {!dataCreate.display_logo ?
                            <div className='w-full h-[63px] flex justify-center items-center'>
                                <Barcode value={item?.code!} width={1.1} height={30} displayValue={true} marginLeft={0} fontSize={10} />
                            </div> :
                            <div className="flex h-[63px] ">
                                <div className='w-1/3 items-center flex justify-center text-gray-900 text-center'>
                                    <div>
                                        <span className=' text-xl font-bold'>{t("ores")}</span>
                                        <span className=' text-[5px] block font-medium'>{t("text")}</span>
                                    </div>
                                </div>
                                <div className='w-2/3 flex justify-end items-end'>
                                    <Barcode value={item?.code!} width={1.1} height={30} displayValue={true} marginLeft={0} fontSize={10} />
                                </div>
                            </div>
                        }
                    </div>

                    {dataCreate.display_sender ?
                        <div className="flex w-full  px-2 py-1 text-lsm  h-[113px]">
                            <div className='w-1/2 text-gray-900 block'>
                                <span>{t("person_send")}</span>
                                <span className='font-bold block'>{InfoCompanyStatic?.name}</span>
                                <span className='block'>{InfoCompanyStatic.address}</span>
                                <span className='block'>{t("sdt")} {InfoCompanyStatic.phone}</span>
                            </div>
                            <div className='w-1/2 '>
                                <div className='flex justify-betbeen w-full'><span className='w-1/2'> {t("receiver")}</span> </div>
                                <span className='font-bold block'>{order?.buyer_name}</span>
                                <span className='block'>{order?.buyer_address}</span>
                                <span className='block'>{t("sdt")} {order?.buyer_phone_number}</span>
                            </div>
                        </div>
                        :
                        <div className="flex w-full  px-2 py-1 text-lsm h-[113px]">
                            <div className='w-full '>
                                <div className='flex justify-betbeen w-full'><span className='w-1/2'> {t("receiver")}</span>   </div>
                                <span className='font-bold block'>{order?.buyer_name}</span>
                                <span className='block'>{order?.buyer_address}</span>
                                <span className='block'>{t("sdt")} {order?.buyer_phone_number}</span>
                            </div>
                        </div>}
                    {dataCreate.display_created_at || dataCreate.display_qr ? (
                        <div className="border-dashed border-t border-gray-900"></div>
                    ) : null}
                    <div className='flex w-full text-lsm justify-center items-center py-2.5 '>
                        {dataCreate.display_qr && <div className=' w-full h-[82px] p-2  flex justify-center items-center'>
                            <QRCode value={item?.code!} renderAs="canvas" size={80} style={{ padding: 6 }} />
                        </div>}
                        {dataCreate.display_created_at && <div className='w-full h-[82px] px-2 py-2 flex justify-center items-center'>
                            <div>
                                <span className="font-medium">{t("created_at")}</span>
                                <div className="font-bold text-llg  text-center">
                                    <div> {moment(order?.created_at).format('DD-MM-YYYY')}</div>
                                    {moment(order?.created_at).format('HH:mm')}
                                </div>
                            </div>
                        </div>}
                    </div>
                    <div className="absolute inset-x-0 bottom-[76px]">
                        <div className="flex justify-between px-1 py-1 text-lsm border-dashed border-t border-gray-900 ">
                            <span className="font-medium" >{t("code_order")}:<span className="font-bold"> {order?.code} </span> </span>
                            {dataCreate.display_mass &&
                                <span>{Math.round(parseFloat(item?.config?.weight as string) || 0)}g</span>
                            }
                        </div>
                    </div>
                    <div className="absolute inset-x-0 bottom-0">
                        <div className="flex w-full text-lsm border-t border-gray-900 h-[80px]">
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
        </div>
    )
})