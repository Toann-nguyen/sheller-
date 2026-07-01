import { observer } from "mobx-react";
import React, { useContext } from "react";
import { IBaseContextLocalType, useBaseContextLocalProvider } from "../../../based/context";
import { BillOfLadingForControlModel, IOrder, OrderAPI, OrderNeedToBeChecked } from "../../../based/servers";
import { useCreateControllingBillsContext } from "./create-controlling-bill-context";

export class CheckSheetBillOfLadingsContextType extends IBaseContextLocalType<any> {
    onSelectTransportOrder!: (items: BillOfLadingForControlModel[]) => void
}

interface IProviderProps {
    children: React.ReactChild
    data?: BillOfLadingForControlModel[] | OrderNeedToBeChecked[]
}

export function useBilOfladingInCheckSheetContext(): CheckSheetBillOfLadingsContextType {
    return useContext(CheckSheetBillOfLadingsContext) as CheckSheetBillOfLadingsContextType;
}

export const CheckSheetBillOfLadingsContext = React.createContext<CheckSheetBillOfLadingsContextType | null>(null)
const CheckSheetBillOfLadingsProvider = observer(({ children, data }: IProviderProps) => {
    const context = useBaseContextLocalProvider<BillOfLadingForControlModel | OrderNeedToBeChecked, any>(data || [])
    const { data: dataBill } = useCreateControllingBillsContext();
    const onSelectTransportOrder = async (items: BillOfLadingForControlModel[]) => {
        let orderIdArray = items.map(el => el.order_id).join(",")
        items.forEach(transportPackage => {
            let indexExit = dataBill.dataOrder.findIndex(x => x.id == transportPackage.order_id)
            if (indexExit != undefined && indexExit >= 0) {
                dataBill.dataOrder = dataBill.dataOrder?.map((obj, index) => {
                    if (index == indexExit) {
                        let billOfLadingExit = obj.bill_of_lading.find(el => el.transport_code == transportPackage.transport_code)
                        if (!billOfLadingExit) {
                            obj.bill_of_lading.push({ ...new BillOfLadingForControlModel(), ...transportPackage })
                        }
                    }
                    return obj;
                })
            } else {
                let model = { ...new OrderNeedToBeChecked(), ...transportPackage.order_info, id: transportPackage.order_id };
                model.bill_of_lading = [{ ...new BillOfLadingForControlModel(), ...transportPackage }]
                dataBill.dataOrder = [...dataBill.dataOrder || [], model];
            }
        })
        if (orderIdArray.length > 0) {
            let resApi = await OrderAPI.listOrders({
                is_skip_warehouse: 1,
                id: orderIdArray
            })
            if (resApi.Status) {
                dataBill.dataOrder = dataBill.dataOrder.map(el => {
                    const findId = resApi.Data.data.find((order: IOrder) => order.id == el.id)
                    if (findId) {
                        el = { ...findId, bill_of_lading: el.bill_of_lading }
                    }
                    return el
                })
            }
        }
    }

    return <CheckSheetBillOfLadingsContext.Provider
        value={{
            ...context,
            onSelectTransportOrder
        }}>
        {children}
    </CheckSheetBillOfLadingsContext.Provider>
})
export { CheckSheetBillOfLadingsProvider };

