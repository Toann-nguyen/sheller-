import React, { useContext, useState } from "react";
import { StatusAssign } from "../../../based/assets";
import { ContactAPI } from "../../../based/servers";
import { ContactModel, IUser, ResponseUseCase } from "../../../models";

export type RevokeMultiContactContextType = {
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
export const RevokeMultiContactsContext = React.createContext<RevokeMultiContactContextType>({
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

export function useRevokeMultiContactsContext(): RevokeMultiContactContextType {
    return useContext(RevokeMultiContactsContext)
}

interface IProps {
    children: React.ReactNode;
    _listContact: ContactModel[];
}

export function RevokeMultiContactProvider({ children, _listContact }: IProps) {
    const zoomUsValue = useProviderRevokeMultiContactContext(_listContact)
    return <RevokeMultiContactsContext.Provider value={zoomUsValue}>{children}</RevokeMultiContactsContext.Provider>
}

function useProviderRevokeMultiContactContext(_listContact: ContactModel[]): RevokeMultiContactContextType {
    const [reason, setReason] = useState<string>();
    const [assignQuick, setAssign] = useState<boolean>(false);
    const [eviction, setEviction] = useState<'eviction' | 'eviction_assign'>(); //'eviction' | 'eviction_assign'
    const [isLoading, setLoading] = useState<boolean>(false);

    const onSubmitRevoke = async (): Promise<ResponseUseCase<any>> => {
        let res: ResponseUseCase<any> = {
            status: false,
            data: undefined,
            message: "",
        }

        let ids = _listContact.filter(x => x.state == StatusAssign.STATE_WAITING_CARE).map(x => x.id);
        let param = {
            lead_ids: ids,
            reason: reason,
        }
        setLoading(true);
        const resApi = await ContactAPI.revokeContact(param);
        if (resApi.Status) {
            res.status = true;
            res.message = resApi.Message;
            setLoading(false);
            return res;
        }
        setLoading(false);
        res.message = resApi.Message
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