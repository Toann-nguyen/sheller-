import * as React from 'react';
import { AddvanceSettingAPI, IOrderDetailV3, OrderAPI } from '../../../based/servers';
import { ResponseUseCase } from '../../../models/response-usecase-model';
import { useCoreStores } from '../../../stores';
import { OrdersUseCase } from '../usecase/orders-usecase';



export class DetailOrderV3ContextType {
    data?: IOrderDetailV3;
    loading?: boolean;
    onRefresh!: () => void;
    onRequestApprove!: () => Promise<any>;
    onCancleApprove!: () => Promise<any>;
    onRejectApprove!: () => Promise<any>;
    onAcceptApprove!: () => Promise<any>;
    cancelOrder!: () => Promise<any>;
    addMutipleIncomePlan!: () => Promise<any>;
    getDataAddress!: () => void;
    getDataTaxAddress!: () => void;
    onRefreshPayment!: () => void;
    getApproversOrder!: () => Promise<any>;
};

export const DetailOrderV3Context = React.createContext<DetailOrderV3ContextType>({
    data: new IOrderDetailV3(),
    loading: false,
    onRefresh: () => { },
    onRequestApprove: () => new Promise(() => { }),
    onCancleApprove: () => new Promise(() => { }),
    onRejectApprove: () => new Promise(() => { }),
    onAcceptApprove: () => new Promise(() => { }),
    cancelOrder: () => new Promise(() => { }),
    addMutipleIncomePlan: () => new Promise(() => { }),
    getDataAddress: () => { },
    getDataTaxAddress: () => { },
    onRefreshPayment: () => { },
    getApproversOrder: () => new Promise(() => { }),
});

export function useDetailOrderV3Context(): DetailOrderV3ContextType {
    return React.useContext(DetailOrderV3Context)
}

interface IProviderProps {
    children: React.ReactChild
    id: string;
}

export const DetailOrderV3Provider = ({ children, id }: IProviderProps) => {
    const context = useDetailOrderV3Context()
    const [data, setData] = React.useState<IOrderDetailV3>(new IOrderDetailV3());
    const [dataContract, getDataContract] = React.useState([])
    const [loading, setLoading] = React.useState<boolean>(false);
    const { sessionStore } = useCoreStores()


    React.useEffect(() => {
        if (id) {
            initData()
        }
    }, [id]);

    const initData = async () => {
        getDetail()
        getContract()
    }

    const getDetail = async () => {
        try {
            let uc = new OrdersUseCase();
            let res = await uc.fetchDetailInternal3(Number(id));
            if (res.status) {
                if (res.data) {
                    setData(res.data)
                }
            }
        } catch (error) {
            console.log(error)
        }
    }

    const getContract = async () => {
        let res = await OrderAPI.getListContractReference(+id);
        if (res.Status) {
            setData(res.Data.data)
        }
    }

    const onRefresh = () => {
        getDetail()
        getContract()
    }


    const onRequestApprove = async () => {
        let res = await OrderAPI.requestApproveOrder({ order_id: data.id });
        if (res.Status) {
            onRefresh()
        }
        return res;
    }
    const onCancleApprove = async () => {
        let res = await OrderAPI.cancleApproveOrder({ order_id: data.id });
        if (res.Status) {
            onRefresh()
        }
        return res;
    }
    const onRejectApprove = async () => {
        let res = await OrderAPI.rejectApproveOrder({ order_id: data.id });
        if (res.Status) {
            onRefresh()
        }
        return res;
    }
    const onAcceptApprove = async () => {
        let res = await OrderAPI.acceptApproveOrder({ order_id: data.id });
        if (res.Status) {
            onRefresh()
        }
        return res;
    }

    const cancelOrder = async (): Promise<ResponseUseCase<any>> => {
        let uc: ResponseUseCase<any> = {
            status: false,
            message: '',
        }
        let res = await OrderAPI.cancelOrder(id);
        if (res.Status) {
            uc.status = true;
            uc.message = "cancel_order_success";
            onRefresh();
            return uc;
        } else {
            uc.message = res.Message;
            return uc;
        }
    }

    const getApproversOrder = async (): Promise<ResponseUseCase<any>> => {
        let uc: ResponseUseCase<any> = {
            status: false,
            message: '',
            data: []
        }
        let res = await AddvanceSettingAPI.getApproveRole();
        if (res.Status) {
            uc.status = true;
            uc.message = res.Message;
            uc.data = res.Data.data;
            return uc;
        } else {
            uc.message = res.Message;
            return uc;
        }
    }

    return <DetailOrderV3Context.Provider value={{
        ...context,
        data,
        onRefresh,
        onRequestApprove,
        onCancleApprove,
        onRejectApprove,
        onAcceptApprove,
        cancelOrder,
        getApproversOrder

    }}>

        {children}
    </DetailOrderV3Context.Provider>
}



