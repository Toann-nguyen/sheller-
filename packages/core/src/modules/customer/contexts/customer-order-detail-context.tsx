import moment from 'moment';
import * as React from 'react';
import { IBill, IOrder, OrderAPI } from '../../../based/servers';
import { CustomerModel, ResponseUseCase } from '../../../models';
import { CustomerUsecase } from '../usecase/customer-usecase';
import { OrdersUseCase } from '../usecase/orders-usecase';

export class CustomerOrderDetailContextType {
    detail?: IOrder;
    loading?: boolean;
    customer?: CustomerModel;
    bills?: IBill[];
    cancelOrder!: () => Promise<ResponseUseCase<any>>;
    onRefresh!: () => void;
};

export const CustomerOrderDetailContext = React.createContext<CustomerOrderDetailContextType>({
    detail: undefined,
    loading: false,
    customer: undefined,
    bills: [],
    cancelOrder: () => new Promise(() => { }),
    onRefresh: () => { }
});

export function useCustomerOrderDetailContext(): CustomerOrderDetailContextType {
    return React.useContext(CustomerOrderDetailContext)
}

interface IProviderProps {
    children: React.ReactChild
    id: string;
}

export const CustomerOrderDetailProvider = ({ children, id }: IProviderProps) => {
    const context = useCustomerOrderDetailContext()
    const [detail, setDetail] = React.useState<IOrder>();
    const [customer, setCustomer] = React.useState<CustomerModel>();
    const [bills, setBills] = React.useState<IBill[]>([]);
    const [loading, setLoading] = React.useState<boolean>(false);
    React.useEffect(() => {
        if (id)
            getDetail()
    }, [id])

    const getDetail = React.useCallback(async () => {
        setLoading(true)
        let uc = new OrdersUseCase();
        let res = await uc.fetchDetailInternal(id);
        if (res.status) {
            setDetail(res.data);
        }
        setLoading(false)
    }, [id])

    React.useEffect(() => {
        if (detail)
            getCustomer()
    }, [detail])

    const getCustomer = React.useCallback(async () => {
        let uc = new CustomerUsecase();
        let res = await uc.process(String(detail?.customer_id));
        if (res.Status) {
            setCustomer(res.Data.data);
        }
    }, [detail])

    React.useEffect(() => {
        if (detail)
            getDataBill()
    }, [detail])

    const getDataBill = React.useCallback(async () => {
        let resBill = await OrderAPI.listBills({ order_id: detail?.id! })
        if (resBill.Status) {
            setBills(resBill.Data.data.sort((a, b) => { return moment(a.payment_date).valueOf() - moment(b.payment_date).valueOf() }))
        }
    }, [detail])

    const cancelOrder = async (): Promise<ResponseUseCase<any>> => {
        let uc: ResponseUseCase<any> = {
            status: false,
            message: '',
        }
        let res = await OrderAPI.cancelOrder(id);
        if (res.Status) {
            uc.status = true;
            uc.message = "cancel_order_success";
            getDetail();
            getDataBill()
            return uc;
        } else {
            uc.message = res.Message;
            return uc;
        }
    }

    const onRefresh = () => {
        getDetail();
        getDataBill()
    }

    return <CustomerOrderDetailContext.Provider value={{
        ...context, detail,
        loading,
        customer,
        bills,
        cancelOrder,
        onRefresh,
    }}>

        {children}
    </CustomerOrderDetailContext.Provider>
}



