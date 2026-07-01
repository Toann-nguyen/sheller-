import { WAREHOUSE_PACKING_TYPE } from "core-model";
import { useCreateImportWarehousesContext, useWarehosuePrintBillContext } from "core-modules";
import { useCoreStores } from "core-store";
import { observer } from "mobx-react";
import moment from "moment";
import { useTranslation } from "react-i18next";
import { ImportPackagedGoodTable } from "./print-import-data-table/import-packaged-good-table";
import { TransferProductTable } from "./print-import-data-table/transfer_product_table";
import { Signature } from "./signature";
interface Iprops {
    onCloseModal?: (value: boolean) => void
}

export const PrintImportPackagedGoodContent = observer((porps: Iprops) => {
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
            </div>
            <div className="w-full">
                {data.packing_reason_type == (WAREHOUSE_PACKING_TYPE.COMBO || WAREHOUSE_PACKING_TYPE.NEW_PRODUCT) &&
                    <TransferProductTable />
                }
                {data.packing_reason_type == WAREHOUSE_PACKING_TYPE.ORDER &&
                    <ImportPackagedGoodTable />
                }
            </div>
            <Signature />
            {dataPrint.is_reference && <div className="w-full flex flex-col">
                <span className="font-medium text-xs">{tCreate("reference")} ({tCreate("bill_packing_warehouse")}):</span>
                {data.packing_bill_list?.filter(el => el.type_temp != "other").map((el, index) => (
                    <span key={index} className="text-xs">{el.code} - {el?.created_by?.fullname} - {moment(el.created_at).format("DD/MM/YYYY")}</span>
                ))}
            </div>}
        </div>
    )
})