import React, { useContext, useState } from "react";
import { ContactAPI } from "../../../based/servers";
import { ContactModel, IUser, ResponseUseCase } from "../../../models";
import { ContactUseCase } from "../usecase";

export type AssignOneContactContextType = {
    lead?: ContactModel;
    setLead?: (value: ContactModel) => void;
    listSalesSelected?: IUser[];
    onChangeListSalesSelected?: (list: IUser[]) => void;
    onSubmitAssign: () => Promise<ResponseUseCase<any>>;
    reason?: string;
    setReason: (value: string) => void;
    onSubmitRevoke: (params: any) => Promise<ResponseUseCase<any>>;
    eviction?: 'eviction' | 'eviction_assign';
    setEviction: (value?: 'eviction' | 'eviction_assign') => void;
    assignQuick: boolean;
    setAssign: (value: boolean) => void;
    onSubmitRevokeAssign: () => Promise<ResponseUseCase<any>>;
    isLoading?: boolean;
}
export const AssignOneContactsContext = React.createContext<AssignOneContactContextType>({
    lead: undefined,
    setLead: (value: ContactModel) => { throw Error("Function is not implement!"); },
    listSalesSelected: [],
    onChangeListSalesSelected: (list: IUser[]) => { throw Error("Function is not implement!") },
    onSubmitAssign: () => new Promise(() => { }),
    reason: undefined,
    setReason: (value: string) => { throw Error("Function is not implement!"); },
    onSubmitRevoke: (params: any) => new Promise(() => { }),
    eviction: undefined,
    setEviction: (value: string | undefined) => { throw Error("Function is not implement!") },
    assignQuick: false,
    setAssign: (value: boolean) => { throw Error("Function is not implement!") },
    onSubmitRevokeAssign: () => new Promise(() => { }),
    isLoading: undefined
});

export function useAssignOneContactsContext(): AssignOneContactContextType {
    return useContext(AssignOneContactsContext)
}

interface IProps {
    children: React.ReactNode;
    contact: ContactModel;
}

export function AssignOneContactProvider({ children, contact }: IProps) {
    const zoomUsValue = useProviderAssignOneContactContext(contact)
    return <AssignOneContactsContext.Provider value={zoomUsValue}>{children}</AssignOneContactsContext.Provider>
}

function useProviderAssignOneContactContext(contact: ContactModel): AssignOneContactContextType {
    const [listSalesSelected, setListSalesSelected] = useState<IUser[]>([])
    const [lead, setLead] = useState<ContactModel>()
    const [reason, setReason] = useState<string>()
    const [assignQuick, setAssign] = useState<boolean>(false);
    const [eviction, setEviction] = useState<'eviction' | 'eviction_assign'>(); //'eviction' | 'eviction_assign'
    const [isLoading, setLoading] = useState<boolean>(false);

    const getDetailContact = async () => {
        let uc = new ContactUseCase();
        let res = await uc.fetchDetailInternal(String(contact.id));
        if (res.status) {
            return res.data;
        }
        return undefined;
    }

    const onChangeListSalesSelected = (list: IUser[]) => {
        setListSalesSelected(list)
    }

    const onSubmitAssign = async (): Promise<ResponseUseCase<any>> => {
        let res: ResponseUseCase<any> = {
            status: false,
            data: undefined,
            message: "",
            localMessage: ""
        }

        if (listSalesSelected.length === 0) {
            res.localMessage = "error_enter_assign_user";
            return res;
        }

        let param = {
            lead_id: lead?.id,
            employee_id: listSalesSelected[0]?.id,
        }
        setLoading(true);
        const resApi = await ContactAPI.assignOneContact(param);
        if (resApi.Status) {
            res.status = true;
            res.message = resApi.Message;
            let resContact = await getDetailContact();
            if (resContact) {
                Object.assign(contact, resContact)
                setAssign(false)
            }
            setLoading(false);
            return res;
        }
        setLoading(false);
        res.message = resApi.Message;
        return res;
    }

    const onSubmitRevoke = async (params: any): Promise<ResponseUseCase<any>> => {
        let res: ResponseUseCase<any> = {
            status: false,
            data: undefined,
            message: "",
        }

        let payload = {
            lead_ids: [lead?.id],
            reason: params.reason
        }
        setLoading(true);
        const resApi = await ContactAPI.revokeContact(payload);
        if (resApi.Status) {
            res.status = true;
            res.message = resApi.Message;
            let resContact = await getDetailContact();
            if (resContact) {
                Object.assign(contact, resContact)
                setEviction(undefined)
            }
            setLoading(false);
            return res;
        }
        res.message = resApi.Message;
        setLoading(false);
        return res;
    }

    const onSubmitRevokeAssign = async (): Promise<ResponseUseCase<any>> => {
        let res: ResponseUseCase<any> = {
            status: false,
            data: undefined,
            message: "",
            localMessage: ""
        }

        if (listSalesSelected.length === 0) {
            res.localMessage = "error_enter_assign_revoke";
            return res;
        }

        let param = {
            data: [{
                lead_ids: [lead?.id],
                employee_id: listSalesSelected[0]?.id,
            }]
        }
        setLoading(true);
        const resApi = await ContactAPI.revokeAssignContact(param);
        if (resApi.Status) {
            res.status = true;
            res.message = resApi.Message;
            let resContact = await getDetailContact();
            if (resContact) {
                Object.assign(contact, resContact)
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
        lead: lead, setLead: setLead,
        onChangeListSalesSelected: onChangeListSalesSelected,
        onSubmitAssign: onSubmitAssign,
        onSubmitRevoke: onSubmitRevoke,
        reason: reason, setReason: setReason,
        assignQuick: assignQuick, setAssign: setAssign,
        eviction: eviction, setEviction: setEviction,
        onSubmitRevokeAssign: onSubmitRevokeAssign,
        isLoading,
    }
}