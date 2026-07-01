import { makeAutoObservable, observable } from 'mobx';
import { observer } from "mobx-react";
import React, { useContext, useEffect, useState } from "react";
import { IBill, OrderAPI } from '../../../based/servers';
import { ResponseUseCase } from '../../../models';
import { OrdersUseCase } from '../../sale/usecase/orders-usecase';
import { useProcessingDetailOrderV3Context } from './processing-order-detail-v3-provider';

export class DataCreateModalProcessOrderModel {
    @observable id?: string = "";
    @observable warehouse_action: number[] = [];
    @observable payment_action: number[] = [];
    @observable shipping_action: number[] = [];
    @observable err_warehouse?: string = "";
    @observable err_payment?: string = "";
    @observable err_shipping?: string = "";
    constructor() {
        makeAutoObservable(this)
    }
}

export const CreateModalProcessOrderContext = React.createContext<CreateModalProcessOrderContextType>({
    dataOrder: new DataCreateModalProcessOrderModel(),
    updateActionOrder: (id: number | string, pay_type: string) => { " " },
    clearData: () => { },
    selectWarehouse: (key: number) => { },
    selectShipping: (key: number) => { },
    selectPayment: (key: number) => { },
    bills: [],
})

export type CreateModalProcessOrderContextType = {
    dataOrder: DataCreateModalProcessOrderModel;
    bills: IBill[];
    updateActionOrder: (id: number | string, pay_type: string) => void;
    clearData: () => void;
    selectWarehouse: (key: number) => void;
    selectShipping: (key: number) => void;
    selectPayment: (key: number) => void;
}

export function useCreateModalProcessOrderContext(): CreateModalProcessOrderContextType {
    return useContext(CreateModalProcessOrderContext)
}

interface IProps {
    children: React.ReactNode
    id?: any
}

export const CreateModalProcessOrderProvider = observer(({ children, id, }: IProps) => {
    const zoomUsValue = useProviderCreateModalProcessOrderContext(id,)
    return <CreateModalProcessOrderContext.Provider value={zoomUsValue}>{children}</CreateModalProcessOrderContext.Provider>
})

function useProviderCreateModalProcessOrderContext(id): CreateModalProcessOrderContextType {
    const { data } = useProcessingDetailOrderV3Context();
    const [dataOrder, setDataOrder] = useState<DataCreateModalProcessOrderModel>(new DataCreateModalProcessOrderModel())
    const [bills, setBills] = useState<IBill[]>([]);

    useEffect(() => {
        OrderAPI.listBills({ order_id: id }).then((res) => {
            if (res.Status) {
                setBills(res.Data.data);
            }
        })
    }, [id])

    const clearData = () => {
        dataOrder.err_shipping = ''
        dataOrder.err_payment = ''
        dataOrder.err_warehouse = ''
    }
    const validateSaveData = () => {
        let isCheck = true;
        if (dataOrder.warehouse_action.length === 0 &&
            dataOrder.shipping_action.length === 0 &&
            dataOrder.payment_action.length === 0
        ) {
            isCheck = false;
        }
        return isCheck;
    };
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

    useEffect(() => {
        getDetail()
    }, [id])

    const selectWarehouse = (key) => {
        if (dataOrder.warehouse_action.includes(key)) {
            const updated = dataOrder.warehouse_action.filter(item => item !== key);
            dataOrder.warehouse_action = [...updated];
        } else {
            dataOrder.warehouse_action = [...dataOrder.warehouse_action, key];
        }
    };

    const selectShipping = (key) => {
        if (dataOrder.shipping_action.includes(key)) {
            const updated = dataOrder.shipping_action.filter(item => item !== key);
            dataOrder.shipping_action = [...updated];
        } else {
            dataOrder.shipping_action = [...dataOrder.shipping_action, key];
        }
    };

    const selectPayment = (key) => {
        if (dataOrder.payment_action.includes(key)) {
            const updated = dataOrder.payment_action.filter(item => item !== key);
            dataOrder.payment_action = [...updated];
        } else {
            dataOrder.payment_action = [...dataOrder.payment_action, key];
        }
    };

    const getDetail = async () => {
        try {
            let uc = new OrdersUseCase();
            let res = await uc.fetchDetailInternal3(Number(id));
            if (res.status) {
                if (res.data) {
                    let actions = convertTaskInfoToAction(res.data.task_info);
                    let newObject = Object.assign(new DataCreateModalProcessOrderModel(), actions);
                    setDataOrder(newObject);
                }
            }
        } catch (error) {
            console.log(error)
        } 

    }


    const updateActionOrder = async (id: number | string, pay_type): Promise<any> => {
        try {
            let res: ResponseUseCase<any> = {
                status: false,
                data: undefined,
                message: "",
                localMessage: ""
            }

            let check = await validateSaveData()
            if (!check) {
                res.message = "Vui lòng chọn ít nhất 1 hành động";
            }

            let params = {
                order: {
                    pay_type: pay_type,
                    warehouse_action: dataOrder?.warehouse_action,
                    payment_action: dataOrder?.payment_action,
                    shipping_action: dataOrder?.shipping_action
                }
            }

            let resApi = await OrderAPI.updateOrderCreateBills(id, params);
            if (resApi.Status) {
                getDetail()
                res.status = true;
                res.message = resApi.Message;
                return res;
            }
            res.message = resApi.Message;
            return res;
        } catch (e) {
            console.log(e);

        }

    }
    return {
        clearData: clearData,
        dataOrder: dataOrder,
        updateActionOrder: updateActionOrder,
        selectPayment: selectPayment,
        selectShipping: selectShipping,
        selectWarehouse: selectWarehouse,
        bills,
    }
}

