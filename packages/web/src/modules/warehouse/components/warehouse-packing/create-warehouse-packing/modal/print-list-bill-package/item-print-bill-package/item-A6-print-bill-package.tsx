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

export const ItemA6PrintBillPackage = observer(({ item }: IProps) => {
    const [t, i18n, ready] = useTranslation('warehouse-packing', { keyPrefix: 'print_list_bill_package_modal' });
    const { data } = useCreatePackingWarehousesContext();
    const { dataCreate } = useCreatePrintListBillPackageModalContext();
    let order = data.order_selected.find(x => x.id === item?.order_id);

    return (
        <div className='max-w-2/3 flex justify-cente rounded-sm'>
            <div className=' bg-white px-[15px] py-6 rounded-sm' >
                <div className='relative w-[368px] h-[518px] border border-gray-700 rounded-sm'>
                    <div className='w-full h-[63px] flex border-dashed border-b  border-gray-900'>
                        {dataCreate.display_logo ? (<><div className='w-1/2 text-gray-900 text-center'>
                            <span className=' text-[28px] font-bold'>{t("ores")}</span>
                            <span className=' text-[8px] block font-medium mb-5'>{t("text")}</span>
                        </div>
                            <div className='w-1/2 '>
                                <Barcode value={item?.code!} width={1.2} height={29} displayValue={true} marginLeft={0} fontSize={10} />
                            </div>
                        </>) : <div className='w-full flex justify-center items-center '>
                            <Barcode value={item?.code!} width={1.2} height={29} displayValue={true} marginLeft={0} fontSize={10} />
                        </div>
                        }
                    </div>
                    <div className='flex w-full  border-dashed border-b border-gray-900  px-2 py-1 text-lsm '>
                        {dataCreate.display_sender ? <><div className='w-1/2 text-gray-900 block h-[72px]'>
                            <span>{t("person_send")}</span>
                            <span className='font-bold block'>{InfoCompanyStatic?.name}</span>
                            <span className='block'>{InfoCompanyStatic.address}</span>
                            <span className='block'>{t("sdt")} {InfoCompanyStatic.phone}</span>
                        </div>  <div className='w-1/2'>
                                <div className='flex justify-betbeen w-full'>
                                    <span className='w-1/3'> {t("receiver")}</span>
                                </div>
                                <span className='font-bold block'>{order?.buyer_name}</span>
                                <span className='block'>{order?.buyer_address}</span>
                                <span className='block'>{t("sdt")} {order?.buyer_phone_number}</span>
                            </div></> : <div className='w-full h-[72px]'>
                            <div className='flex justify-betbeen w-full'>
                                <span className='w-1/3'> {t("receiver")}</span>
                            </div>
                            <span className='font-bold block'>{order?.buyer_name}</span>
                            <span className='block'>{order?.buyer_address}</span>
                            <span className='block'>{t("sdt")} {order?.buyer_phone_number}</span>
                        </div>}
                    </div>
                    {dataCreate.display_mass ?
                        <div className='flex w-full text-lsm'>
                            <div className='w-2/3 border-dashed h-[243px] px-2 py-1'>
                                <span className='font-bold'>{t("content_order")} {item?.products ? item?.products.length : 0} {t(")")}</span>
                                {item?.products && item?.products.map((product, index) => (
                                    <span key={index} className='block'>{index + 1}. {product.name}.{t("sl")}  {product.qty_in_pack && product.qty_in_pack.map(temp => <span> {temp.qty} {temp.counting_unit_name}</span>)}</span>
                                ))}
                            </div>
                            <div className='w-1/3 flex flex-col'>
                                {dataCreate.display_qr && <div className='flex-1 px-2 flex justify-center items-center  border-l border-dashed border-gray-900'>
                                    <QRCode value={item?.code!} renderAs="canvas" size={70} style={{ padding: 6 }} />
                                </div>}
                                {dataCreate.display_qr && dataCreate.display_created_at && <div className='flex justify-center items-center border-b border-dashed border-gray-900'></div>}
                                {dataCreate.display_created_at && <div className='flex-1 px-2 flex justify-center items-center border-l border-dashed  border-gray-900'>
                                    <div>
                                        <span className="font-medium">{t("created_at")}</span>
                                        <div className="font-bold text-llg  text-center">
                                            <div> {moment(order?.created_at).format('DD-MM-YYYY')}</div>
                                            {moment(order?.created_at).format('HH:mm')}
                                        </div>
                                    </div>
                                </div>}
                            </div>
                        </div> :
                        <div className='flex w-full text-lsm'>
                            <div className='w-2/3 border-dashed h-[243px] px-2 py-1'>
                                <span className='font-bold'>{t("content_order")} {item?.products ? item?.products.length : 0} {t(")")}</span>
                                {item?.products && item?.products.map((product, index) => (
                                    <span key={index} className='block'>{index + 1}. {product.name} {t("sl")} {product.qty_in_pack && product.qty_in_pack.map(temp => <span> {temp.qty} {temp.counting_unit_name}</span>)}</span>
                                ))}

                            </div>
                            <div className='w-1/3 flex flex-col'>
                                {dataCreate.display_qr && <div className='flex-1 px-2 flex justify-center items-center  border-l border-dashed border-gray-900'>
                                    <QRCode value={item?.code!} renderAs="canvas" size={70} style={{ padding: 6 }} />
                                </div>}
                                {dataCreate.display_qr && dataCreate.display_created_at && <div className='flex justify-center items-center border-b border-dashed border-gray-900'></div>}
                                {dataCreate.display_created_at && <div className='flex-1 px-2 flex justify-center items-center border-l border-dashed  border-gray-900'>
                                    <div>
                                        <span className="font-medium">{t("created_at")}</span>
                                        <div className="font-bold text-llg  text-center">
                                            <div> {moment(order?.created_at).format('DD-MM-YYYY')}</div>
                                            {moment(order?.created_at).format('HH:mm')}
                                        </div>
                                    </div>
                                </div>}
                            </div>
                        </div>}

                    <div className="absolute inset-x-0 bottom-[101px]"> <div className=" px-2 py-1.5 flex justify-between text-lsm border-dashed border-t border-gray-900 ">
                        <span className="font-medium" >{t("code_order")}:<span className="font-bold"> {item?.code?.split("KH")} </span> </span>
                        {dataCreate.display_mass && <span>{item?.config?.weight ? Math.floor(parseFloat(item?.config?.weight as string)) : 0}g</span>}
                    </div></div>
                    <div className="absolute inset-x-0 bottom-0">
                        <div className="flex w-full text-lsm border-t border-gray-900 h-[103px]">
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
        </div>
    )
})