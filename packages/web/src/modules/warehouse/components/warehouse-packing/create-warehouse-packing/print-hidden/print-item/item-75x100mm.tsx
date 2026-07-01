
import classNames from "classnames";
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

export const Item75x100mm = observer(({ item, }: IProps) => {
    const [t, i18n, ready] = useTranslation('warehouse-packing', { keyPrefix: 'print_list_bill_package_modal' });
    const { data } = useCreatePackingWarehousesContext();
    const { dataCreate } = useCreatePrintListBillPackageModalContext();
    let order = data.order_selected.find(x => x.id === item?.order_id);
    //17 40 20 5 25
    return (
        <div className=' flex justify-center rounded-sm p-2 h-full w-full aspect-[75/99.5]'>
            <div className='w-full h-full border border-gray-700 rounded-sm'>
                <div className=' h-[17%] flex border-dashed border-b  border-gray-900'>
                    {!dataCreate.display_logo ?
                        <div className='w-full  flex justify-center items-center'>
                            <Barcode value={item?.code!} width={1.1} height={30} displayValue={true} marginLeft={0} margin={0} fontSize={10} />
                        </div> :
                        <div className="flex w-full">
                            <div className='w-1/3 items-center flex justify-center text-gray-900 text-center'>
                                <div>
                                    <span className=' text-xl font-bold'>{t("ores")}</span>
                                    <span className=' text-[5px] block font-medium'>{t("text")}</span>
                                </div>
                            </div>
                            <div className='w-2/3 flex justify-end items-end py-2'>
                                <Barcode format="CODE128" value={item?.code!} width={0.9} displayValue={true} fontSize={10} height={33} margin={0} marginLeft={14} marginRight={14} background="transparent" />
                                {/* <Barcode value={item?.code!} width={1.1} height={30} displayValue={true} marginLeft={0} fontSize={10} /> */}
                            </div>
                        </div>
                    }
                </div>
                {dataCreate.display_sender ?
                    <div className={classNames('flex flex-row w-full p-1 text-lsm h-[40%]',
                    )} >
                        <div className='w-1/2 text-gray-900 block'>
                            <span>{t("person_send")}</span>
                            <span className='font-bold block'>{InfoCompanyStatic?.name}</span>
                            <span className='block'>{InfoCompanyStatic.address}</span>
                            <span className='block'>{t("sdt")} {InfoCompanyStatic.phone}</span>
                        </div>
                        <div className='w-1/2 '>
                            <div className='flex justify-betbeen w-full'><span className='w-1/2'> {t("receiver")}</span> <span className='text-lxs font-bold text-end w-1/2'>COD </span>  </div>
                            <span className='font-bold block'>{order?.buyer_name}</span>
                            <span className='block'>{order?.buyer_address}</span>
                            <span className='block'>{t("sdt")} {order?.buyer_phone_number}</span>
                        </div>
                    </div>
                    :
                    <div className={classNames('flex flex-col w-full  p-1 text-lsm  h-[40%]',
                    )} >
                        <div className='flex justify-betbeen w-full'>
                            <span className='w-1/2'> {t("receiver")}</span>
                            <span className='text-lxs font-bold text-end w-1/2'>COD </span>
                        </div>
                        <span className='font-bold block'>{order?.buyer_name}</span>
                        <span className='block'>{order?.buyer_address}</span>
                        <span className='block'>{t("sdt")} {order?.buyer_phone_number}</span>
                    </div>
                }
                {dataCreate.display_created_at || dataCreate.display_qr ? (
                    <div className="border-dashed border-t border-gray-900"></div>
                ) : null}
                <div className={classNames('flex flex-row w-full text-lsm h-[20%]',
                    { "h-[20%]": dataCreate.display_qr || dataCreate.display_created_at })}>
                    {dataCreate.display_qr &&
                        <div className='px-2 w-full h-full flex justify-center items-center'>
                            <QRCode value={item?.code!} renderAs="canvas" size={70} style={{ padding: 6 }} />
                        </div>
                    }
                    {dataCreate.display_created_at &&
                        <div className='w-full p-2 flex justify-center items-center'>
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
                <div className=" w-full h-[5%]">
                    <div className="flex justify-between px-1  text-lsm border-dashed border-t border-gray-900 ">
                        <span className="font-medium" >{t("code_order")}:<span className="font-bold"> {order?.code} </span> </span>
                        {dataCreate.display_mass && <span>{item?.config?.weight ? Math.round(parseFloat(item?.config?.weight as string) || 0) : 0}g</span>}
                    </div>
                </div>
                <div className={classNames(' flex w-full text-lsm border-t border-gray-900 h-[18%]', { "h-[18%]": !dataCreate.display_mass })}>
                    <div className="w-1/2 text-center ">
                        <span className="font-bold">{t("closer_signature")}</span>
                    </div>
                    <div className=" w-1/2 border-l  border-gray-900 text-center">
                        <span className="font-bold"> {t("checked_signature")}</span>
                    </div>
                </div>
            </div>
        </div>
    )
})