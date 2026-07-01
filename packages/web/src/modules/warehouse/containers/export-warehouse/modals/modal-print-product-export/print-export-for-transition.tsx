import { REFERENCE_SUBTAB } from "core-model";
import { useCreateExportWarehousesContext, useWarehosuePrintBillContext } from "core-modules";
import { useCoreStores } from "core-store";
import { observer } from "mobx-react";
import moment from "moment";
import { useTranslation } from "react-i18next";
import { TransferPackageTable } from "./list_tables/transfer_package_table";
import { TransferProductTable } from "./list_tables/transfer_product_table";
import { Signature } from "./signature";
interface Iprops {
    onCloseModal?: (value: boolean) => void
}

export const PrintTemplateExportTransition = observer((porps: Iprops) => {
    const [t, i18n, ready] = useTranslation("warehouse-print-modal");
    const [tCreate] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });
    const { data } = useCreateExportWarehousesContext();
    const { dataPrint } = useWarehosuePrintBillContext();
    const { sessionStore } = useCoreStores()


    return (
        <div className="w-full mb-4 px-8 space-y-4">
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
                        <span className="text-xs font-medium">{tCreate('target_warehouse')}::</span>
                        <span className="text-xs">{data.warehouse_import?.address} - {data.warehouse_import?.ward?.name}, {data.warehouse_import?.district?.name}, {data.warehouse_import?.province?.name}:</span>
                        {dataPrint.is_receiver && <div className="flex flex-row space-x-1">
                            <span className="text-xs w-[100px]">{tCreate('receiver')}:</span>
                            <span className="text-xs ">{data.user_import?.fullname}</span>
                        </div>}
                        {dataPrint.is_shipping_fee && <div className="flex flex-row space-x-1">
                            <span className="text-xs">{tCreate('transport_fee')}:</span>
                            <span className="text-xs ">{data.shipping_fee}</span>
                        </div>}
                    </div>
                </div>
            </div>
            <div className="w-full">
                {data.reference_subtab == REFERENCE_SUBTAB.TRANSFER_REASON_TYPE_PRODUCT &&
                    <TransferProductTable />
                }
                {data.reference_subtab == REFERENCE_SUBTAB.TRANSFER_REASON_TYPE_PACKAGE &&
                    <TransferPackageTable />
                }
            </div>
            <Signature />
            {dataPrint.is_reference && <div className="w-full flex flex-col">
                <span className="font-medium text-xs">{tCreate("reference")} ({tCreate("request_packing")}):</span>
                {data.data_transfer.filter(el => el.type_temp != "other").map((el, index) => (
                    <span key={index} className="text-xs">#{el.code} - {el?.created_by?.fullname} - {moment(el.created_at).format("DD/MM/YYYY")}</span>
                ))}
            </div>}

            <div className="flex flex-row w-full">
                <div className="flex flex-col w-full">
                    <span className="text-xs font-medium">{tCreate('shipping_partner')}:</span>
                    <div className="flex flex-row space-x-1">
                        <span className="text-xs ">{data.ship_by_vendor_info?.name}</span>
                        {dataPrint.is_tax && <span className="text-xs "> - MST: {data.ship_by_vendor_info?.business_code}</span>}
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
    )
})