

import { observer } from "mobx-react";
import React, { useContext, useEffect, useState } from "react";
import { AddvanceSettingAPI } from '../../../based/servers';
import { ResponseUseCase } from "../../../models/response-usecase-model";

import { makeObservable, observable } from "mobx";
import { IUser } from "../../../models/user-model";

export class DataApproveRole {
    @observable quote: IUser[] = [];
    @observable contracts: IUser[] = [];
    @observable order: IUser[] = [];

    constructor() {
        makeObservable(this);
    }
}

export const ApproveRoleContext = React.createContext<ApproveRoleContextType>({
    data: new DataApproveRole(),
    onSubmit: () => new Promise<any>(() => { }),
})

export type ApproveRoleContextType = {
    data: DataApproveRole,
    onSubmit: () => Promise<any>
}

export function useApproveRoleContext(): ApproveRoleContextType {
    return useContext(ApproveRoleContext)
}

interface IProps {
    children: React.ReactNode
}

export const ApproveRoleProvider = observer(({ children }: IProps) => {
    const zoomUsValue = useProviderApproveRole(ApproveRoleContext)
    return <ApproveRoleContext.Provider value={zoomUsValue}>{children}</ApproveRoleContext.Provider>
})

function useProviderApproveRole(context): ApproveRoleContextType {
    const [data, setData] = useState<DataApproveRole>(new DataApproveRole());

    const initData = async () => {
        let resData = await getDataApproveRole();
        console.log("resData", resData);
        if (resData) {
            data.quote = resData.quote.map((item) => {
                return {
                    id: item.id,
                    fullname: item.fullname,
                    username: item.username,
                    avatar_image_id: item.avatar_image_id,
                    is_notificated: item.is_notificated == 1 ? true : false
                }

            })
            data.contracts = resData.contract.map((item) => {
                return {
                    id: item.id,
                    fullname: item.fullname,
                    username: item.username,
                    avatar_image_id: item.avatar_image_id,
                    is_notificated: item.is_notificated == 1 ? true : false
                }
            })
            data.order = resData.order.map((item) => {
                return {
                    id: item.id,
                    fullname: item.fullname,
                    username: item.username,
                    avatar_image_id: item.avatar_image_id,
                    is_notificated: item.is_notificated == 1 ? true : false
                }
            })
        }
    }

    useEffect(() => {
        initData()
    }, [])

    const getDataApproveRole = async () => {
        let res = await AddvanceSettingAPI.getApproveRole();
        if (res.Status) {
            return res.Data.data[0].value
        }
        return null
    }


    const onSubmit = async (): Promise<ResponseUseCase<any>> => {

        let res: ResponseUseCase<any> = {
            status: false,
            data: undefined,
            message: undefined
        }
        let params = {
            quote: data.quote.map((item) => {
                return {
                    id: item.id,
                    fullname: item.fullname,
                    username: item.username,
                    avatar_image_id: item.avatar_image_id,
                    is_notificated: item.is_notificated ? 1 : 0
                }
            }),
            contract: data.contracts.map((item) => {
                return {
                    id: item.id,
                    fullname: item.fullname,
                    username: item.username,
                    avatar_image_id: item.avatar_image_id,
                    is_notificated: item.is_notificated ? 1 : 0
                }
            }),
            order: data.order.map((item) => {
                return {
                    id: item.id,
                    fullname: item.fullname,
                    username: item.username,
                    avatar_image_id: item.avatar_image_id,
                    is_notificated: item.is_notificated ? 1 : 0
                }
            })
        };

        let resApi = await AddvanceSettingAPI.postApproveRole(params);
        if (resApi.Status) {
            initData()
            res.status = true
            res.message = resApi.Message
        } else {
            res.status = false
            res.message = resApi.Message
        }
        return res
    }

    return {
        data: data,
        onSubmit

    }
}

