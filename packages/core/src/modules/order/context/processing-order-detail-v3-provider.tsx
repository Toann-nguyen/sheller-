import * as React from 'react';
import { AddvanceSettingAPI, ContactAPI, IOrderDetailV3, IOrderHandOver, OrderAPI, VIEW_ORDER_TYPE } from '../../../based/servers';
import { QuantityProductWarehouseModel } from '../../../models';
import { ResponseUseCase } from '../../../models/response-usecase-model';
import { useCoreStores } from '../../../stores';
import { OrdersUseCase } from '../../sale/usecase/orders-usecase';



export class ProcessingDetailOrderV3ContextType {
    data?: IOrderDetailV3;
    loading?: boolean;
    onRefresh!: () => void;
    createAddress!: (data: any) => Promise<any>;
    updateAddress!: (data) => Promise<any>;
    createTaxAddress!: (data) => Promise<any>;
    updateTaxAddress!: (data) => Promise<any>;
    onUpdateTaxShippingAddress!: () => Promise<any>;
    onUpdateShippingAddress!: () => Promise<any>;
    onAddContractToOrder!: () => Promise<any>;
    updateProduct!: () => Promise<any>;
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
    viewType?: VIEW_ORDER_TYPE;
    warehouseSelected?: QuantityProductWarehouseModel;
    setWarehouseSelected!: (value?: QuantityProductWarehouseModel) => void;
    isOpenWarehouseProcessing?: boolean;
    setOpenWarehouseProcessing!: (value: boolean) => void;
    onCancelOrder!: (id) => Promise<any>;
    getDetail!: () => Promise<any>;
    onHandOverOrder!: (order_ids: number[], warehouse_id: number) => Promise<ResponseUseCase<any>>;
    isOpenModalConfirmReception?: boolean;
    setOpenModalConfirmReception!: (value: boolean) => void;

};

export const ProcessingDetailOrderV3Context = React.createContext<ProcessingDetailOrderV3ContextType>({
    data: new IOrderDetailV3(),
    loading: false,
    onRefresh: () => { },
    createAddress: (data) => new Promise(() => { }),
    updateAddress: (data) => new Promise(() => { }),
    createTaxAddress: (data) => new Promise(() => { }),
    updateTaxAddress: (data) => new Promise(() => { }),
    onUpdateTaxShippingAddress: () => new Promise(() => { }),
    onUpdateShippingAddress: () => new Promise(() => { }),
    onAddContractToOrder: () => new Promise(() => { }),
    updateProduct: () => new Promise(() => { }),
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
    viewType: undefined,
    warehouseSelected: undefined,
    setWarehouseSelected: value => { },
    isOpenWarehouseProcessing: false,
    setOpenWarehouseProcessing: value => { },
    onCancelOrder: () => new Promise(() => { }),
    getDetail: () => new Promise(() => { }),
    onHandOverOrder: () => new Promise(() => { }),
    isOpenModalConfirmReception: false,
    setOpenModalConfirmReception: value => { },
});

export function useProcessingDetailOrderV3Context(): ProcessingDetailOrderV3ContextType {
    return React.useContext(ProcessingDetailOrderV3Context)
}

interface IProviderProps {
    children: React.ReactChild
    id: string;
    viewType: VIEW_ORDER_TYPE
}

