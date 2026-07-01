import { REFERENCE_RETURN_TYPE, RETURN_OBJ_TYPE, TRANSFER_TYPE } from "core-model";
import { useCreateImportWarehousesContext, useWarehosuePrintBillContext } from "core-modules";
import { useCoreStores } from "core-store";
import { observer } from "mobx-react";
import moment from "moment";
import { useTranslation } from "react-i18next";
import { TransferPackageTable } from "./print-import-data-table/transfer_package_table";
import { TransferProductTable } from "./print-import-data-table/transfer_product_table";
import { Signature } from "./signature";
interface Iprops {
    onCloseModal?: (value: boolean) => void
}

export const PrintImportRollbackContent = observer((porps: Iprops) => {
    const [t, i18n, ready] = useTranslation("warehouse-print-modal");
    const [tCreate] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });
    const { data } = useCreateImportWarehousesContext();
    const { dataPrint } = useWarehosuePrintBillContext();
    const { sessionStore } = useCoreStores()


    return (
        <div className="w-full mb-4 px-8 space-y-4">
            <div className="flex flex-row w-full">
                <div className="flex flex-col flex-1">
                    <div className="flex flex-col w-full">
                        <span className="text-xs font-medium">{tCreate('import_warehouse')}:</span>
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
                    {dataPrint.is_importer && <div className="flex flex-row w-full space-x-3">
                        <span className="text-xs font-medium w-[72px]">{t('importer')}:</span>
                        <span className="text-xs ">{data.deliver_man?.fullname}</span>
                    </div>}
                    {dataPrint.is_imported_at && <div className="flex flex-row w-full space-x-3">
                        <span className="text-xs font-medium w-[72px]">{t('import_date')}:</span>
                        <span className="text-xs ">{moment(data?.imported_at).format('DD/MM/YYYY hh:mm:ss')}</span>
                    </div>}
                </div>
                <div className="flex flex-col flex-1">
                    {data.return_object_type == RETURN_OBJ_TYPE.RETURN_OBJ_TYPE_SHIPPING_VENDOR &&
                        <div className="flex flex-col flex-1">
                            <span className="text-xs font-medium">{tCreate('return_object')}:</span>
                            <div className="flex flex-row space-x-1">
                                <span className="text-xs ">{data.return_by_shipping_vendor_info?.name}</span>
                                {dataPrint.is_tax && <span className="text-xs "> - MST: {data.return_by_shipping_vendor_info?.business_code}</span>}
                            </div>
                            {dataPrint.is_address && <span className="text-xs "> {data.return_by_shipping_vendor_info?.address}</span>}
                            {dataPrint.is_vendor_from && <div className="flex flex-row space-x-1">
                                <span className="text-xs ">{tCreate("vendor_from")}/{tCreate("deliver")}:</span>
                                <span className="text-xs ">{data.return_by_shipping_vendor_info?.contact_name} - {data.return_by_shipping_vendor_info?.phone_number}</span>
                            </div>}
                            {dataPrint.is_vendor_email && <div className="flex flex-row space-x-1">
                                <span className="text-xs ">{tCreate("vendor_email")}:</span>
                                <span className="text-xs ">{data.return_by_shipping_vendor_info?.email}</span>
                            </div>}
                        </div>
                    }
                    {data.return_object_type == RETURN_OBJ_TYPE.RETURN_OBJ_TYPE_EMPLOYEE &&
                        <div className="flex flex-col flex-1">
                            <span className="text-xs font-medium">{tCreate('return_object')}:</span>
                            <div className="flex flex-row space-x-1">
                                <span className="text-xs ">{data.return_by_user_info?.fullname}</span>
                                {dataPrint.is_phone_number && <span className="text-xs ">- {data.return_by_user_info?.phone_number}</span>}
                            </div>
                            <span className="text-xs ">{data.warehouse.name} - {sessionStore.warehouse_working?.address}, {sessionStore.warehouse_working?.ward?.name}, {sessionStore.warehouse_working?.district?.name}, {sessionStore.warehouse_working?.province?.name}</span>
                        </div>
                    }
                    {data.return_object_type == RETURN_OBJ_TYPE.RETURN_OBJ_TYPE_CUSTOMER &&
                        <div className="flex flex-col flex-1">
                            <span className="text-xs font-medium">{tCreate('return_object')}:</span>
                            <div className="flex flex-row space-x-1">
                                <span className="text-xs ">{data.return_by_customer_info?.fullname}</span>
                                {dataPrint.is_phone_number && <span className="text-xs ">- {data.return_by_customer_info?.phone_number}</span>}
                            </div>
                            <span className="text-xs ">{data.return_by_customer_info?.address}</span>
                        </div>
                    }
                    {data.return_object_type == RETURN_OBJ_TYPE.RETURN_OBJ_TYPE_OTHER &&
                        <div className="flex flex-col flex-1">


                        </div>
                    }
                </div>
            </div>
            <div className="w-full">
                {data.reference_return_type == REFERENCE_RETURN_TYPE.REFERENCE_TYPE_ORDER &&
                    <TransferProductTable />
                }
                {data.reference_return_type == REFERENCE_RETURN_TYPE.REFERENCE_TYPE_TRANSPORT_CODE &&
                    <div></div>
                }
                {data.reference_return_type == REFERENCE_RETURN_TYPE.REFERENCE_TYPE_PACKAGE &&
                    <TransferProductTable />
                }
                {data.reference_return_type == REFERENCE_RETURN_TYPE.REFERENCE_TYPE_EXPORT_BILL && data.transfer_type == TRANSFER_TYPE.PRODUCT &&
                    <TransferProductTable />
                }
                {data.reference_return_type == REFERENCE_RETURN_TYPE.REFERENCE_TYPE_EXPORT_BILL && data.transfer_type == TRANSFER_TYPE.PACKAGE &&
                    <TransferPackageTable />
                }
            </div>
            <Signature />
            {data.reference_return_type == REFERENCE_RETURN_TYPE.REFERENCE_TYPE_EXPORT_BILL &&
                <>
                    {
                        dataPrint.is_reference && <div className="w-full flex flex-col">
                            <span className="font-medium text-xs">{tCreate("reference")} ({tCreate("bill_export_warehouse")}):</span>
                            {data.rollback_ref_export_list?.map((el, index) => (
                                <span key={index} className="text-xs">{el.code} - {el?.created_by?.fullname} - {moment(el.created_at).format("DD/MM/YYYY")}</span>
                            ))}
                        </div>
                    }
                </>
            }
            {data.reference_return_type == REFERENCE_RETURN_TYPE.REFERENCE_TYPE_ORDER &&
                <>
                    {
                        dataPrint.is_reference && <div className="w-full flex flex-col">
                            <span className="font-medium text-xs">{tCreate("reference")} ({tCreate("order")}):</span>
                            {data.order_list?.map((el, index) => (
                                <span key={index} className="text-xs">#{el.code} - {el?.created_by_name} - {moment(el.created_at).format("DD/MM/YYYY")}</span>
                            ))}
                        </div>
                    }
                </>
            }
            {data.reference_return_type == REFERENCE_RETURN_TYPE.REFERENCE_TYPE_PACKAGE &&
                <>
                    {
                        dataPrint.is_reference && <div className="w-full flex flex-col">
                            <span className="font-medium text-xs">{tCreate("reference")} ({tCreate("package")}):</span>
                            {data.package_list?.map((el, index) => (
                                <span key={index} className="text-xs">{el.code} - {el?.packing_by?.text} - {moment(el.created_at).format("DD/MM/YYYY")}</span>
                            ))}
                        </div>
                    }
                </>
            }
            {data.reference_return_type == REFERENCE_RETURN_TYPE.REFERENCE_TYPE_TRANSPORT_CODE &&
                <>
                    {
                        dataPrint.is_reference && <div className="w-full flex flex-col">
                            <span className="font-medium text-xs">{tCreate("reference")} ({tCreate("bill_packing_warehouse")}):</span>
                            {data.packing_bill_list?.filter(el => el.type_temp != "other").map((el, index) => (
                                <span key={index} className="text-xs">{el.code} - {el?.created_by?.fullname} - {moment(el.created_at).format("DD/MM/YYYY")}</span>
                            ))}
                        </div>
                    }
                </>
            }

        </div>
    )
})