import React, { useContext, useState } from "react";
import { StatusAssign } from "../../../based/assets";
import { CustomerAPI } from "../../../based/servers";
import { CustomerModel, IUser, ResponseUseCase } from "../../../models";

export type RevokeMultiCustomerContextType = {
    listSalesSelected?: IUser[];
    reason?: string;
    setReason: (value: string) => void;
    onSubmitRevoke: () => Promise<ResponseUseCase<any>>;
    eviction?: 'eviction' | 'eviction_assign';
    setEviction: (value?: 'eviction' | 'eviction_assign') => void;
    assignQuick: boolean;
    setAssign: (value: boolean) => void;
    isLoading?: boolean;
}
export const RevokeMultiCustomersContext = React.createContext<RevokeMultiCustomerContextType>({
    listSalesSelected: [],
    reason: undefined,
    setReason: (value: string) => { throw Error("Function is not implement!"); },
    onSubmitRevoke: () => new Promise(() => { }),
    eviction: undefined,
    setEviction: (value: string | undefined) => { throw Error("Function is not implement!") },
    assignQuick: false,
    setAssign: (value: boolean) => { throw Error("Function is not implement!") },
    isLoading: undefined
});

export function useRevokeMultiCustomersContext(): RevokeMultiCustomerContextType {
    return useContext(RevokeMultiCustomersContext)
}

interface IProps {
    children: React.ReactNode;
    _listCustomer: CustomerModel[];
}

export function RevokeMultiCustomerProvider({ children, _listCustomer }: IProps) {
    const zoomUsValue = useProviderRevokeMultiCustomerContext(_listCustomer)
    return <RevokeMultiCustomersContext.Provider value={zoomUsValue}>{children}</RevokeMultiCustomersContext.Provider>
}

function useProviderRevokeMultiCustomerContext(_listCustomer: CustomerModel[]): RevokeMultiCustomerContextType {
    const [reason, setReason] = useState<string>();
    const [assignQuick, setAssign] = useState<boolean>(false);
    const [eviction, setEviction] = useState<'eviction' | 'eviction_assign'>(); //'eviction' | 'eviction_assign'
    const [isLoading, setLoading] = useState<boolean>(false);

    const onSubmitRevoke = async (): Promise<ResponseUseCase<any>> => {
        let res: ResponseUseCase<any> = {
            status: false,
            data: undefined,
            localMessage: "",
            message: "",
        }
        if (!reason) {
            res.localMessage = "error_enter_reason_revoke";
            return res;
        }

        let ids = _listCustomer.filter(x => x.state == StatusAssign.STATE_WAITING_CARE).map(x => x.id);
        let param = {
            customer_ids: ids,
            reason: reason,
        }
        setLoading(true);
        const resApi = await CustomerAPI.revokeCustomer(param);
        if (resApi.Status) {
            res.status = true;
            res.message = resApi.Message;
            setLoading(false);
            return res;
        }
        res.message = resApi.Message;
        setLoading(false);
        return res;
    }

    return {
        onSubmitRevoke: onSubmitRevoke,
        reason: reason, setReason: setReason,
        assignQuick: assignQuick, setAssign: setAssign,
        eviction: eviction, setEviction: setEviction,
        isLoading,
    }
}