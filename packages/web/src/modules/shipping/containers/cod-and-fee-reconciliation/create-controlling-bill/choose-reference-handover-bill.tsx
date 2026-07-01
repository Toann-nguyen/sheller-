import { ExportWarehouseModel, FEE_CHECK_BILL_STATUS } from "core-model";
import { useCreateControllingBillsContext } from "core-modules";
import { BillOfLadingForControlModel, IOrder, OrderAPI, OrderNeedToBeChecked, PackageExport } from "core-server";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { ButtonIcon, CheckBox, Toast } from "web-components";
import { SelectBillExportWarehouse } from "./select-bill-export-warehouse";

export const SelectReferenceHandOverBill = observer(() => {
    const { data } = useCreateControllingBillsContext()
    const [t, i18n, ready] = useTranslation('shipping', { keyPrefix: 'fee_and_code_reconciliation' });

    const onSelectItem = (item: ExportWarehouseModel[]) => {
        item.forEach(exportBill => {
            let findRefereExit = data.export_bill_reference.find(el => el.id == exportBill.id)
            if (findRefereExit) return
            if (!findRefereExit) {
                data.export_bill_reference?.push(exportBill)
                onAddOrderToOrderList(exportBill.items!)
            }
        })
    }

    const onAddOrderToOrderList = async (items: PackageExport[]) => {
        items.forEach((transportPackage) => {
            let indexExit = data.dataOrder.findIndex(x => x.id == transportPackage.order_id)
            let newBillOflading = { ...new BillOfLadingForControlModel(), ...transportPackage.package_info }
            newBillOflading.export_lists_id = transportPackage.export_lists_id
            newBillOflading.package_id = transportPackage.package_id
            newBillOflading.package_code = transportPackage.code
            if (indexExit != undefined && indexExit >= 0) {
                data.dataOrder = data.dataOrder?.map((obj, index) => {
                    if (index == indexExit) {
                        let billOfLadingExit = obj.bill_of_lading.find(el => el.transport_code == transportPackage?.package_info?.transport_code)
                        if (!billOfLadingExit) {
                            obj.bill_of_lading.push(newBillOflading)
                        }
                    }
                    return obj;
                })
            } else {
                let model = { ...new OrderNeedToBeChecked(), ...transportPackage.order_info, id: transportPackage.order_id };
                model.bill_of_lading = [newBillOflading]
                data.dataOrder = [...data.dataOrder || [], model];
            }
        })
        let orderIdArray = data.dataOrder.map(el => el.id).join(",")
        if (orderIdArray.length > 0) {
            let resApi = await OrderAPI.listOrders({
                is_skip_warehouse: 1,
                id: orderIdArray
            })
            if (resApi.Status) {
                data.dataOrder = data.dataOrder.map(el => {
                    const findId = resApi.Data.data.find((order: IOrder) => order.id == el.id)
                    if (findId) {
                        el = { ...findId, bill_of_lading: el.bill_of_lading }
                    }
                    return el
                })
            }
        }

    }

    const onRemoveItem = (item: ExportWarehouseModel) => {
        data.export_bill_reference = data.export_bill_reference?.filter(el => el.id != item.id)
        data.dataOrder = data.dataOrder.map(el => {
            el.bill_of_lading = el.bill_of_lading.filter(el => el.export_lists_id != item.id)
            return el
        })
        data.dataOrder = data.dataOrder.filter(el => el.bill_of_lading.length != 0)
    }

    const onChangeCheck = () => {
        if (!data.shipping_partner) return Toast(t("error_select_shipping_partner"), "warning")
        data.isSelectExportReference = !data.isSelectExportReference
        if (data.isSelectExportReference == false && data.dataOrder.length > 0) {
            data.export_bill_reference.forEach(el => {
                data.dataOrder.forEach(order => {
                    order.bill_of_lading = order.bill_of_lading.filter(bill => bill.export_lists_id != el.id)
                })
            })
            data.dataOrder = data.dataOrder.filter(el => el.bill_of_lading.length != 0)
            data.export_bill_reference = []
        }
    }

    return (
        <div className="w-full basis-1/3" >
            <span className="font-medium text-md mb-[6px]">{t("reference")}</span>
            <div className="flex flex-col w-full">
                <div className="flex flex-row flex-1 space-x-2 items-center">
                    <CheckBox
                        primary size="xs"
                        disabled={data.step != 1}
                        checked={data.isSelectExportReference}
                        onChange={() => { onChangeCheck() }} />
                    <span className="text-md flex-none">{t("handover_to_shipping")}</span>
                    {data.isSelectExportReference && <SelectBillExportWarehouse label={t('choose_reference')!}
                        ids={data.export_bill_reference?.map(x => x.id!)}
                        onSelect={(item) => onSelectItem(item)}
                        disabled={data?.step! != FEE_CHECK_BILL_STATUS.STATUS_NEW ? true : false}
                        onRemove={(item) => onRemoveItem(item)}
                    // selectType={convertType(data.transfer_type)}
                    />}

                </div>
                {data.export_bill_reference?.map((item, index) => (
                    <div key={index} className="flex flex-row space-x-2 items-center">
                        <span className="text-blue-400 text-lmd"> - {item.code}</span>
                        {data.step === 1 && <ButtonIcon
                            icon="delete-outline"
                            onClick={() => onRemoveItem(item)}
                            size="xxs"
                        />}
                    </div>
                ))}
            </div>
        </div >
    )
})