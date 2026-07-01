import classNames from "classnames";
import { currencyFormat } from "core-common";
import { useCreateExportWarehousesContext, useWarehosuePrintBillContext } from "core-modules";
import { useCoreStores } from "core-store";
import { observer } from "mobx-react";
import moment from "moment";
import { useTranslation } from "react-i18next";
import { Signature } from "./signature";

interface Iprops {
    onCloseModal?: (value: boolean) => void
}

export const PrintTemplateExportShippingPartner = observer((porps: Iprops) => {
    const [t, i18n, ready] = useTranslation("warehouse-print-modal");
    const [tCreate] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });
    const { data } = useCreateExportWarehousesContext();
    const { dataPrint } = useWarehosuePrintBillContext();
    const { sessionStore } = useCoreStores()

    const dataShippingIntergrateConvert = {
        0: tCreate('intergrated'),
        1: tCreate('nonintergrated'),
    }

    return (
        <div className="w-full px-8 space-y-4">
            <div className="flex flex-row w-full">
                <div className="flex flex-col flex-1">
                    <div className="flex flex-col w-full">
                        <span className="text-xs font-medium">{tCreate('export_warehouse')}:</span>
                        <span className="text-xs ">{data.warehouse.name} - {sessionStore.warehouse_working?.address}, {sessionStore.warehouse_working?.ward?.name}, {sessionStore.warehouse_working?.district?.name}, {sessionStore.warehouse_working?.province?.name}</span>
                    </div>
                    {dataPrint.is_created_at && <div className="flex flex-row w-full space-x-3">
                        <span className="text-xs font-medium w-[72px]">{t('created_at')}:</span>
                        <span className="text-xs ">{moment(data?.created_at).format('DD/MM/YYYY')}</span>
                    </div>}
                    {dataPrint.is_created_by && <div className="flex flex-row w-full space-x-3">
                        <span className="text-xs font-medium w-[72px]">{t('created_by')}:</span>
                        <span className="text-xs ">{data.created_by?.fullname}</span>
                    </div>}
                    {dataPrint.is_exporter && <div className="flex flex-row w-full space-x-3">
                        <span className="text-xs font-medium w-[72px]">{t('exporter')}:</span>
                        <span className="text-xs ">{data.export_by?.fullname}</span>
                    </div>}
                    {dataPrint.is_export_date && <div className="flex flex-row w-full space-x-3">
                        <span className="text-xs font-medium w-[72px]">{t('export_date')}:</span>
                        <span className="text-xs ">{moment(data?.export_at).format('DD/MM/YYYY hh:mm:ss')}</span>
                    </div>}
                </div>
                <div className="flex flex-row flex-1">
                    <div className="flex flex-col w-full">
                        <span className="text-xs font-medium">{tCreate('shipping_partner')}:</span>
                        <div className="flex flex-row space-x-1">
                            <span className="text-xs ">{data.ship_by_vendor_info?.name}</span>
                            {dataPrint.is_tax && <span className="text-xs "> - MST: {data.ship_by_vendor_info?.business_code}</span>}
                            <span className="text-xs ">( {data.ship_by_vendor_info?.is_integrated && dataShippingIntergrateConvert[data.ship_by_vendor_info?.is_integrated]} )</span>
                        </div>
                        {dataPrint.is_address && <span className="text-xs "> {data.ship_by_vendor_info?.address}</span>}
                        {dataPrint.is_vendor_from && <div className="flex flex-row space-x-1">
                            <span className="text-xs ">{tCreate("vendor_from")}/{tCreate("deliver")}:</span>
                            <span className="text-xs ">{data.ship_by_vendor_info?.contact_name} - {data.ship_by_vendor_info?.phone_number}</span>
                        </div>}
                        {dataPrint.is_vendor_email && <div className="flex flex-row space-x-1">
                            <span className="text-xs ">{tCreate("vendor_email")}:</span>
                            <span className="text-xs ">{data.ship_by_vendor_info?.email}</span>
                        </div>}
                    </div>
                </div>
            </div>
            <div className="w-full">
                <table className="w-full export_product_table">
                    <thead >
                        <tr>
                            <td>
                                <div className={classNames("w-full h-[38px] flex flex-row items-center justify-between border-[1px] border-gray-400",
                                )}>
                                    <div className="w-8 h-full flex justify-center items-center border-r border-gray-400">
                                        <span className="text-xs font-medium text-black">STT</span>
                                    </div>
                                    <div className="w-3/12 h-full flex flex-col justify-center items-start px-[6px] border-r border-gray-400">
                                        <span className="text-xs font-medium text-black">{tCreate('package')}</span>
                                    </div>
                                    <div className="w-3/12  h-full flex flex-col justify-center items-center border-r border-gray-400">
                                        <span className="text-xs font-medium text-black">{tCreate('transport_code')}</span>
                                    </div>
                                    <div className="w-3/12 h-full flex flex-col justify-center items-center border-r border-gray-400">
                                        <span className="text-xs font-medium text-black">{tCreate('receiver')}</span>
                                    </div>
                                    <div className="w-3/12 h-full flex justify-center items-center border-r border-gray-400">
                                        <span className="text-xs font-medium text-black">{tCreate('type_packing')}</span>
                                    </div>
                                    <div className="w-2/12 h-full flex justify-center items-center border-r border-gray-400">
                                        <span className="text-xs font-medium text-black">{tCreate('mass')}</span>
                                    </div>
                                    <div className="w-2/12 h-full flex justify-center items-center">
                                        <span className="text-xs font-medium text-black">{tCreate('transport_fee_text')}</span>
                                    </div>
                                </div>
                            </td>
                        </tr>

                    </thead>
                    <tbody className="w-full">
                        <tr>
                            <td>
                                {data.packages?.map((item, index) =>
                                    <div key={index} className="w-full h-full export_row_product_table">
                                        <div className="w-full h-full flex flex-row justify-between border-[1px] border-r-[0px] border-t-[0px] border-gray-400">
                                            <div className="w-8 py-[6px] flex justify-center border-r border-gray-400">
                                                <span className="text-xs text-black">{index + 1}</span>
                                            </div>
                                            <div className="w-3/12 py-[6px] flex flex-col justify-center items-start px-[6px] border-r border-gray-400">
                                                <span className="text-xs text-black">{item.package_code}</span>
                                                <span className="text-xs text-black">{tCreate("order")}: #{item.order_info?.code}</span>
                                            </div>
                                            <div className="w-3/12 py-[6px] flex justify-center items-center  border-r border-gray-400">
                                                <span className="text-xs text-black px-1">{item.transport_code}</span>
                                            </div>
                                            <div className="w-3/12 py-[6px] flex flex-col justify-center items-center  border-r border-gray-400">
                                                <span className="text-xs text-black px-1">{item.shipping_address?.name}: - {item.shipping_address?.phone_number}</span>
                                                <span className="text-xs text-black px-1">{item.shipping_address?.address}, {item?.shipping_address?.ward}, {item?.shipping_address?.district}, {item?.shipping_address?.province}</span>
                                            </div>
                                            <div className="w-3/12 py-[6px] px-2 flex flex-col justify-center items-center border-r border-gray-400">
                                                <span className="text-xs text-black">{item.specification_name} {item.material_name}</span>
                                                <span className="text-xs text-black break-all">{item?.long}x{item?.width}x{item?.height}</span>
                                            </div>
                                            <div className="w-2/12 py-[6px] flex justify-end items-center border-r border-gray-400">
                                                <span className="text-xs text-black px-1">{(Number(item.weight))}</span>
                                            </div>
                                            <div className="w-2/12 py-[6px] flex justify-end items-center border-r border-gray-400">
                                                <span className="text-xs text-black px-1">{currencyFormat(Number(item.real_fee))}</span>
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
            <Signature />
        </div>
    )
})