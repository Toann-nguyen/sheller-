import { makeAutoObservable, observable } from 'mobx';
import { observer } from "mobx-react";
import React, { useContext, useEffect, useState } from "react";
import { IBill, OrderAPI } from '../../../based/servers';
import { OrdersUseCase } from '../../sale/usecase/orders-usecase';

export class DataAcceptOrderInWarehouseModel {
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

export const AcceptOrderInWarehouseContext = React.createContext<AcceptOrderInWarehouseContextType>({
    dataOrder: new DataAcceptOrderInWarehouseModel(),
    updateActionOrder: (id: number | string, pay_type: string) => Promise.resolve(),
    clearData: () => { },
    selectWarehouse: (key: number) => { },
    selectShipping: (key: number) => { },
    selectPayment: (key: number) => { },
    bills: []
})

export type AcceptOrderInWarehouseContextType = {
    dataOrder: DataAcceptOrderInWarehouseModel
    updateActionOrder: (id: number | string, pay_type: string) => Promise<any>;
    clearData: () => void;
    selectWarehouse: (key: number) => void,
    selectShipping: (key: number) => void,
    selectPayment: (key: number) => void,
    bills: IBill[];
}

export function useAcceptOrderInWarehouseContext(): AcceptOrderInWarehouseContextType {
    return useContext(AcceptOrderInWarehouseContext)
}

interface IProps {
    children: React.ReactNode
    id?: any
}

export const AcceptOrderInWarehouseProvider = observer(({ children, id, }: IProps) => {
    const zoomUsValue = useProviderAcceptOrderInWarehouseContext(id,)
    return <AcceptOrderInWarehouseContext.Provider value={zoomUsValue}>{children}</AcceptOrderInWarehouseContext.Provider>
})

function useProviderAcceptOrderInWarehouseContext(id): AcceptOrderInWarehouseContextType {
    const [dataOrder, setDataOrder] = useState<DataAcceptOrderInWarehouseModel>(new DataAcceptOrderInWarehouseModel())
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
        if (dataOrder.warehouse_action.length === 0) {
            dataOrder.err_warehouse = 'err_warehouse';
            isCheck = false;
        }
        if (dataOrder.shipping_action.length === 0) {
            dataOrder.err_shipping = 'err_shipping';
            isCheck = false;
        }
        if (dataOrder.payment_action.length === 0) {
            dataOrder.err_payment = 'err_payment';
            isCheck = false;
        }
        return isCheck;
    };
    const initDataUpdate = async () => {
        let resDetail = await getDetailModalProcessOrder(id);
        dataOrder.warehouse_action = resDetail?.warehouse_action ? [...resDetail.warehouse_action] : [];
        dataOrder.payment_action = resDetail?.payment_action ? [...resDetail.payment_action] : [];
        dataOrder.shipping_action = resDetail?.shipping_action ? [...resDetail.shipping_action] : [];
    }

    useEffect(() => {
        initDataUpdate()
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

    const getDetailModalProcessOrder = async (id) => {
        let resDetail = await OrderAPI.detailOrders(id)
        if (resDetail.Status) {
            return resDetail.Data.data;
        }
        return undefined;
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

    useEffect(() => {
        getDetail()
    }, [id])

    const getDetail = async () => {
        try {
            let uc = new OrdersUseCase();
            let res = await uc.fetchDetailInternal3(Number(id));
            if (res.status) {
                if (res.data) {
                    let actions = convertTaskInfoToAction(res.data.task_info);
                    let newObject = Object.assign(new DataAcceptOrderInWarehouseModel(), actions);
                    setDataOrder(newObject);
                }
            }
        } catch (error) {
            console.log(error)
        }

    }

    const updateActionOrder = async (id: number | string, pay_type): Promise<any> => {
        try {
            let res = {
                status: false,
                data: undefined,
                message: "",
            }
            let params = {
                order_ids: [id],
                warehouse_action: dataOrder.warehouse_action,
                payment_action: dataOrder.payment_action,
                shipping_action: dataOrder.shipping_action
            }


            let resApi = await OrderAPI.acceptOrderInWarehouse(params);
            if (resApi.Status) {
                initDataUpdate()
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
        bills
    }
}

