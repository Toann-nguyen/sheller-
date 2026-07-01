import moment from 'moment';
import * as React from 'react';
import { IBill, IOrder, OrderAPI } from '../../../based/servers';
import { ContactModel, ResponseUseCase } from '../../../models';
import { ContactUseCase } from '../usecase';
import { OrdersUseCase } from '../usecase/orders-usecase';

export class SaleOrderDetailContextType {
    detail?: IOrder;
    loading?: boolean;
    contact?: ContactModel;
    bills?: IBill[];
    cancelOrder!: () => Promise<ResponseUseCase<any>>;
    onRefresh!: () => void;
};

export const SaleOrderDetailContext = React.createContext<SaleOrderDetailContextType>({
    detail: undefined,
    loading: false,
    contact: undefined,
    bills: [],
    cancelOrder: () => new Promise(() => { }),
    onRefresh: () => { }
});

export function useSaleOrderDetailContext(): SaleOrderDetailContextType {
    return React.useContext(SaleOrderDetailContext)
}

interface IProviderProps {
    children: React.ReactChild
    id: string;
}

export const SaleOrderDetailProvider = ({ children, id }: IProviderProps) => {
    const context = useSaleOrderDetailContext()
    const [detail, setDetail] = React.useState<IOrder>();
    const [contact, setContact] = React.useState<ContactModel>();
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
            getContact()
    }, [detail])

    const getContact = React.useCallback(async () => {
        let uc = new ContactUseCase();
        let res = await uc.fetchDetailInternal(String(detail?.lead_id));
        if (res.status) {
            setContact(res.data);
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

    return <SaleOrderDetailContext.Provider value={{
        ...context, detail,
        loading,
        contact,
        bills,
        cancelOrder,
        onRefresh,
    }}>

        {children}
    </SaleOrderDetailContext.Provider>
}