export const ProcessingDetailOrderV3Provider = ({ children, id, viewType }: IProviderProps) => {
    const context = useProcessingDetailOrderV3Context()
    const [data, setData] = React.useState<IOrderDetailV3>(new IOrderDetailV3());
    const [loading, setLoading] = React.useState<boolean>(false);
    const { sessionStore } = useCoreStores()
    const [warehouseSelected, setWarehouseSelected] = React.useState<QuantityProductWarehouseModel>()
    const [isOpenWarehouseProcessing, setOpenWarehouseProcessing] = React.useState(false)
    const [isOpenModalConfirmReception, setOpenModalConfirmReception] = React.useState(false)

    React.useEffect(() => {
        if (id) {
            initData()
        }
    }, [id]);

    const initData = async () => {
        getDetail()
        // getDataBill();
        // getDataInComePlan();
        getContract()
    }

    const getContract = async () => {
        let res = await OrderAPI.getListContractReference(+id);
        if (res.Status) {
            data.data_contracts = res.Data.data
        }
    }


    const onAddContractToOrder = async () => {
        let params = {
            contract_ids: [] as any
        }
        if (data.data_contracts && data.data_contracts?.length > 0) {
            params.contract_ids = data!.data_contracts!.map(x => x.id)
        } else {
            params.contract_ids = []
        }
        let res = await OrderAPI.updateOrder(data.id, params);
        if (res.Status) {
            getContract()
        };
        return res;
    }

    const convertTaskInfoToAction = (task_info) => {
        let warehouse_action: Number[] = [];
        let payment_action: Number[] = [];
        let shipping_action: Number[] = [];

        task_info?.forEach(item => {
            if (item?.status !== 'disable') {
                if (item?.type === 'warehouse_action') {
                    warehouse_action.push(item?.action);
                } else if (item?.type === 'payment_action') {
                    payment_action.push(item?.action);
                } else if (item?.type === 'shipping_action') {
                    shipping_action.push(item?.action);
                }
            }
        });

        return {
            warehouse_action,
            payment_action,
            shipping_action
        };
    }


    const getDetail = async () => {
        await setLoading(true);
        try {
            let uc = new OrdersUseCase();
            let res = await uc.fetchDetailInternal3(Number(id));
            console.log("RESSS", res);
            if (res.status) {
                if (res.data) {
                    let actions = convertTaskInfoToAction(res.data.task_info);
                    let newObject = Object.assign(new IOrderDetailV3(), res.data, actions);
                    setData(newObject);
                }
            }
        } catch (error) {
            console.log(error)
        } finally {
            await setLoading(false)
        }

    }
    const onHandOverOrder = async (order_ids: number[], warehouse_id: number): Promise<any> => {
        let res: ResponseUseCase<any> = {
            status: false,
            data: undefined,
            message: "",
        }
        let handOverObj: IOrderHandOver = {
            order_ids: order_ids,
            warehouse_id: warehouse_id
        }
        let param = {
            data: [handOverObj]
        }
        let resApi = await OrderAPI.handOverOrder(param);
        if (resApi.Status) {
            res.status = true;
            res.message = resApi.Message;
            return res;
        }
        res.message = resApi.Message;
        return res;
    }

    const updateAddress = async (data) => {
        let res = await ContactAPI.updateAddress(data);
        if (res.Status) {
            getDetail()
        }
        return res;
    }

    // const updateTaxAddress = async (data) => {
    //     let res = await ContactAPI.updateTaxAddress(data);
    //     if (res.Status) {
    //         getDataTaxAddress()
    //     }
    //     return res;
    // }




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

    const onCancelOrder = async (id): Promise<any> => {

        let res = {
            status: false,
            data: undefined,
            message: "",
        }
        let resApi = await OrderAPI.cancelOrder(id);
        if (resApi.Status) {
            res.status = true;
            res.message = resApi.Message;
            return res;
        }
        res.message = resApi.Message;
        return res;
    }



    return <ProcessingDetailOrderV3Context.Provider value={{
        ...context,
        data,
        getApproversOrder,
        viewType,
        warehouseSelected,
        onAddContractToOrder,
        setWarehouseSelected,
        isOpenWarehouseProcessing,
        setOpenWarehouseProcessing,
        onCancelOrder,
        getDetail,
        onHandOverOrder,
        isOpenModalConfirmReception,
        setOpenModalConfirmReception
    }}>

        {children}
    </ProcessingDetailOrderV3Context.Provider>
}



