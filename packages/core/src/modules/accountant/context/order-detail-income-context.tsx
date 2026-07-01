import moment from 'moment';
import * as React from 'react';
import { AccountingAPI, CreateInComePlanDataModel, IOrderDetailV3 } from '../../../based/servers';
import { BillType, ResponseUseCase } from '../../../models';
import { useCoreStores } from '../../../stores';
import { OrdersUseCase } from '../../sale/usecase/orders-usecase';

export type OrderPlanDetailContextType = {
    data: IOrderDetailV3
    loading: boolean
    setLoading: (value: boolean) => void
    addMutipleIncomePlan: () => Promise<ResponseUseCase<any>>;
};

export const OrderPlanDetailContext = React.createContext<OrderPlanDetailContextType>({
    data: new IOrderDetailV3(),
    loading: false,
    setLoading: (value: boolean) => { },
    addMutipleIncomePlan: async () => new Promise(() => { })
});

export function useOrderPlanDetailContext(): OrderPlanDetailContextType {
    return React.useContext(OrderPlanDetailContext)
}

interface IProviderProps {
    children: React.ReactChild
    id: number;
}

export const OrderPlanDetailProvider = ({ children, id }: IProviderProps) => {
    const [data, setData] = React.useState<IOrderDetailV3>(new IOrderDetailV3());
    const [loading, setLoading] = React.useState<boolean>(false);
    const { sessionStore } = useCoreStores()

    const initData = async (id) => {
        try {
            setLoading(true)
            await getDetail(id)
            setLoading(false)
        } catch (error) {
            console.log(error)
            setLoading(false)
        }
    }

    React.useEffect(() => {
        if (id) {
            initData(id)
        }
    }, [id]);

    const addMutipleIncomePlan = async () => {
        let res: ResponseUseCase<any> = {
            status: false,
            data: undefined,
            message: "",
        }

        let param = {
            "order_id": data?.id,
            "income_plan": data?.income_plan?.filter(el => el.idUpdate).map(el => {
                return {
                    "amount": el.expect_bill_amount,
                    "payment_duedate": moment(el.payement_due_date).format("YYYY-MM-DD"),
                    "reason": el.reason
                }
            }),
            "payer_name": data?.buyer_info?.name, // Người nộp
            "payer_address": data?.buyer_info?.address,
            "province": data?.buyer_info?.province,
            "province_gso_id": data?.buyer_info?.province_gso_id,
            "district": data?.buyer_info?.district,
            "district_gso_id": data?.buyer_info?.district_gso_id,
            "ward": data?.buyer_info?.ward,
            "ward_gso_id": data?.buyer_info?.ward_gso_id,
            "payer_information": {
                "collecter_id": sessionStore.profile?.id,
                "collecter_name": sessionStore.profile?.fullname
            }
        }

        let resApi = await AccountingAPI.addMutipleInomeplan(param)
        if (resApi.Status) {
            res.status = true;
            res.message = resApi.Message
        }
        resApi.Message
        return res
    }
    const getDetail = async (id) => {
        try {
            let uc = new OrdersUseCase();
            let res = await uc.fetchDetailInternal3(Number(id));
            if (res.status) {
                let newObejct = Object.assign(new IOrderDetailV3(), res?.data)
                if (newObejct?.income_plan && newObejct?.income_plan.length > 0) {
                    newObejct!.income_plan = newObejct?.income_plan.map(el => {
                        let newIncomePlan: CreateInComePlanDataModel = Object.assign(new CreateInComePlanDataModel(), el)
                        newIncomePlan!.expect_bill_amount = el.expected_amount as string
                        return newIncomePlan
                    })
                    newObejct!.total_money_in_plan_unCancel = newObejct.income_plan.filter(el => el.status != BillType.CANCEL).reduce((total, item) => total + Number(item.expected_amount), 0)
                } else {
                    newObejct.income_plan = []
                }
                setData(newObejct);
            }
        } catch (error) {
            console.log(error)
        }
    }

    return <OrderPlanDetailContext.Provider value={{
        data,
        loading,
        setLoading,
        addMutipleIncomePlan
    }}>

        {children}
    </OrderPlanDetailContext.Provider>
}



