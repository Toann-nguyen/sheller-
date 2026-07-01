import React, { useContext, useState } from "react";
import { CustomerAPI } from "../../../based/servers";
import { CustomerModel, IUser, ResponseUseCase } from "../../../models";
import { CustomerUsecase } from "../usecase/customer-usecase";

export type AssignOneCustomerContextType = {
    customers?: CustomerModel;
    setCustomers?: (value: CustomerModel) => void;
    listCustomerSelected?: IUser[];
    onChangeListCustomerSelected?: (list: IUser[]) => void;
    onSubmitAssign: () => Promise<ResponseUseCase<any>>;
    reason?: string;
    setReason: (value: string) => void;
    onSubmitRevoke: () => Promise<ResponseUseCase<any>>;
    eviction?: 'eviction' | 'eviction_assign';
    setEviction: (value?: 'eviction' | 'eviction_assign') => void;
    assignQuick: boolean;
    setAssign: (value: boolean) => void;
    onSubmitRevokeAssign: () => Promise<ResponseUseCase<any>>;
    isLoading?: boolean;
}
export const AssignOneCustomersContext = React.createContext<AssignOneCustomerContextType>({
    customers: undefined,
    setCustomers: (value: CustomerModel) => { throw Error("Function is not implement!"); },
    listCustomerSelected: [],
    onChangeListCustomerSelected: (list: IUser[]) => { throw Error("Function is not implement!") },
    onSubmitAssign: () => new Promise(() => { }),
    reason: undefined,
    setReason: (value: string) => { throw Error("Function is not implement!"); },
    onSubmitRevoke: () => new Promise(() => { }),
    eviction: undefined,
    setEviction: (value: string | undefined) => { throw Error("Function is not implement!") },
    assignQuick: false,
    setAssign: (value: boolean) => { throw Error("Function is not implement!") },
    onSubmitRevokeAssign: () => new Promise(() => { }),
    isLoading: undefined
});

export function useAssignOneCustomersContext(): AssignOneCustomerContextType {
    return useContext(AssignOneCustomersContext)
}

interface IProps {
    children: React.ReactNode;
    customer: CustomerModel;
}

export function AssignOneCustomerProvider({ children, customer }: IProps) {
    const zoomUsValue = useProviderAssignOneCustomerContext(customer)
    return <AssignOneCustomersContext.Provider value={zoomUsValue}>{children}</AssignOneCustomersContext.Provider>
}

function useProviderAssignOneCustomerContext(customer: CustomerModel): AssignOneCustomerContextType {
    const [listCustomerSelected, setListCustomerSelected] = useState<IUser[]>([])
    const [customers, setCustomers] = useState<CustomerModel>()
    const [reason, setReason] = useState<string>()
    const [assignQuick, setAssign] = useState<boolean>(false);
    const [eviction, setEviction] = useState<'eviction' | 'eviction_assign'>(); //'eviction' | 'eviction_assign'
    const [isLoading, setLoading] = useState<boolean>(false);

    const getDetailCustomer = async () => {
        let uc = new CustomerUsecase();
        let res = await uc.fetchDetailInternal(String(customer.id));
        if (res.status) {
            return res.data;
        }
        return undefined;
    }

    const onChangeListCustomerSelected = (list: IUser[]) => {
        setListCustomerSelected(list)
    }

    const onSubmitAssign = async (): Promise<ResponseUseCase<any>> => {
        let res: ResponseUseCase<any> = {
            status: false,
            data: undefined,
            message: "",
            localMessage: "",
        }

        if (listCustomerSelected.length === 0) {
            res.localMessage = "error_enter_assign_user";
            return res;
        }

        let param = {
            customer_id: customers?.id,
            employee_id: listCustomerSelected[0]?.id,
        }
        setLoading(true);
        const resApi = await CustomerAPI.assignOneCustomer(param);
        if (resApi.Status) {
            res.status = true;
            res.message = resApi.Message;
            let resCustomer = await getDetailCustomer();
            if (resCustomer) {
                Object.assign(customer, resCustomer)
                setAssign(false)
            }
            setLoading(false);
            return res;
        }
        setLoading(false);
        res.message = resApi.Message;
        return res;
    }

    const onSubmitRevoke = async (): Promise<ResponseUseCase<any>> => {
        let res: ResponseUseCase<any> = {
            status: false,
            data: undefined,
            message: "",
            localMessage: "",
        }
        if (!reason) {
            res.localMessage = "error_enter_reason_revoke";
            return res;
        }

        let param = {
            customer_ids: [customers?.id],
        }
        setLoading(true);
        const resApi = await CustomerAPI.revokeCustomer(param);
        if (resApi.Status) {
            res.status = true;
            res.message = resApi.Message;
            let resCustomer = await getDetailCustomer();
            if (resCustomer) {
                Object.assign(customer, resCustomer)
                setEviction(undefined)
            }
            setLoading(false);
            return res;
        }
        setLoading(false);
        res.message = resApi.Message;
        return res;
    }

    const onSubmitRevokeAssign = async (): Promise<ResponseUseCase<any>> => {
        let res: ResponseUseCase<any> = {
            status: false,
            data: undefined,
            message: "",
            localMessage: "",
        }

        if (listCustomerSelected.length === 0) {
            res.localMessage = "error_enter_assign_revoke";
            return res;
        }

        let param = {
            data: [{
                customer_ids: [customers?.id],
                employee_id: listCustomerSelected[0]?.id,
            }]
        }
        setLoading(true);
        const resApi = await CustomerAPI.revokeAssignCustomer(param);
        if (resApi.Status) {
            res.status = true;
            res.message = resApi.Message;
            let resCustomer = await getDetailCustomer();
            if (resCustomer) {
                Object.assign(customer, resCustomer)
                setEviction(undefined)
            }
            setLoading(false);
            return res;
        }
        setLoading(false);
        res.message = resApi.Message;
        return res;
    }

    return {
        customers: customers, setCustomers: setCustomers,
        onChangeListCustomerSelected: onChangeListCustomerSelected,
        onSubmitAssign: onSubmitAssign,
        onSubmitRevoke: onSubmitRevoke,
        reason: reason, setReason: setReason,
        assignQuick: assignQuick, setAssign: setAssign,
        eviction: eviction, setEviction: setEviction,
        onSubmitRevokeAssign: onSubmitRevokeAssign,
        isLoading,
    }
}