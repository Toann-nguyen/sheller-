import { observer } from "mobx-react";
import React, { useContext } from "react";
import { AccountingAPI, IOrderV3 } from "../../../based/servers";
import { ResponseUseCase } from "../../../models";


export type OrderCreateBillV3ContextType = {
    addMutipleIncomePlan: () => Promise<ResponseUseCase<any>>;
}

export const OrderCreateBillV3Context = React.createContext<OrderCreateBillV3ContextType>({
    addMutipleIncomePlan: async () => new Promise(() => { })
});

export function useOrderCretateBillV3Context(): OrderCreateBillV3ContextType {
    return useContext(OrderCreateBillV3Context)
}

interface IProps {
    children: React.ReactNode;
    order?: IOrderV3;
}
export const OrderCreateBillV3Provider = observer(({ children, order }: IProps) => {
    const value = useProviderContext(order)
    return <OrderCreateBillV3Context.Provider value={value}>{children}</OrderCreateBillV3Context.Provider>
})

function useProviderContext(order?: IOrderV3): OrderCreateBillV3ContextType {

    const addMutipleIncomePlan = async () => {
        let res: ResponseUseCase<any> = {
            status: false,
            data: undefined,
            message: "",
        }

        let param = {
            // "order_id": data.OrderReferenceInComePlan?.id,
            // "income_plan": data.OrderReferenceInComePlan?.income_plan?.filter(el => el.idUpdate).map(el => {
            //     return {
            //         "amount": el.expect_bill_amount,
            //         "payment_duedate": moment(el.payement_due_date).format("YYYY-MM-DD"),
            //         "reason": el.reason
            //     }
            // }),
            // "payer_name": data.OrderReferenceInComePlan?.buyer_name, // Người nộp
            // "payer_address": data.OrderReferenceInComePlan?.buyer_address_info?.address,
            // "province": data.OrderReferenceInComePlan?.buyer_address_info?.province,
            // "province_gso_id": data.OrderReferenceInComePlan?.buyer_address_info?.province_gso_id,
            // "district": data.OrderReferenceInComePlan?.buyer_address_info?.district,
            // "district_gso_id": data.OrderReferenceInComePlan?.buyer_address_info?.district_gso_id,
            // "ward": data.OrderReferenceInComePlan?.buyer_address_info?.ward,
            // "ward_gso_id": data.OrderReferenceInComePlan?.buyer_address_info?.ward_gso_id,
            // "payer_information": {
            //     "collecter_id": sessionStore.profile?.id,
            //     "collecter_name": sessionStore.profile?.fullname
            // }
        }

        let resApi = await AccountingAPI.addMutipleInomeplan(param)
        if (resApi.Status) {
            res.status = true;
            res.message = resApi.Message
        }
        resApi.Message
        return res
    }

    return {
        addMutipleIncomePlan
    };
}