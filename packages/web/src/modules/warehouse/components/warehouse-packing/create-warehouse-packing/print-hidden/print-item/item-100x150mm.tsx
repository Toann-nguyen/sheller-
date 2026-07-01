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

export const Item100x150mm = observer(({ item }: IProps) => {
    const [t, i18n, ready] = useTranslation('warehouse-packing', { keyPrefix: 'print_list_bill_package_modal' });
    const { data } = useCreatePackingWarehousesContext();
    const { dataCreate } = useCreatePrintListBillPackageModalContext();
    let order = data.order_selected.find(x => x.id === item?.order_id);
    // 25 30 20 10
    return (
        <div className='w-full h-full flex justify-center rounded-sm aspect-[100/150]'>
            <div className=' w-full h-full bg-white p-3 rounded-sm' >
                <div className='relative w-full h-full border border-gray-700 rounded-sm '>
                    {/* header 25 */}
                    <div className='w-full  flex border-dashed border-b  border-gray-900'>
                        {dataCreate.display_logo ?
                            (
                                <div className="h-[25%] flex justify-between p-1">
                                    <div className='w-1/2 text-gray-900 text-center'>
                                        <span className='text-[20px]  font-bold'>{t("ores")}</span>
                                        <span className=' text-lsm block font-medium '>{t("text")}</span>
                                    </div>
                                    <div className='w-1/2 flex justify-center items-center'>
                                        <Barcode format="CODE128" value={item?.code!} width={1.1} displayValue={true} fontSize={10} height={33} margin={0} marginLeft={14} marginRight={14} background="transparent" />
                                    </div>
                                </div>
                            )
                            :
                            <div className='w-full flex justify-center items-center h-[25%] p-1 '>
                                <Barcode format="CODE128" value={item?.code!} width={1.1} displayValue={true} fontSize={10} height={33} margin={0} marginLeft={14} marginRight={14} background="transparent" />
                            </div>
                        }
                    </div>
                    {/* info 25 */}
                    <div className='h-[25%] flex w-full  border-dashed border-b border-gray-900  px-2 py-1 text-lsm '>
                        {dataCreate.display_sender ?
                            <>
                                <div className='w-1/2 text-gray-900 block'>
                                    <span>{t("person_send")}</span>
                                    <span className='font-bold block'>{InfoCompanyStatic?.name}</span>
                                    <span className='block'>{InfoCompanyStatic.address}</span>
                                    <span className='block'>{t("sdt")} {InfoCompanyStatic.phone}</span>
                                </div>
                                <div className='w-1/2'>
                                    <div className='flex justify-betbeen w-full'>
                                        <span className='w-1/3'> {t("receiver")}</span>
                                    </div>
                                    <span className='font-bold block'>{order?.buyer_name}</span>
                                    <span className='block'>{order?.buyer_address}</span>
                                    <span className='block'>{t("sdt")} {order?.buyer_phone_number}</span>
                                </div>
                            </>
                            :
                            <div className='w-full '>
                                <div className='flex justify-betbeen w-full'>
                                    <span className='w-1/3'> {t("receiver")}</span>
                                </div>
                                <span className='font-bold block'>{order?.buyer_name}</span>
                                <span className='block'>{order?.buyer_address}</span>
                                <span className='block'>{t("sdt")} {order?.buyer_phone_number}</span>
                            </div>}
                    </div>
                    {/* product 40 */}
                    <div className='flex w-full text-lsm h-[40%]'>
                        <div className='w-2/3 border-dashed  px-2 '>
                            <span className='font-bold'>{t("content_order")} {item?.products ? item?.products.length : 0} {t(")")}</span>
                            {item?.products && item?.products.map((product, index) => (
                                <span key={index} className='block'>{index + 1}. {product.name}.{t("sl")}  {product.qty_in_pack && product.qty_in_pack.map(temp => <span> {temp.qty} {temp.counting_unit_name}</span>)}</span>
                            ))}
                        </div>
                        <div className='w-1/3 flex flex-col'>
                            {dataCreate.display_qr &&
                                <div className='flex-1 px-2 flex justify-center items-center  border-l border-dashed border-gray-900'>
                                    <QRCode value={item?.code!} renderAs="canvas" size={70} style={{ padding: 6 }} />
                                </div>
                            }
                            {dataCreate.display_qr && dataCreate.display_created_at &&
                                <div className='flex justify-center items-center border-b border-dashed border-gray-900'></div>
                            }
                            {dataCreate.display_created_at &&
                                <div className='flex-1 px-2 flex justify-center items-center border-l border-dashed  border-gray-900'>
                                    <div>
                                        <span className="font-medium">{t("created_at")}</span>
                                        <div className="font-bold text-llg  text-center">
                                            <div> {moment(order?.created_at).format('DD-MM-YYYY')}</div>
                                            {moment(order?.created_at).format('HH:mm')}
                                        </div>
                                    </div>
                                </div>
                            }
                        </div>
                    </div>
                    {/* mass 5 */}
                    <div className="h-[5%] px-2 py-1.5 flex justify-between text-lsm border-dashed border-t border-gray-900 ">
                        <span className="font-medium" >{t("code_order")}:<span className="font-bold"> {order?.code} </span> </span>
                        <span>{item?.config?.weight ? Math.round(parseFloat(item?.config?.weight as string)) : 0}g</span>
                    </div>
                    {/* signature 15 */}
                    <div className=" flex w-full h-[20%] text-lsm border-t border-gray-900 ">
                        <div className="w-1/2 text-center ">
                            <span className="font-bold">{t("closer_signature")}</span>
                        </div>
                        <div className="w-1/2 border-l  border-gray-900 text-center">
                            <span className="font-bold"> {t("checked_signature")}</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
})