
import { makeObservable, observable } from 'mobx';
import { observer } from 'mobx-react';
import * as React from 'react';
import { StatusSortBill } from '../../../../based/assets';
import { IBaseContextType, IContextFilter, useBaseContextProvider } from '../../../../based/context';
import { PROPS_MINING_APPROSAL_STATUS, UserAPI } from '../../../../based/servers';
import { MiningApprosalModel, WrappingDataMiningApprosalModel } from '../../../../models';
import { PropsMiningApprosalUseCase } from '../../usecase';

export class ApprovalMiningFilterType extends IContextFilter {
    @observable sort: string = '-' + StatusSortBill.created_at;
    @observable status: PROPS_MINING_APPROSAL_STATUS[] |  any = [PROPS_MINING_APPROSAL_STATUS.STATUS_APPROVAL, PROPS_MINING_APPROSAL_STATUS.STATUS_APPROVAL_APPROVED, PROPS_MINING_APPROSAL_STATUS.STATUS_APPROVAL_REJECTED];
    constructor() {
        super();
        makeObservable(this);
    }
};

export class ApprovalMiningContextType extends IBaseContextType<MiningApprosalModel, ApprovalMiningFilterType> {
    wrappingData?: WrappingDataMiningApprosalModel[]
};

export const ApprovalMiningContext = React.createContext<ApprovalMiningContextType | null>(null);

interface IProviderProps {
    children: React.ReactNode,
    filterCustom?: any
    isWrapping?: boolean
}

export const useApprovalMiningContext = (): ApprovalMiningContextType => {
    return React.useContext(ApprovalMiningContext) as ApprovalMiningContextType;
}

const ApprovalMiningProvider = observer(({ children, filterCustom, isWrapping }: IProviderProps) => {
    const context = useBaseContextProvider<ApprovalMiningFilterType, MiningApprosalModel>(new ApprovalMiningFilterType(), request);
    React.useEffect(() => {
        context.onRefresh()
    }, [])

    React.useEffect(() => {
        mappingData(context.data)
    }, [context.data])

    const mappingData = async (data: MiningApprosalModel[]) => {
        let listUsserIds: any = []
        data.forEach(el => {
            el.approvals?.forEach(approval => {
                listUsserIds.push(approval.id)
            })
        })

        let res = await UserAPI.getUser({ id: listUsserIds.join(',') })
        if (res.Status) {
            data.map(el => {
                el.approvals?.map(approval => {
                    let user = res.Data.data.find((user: any) => user.id == approval.id)
                    if (user) {
                        approval.email = user.email
                        approval.roles = user.roles
                    }
                })
            })
        }
        return data
    }


    async function request(filter: ApprovalMiningFilterType, index: number, pageSize: number): Promise<{ count: number, list: MiningApprosalModel[], offset: number }> {

        if(filterCustom) {
            filter = { ...filterCustom}
        }

        const uc = new PropsMiningApprosalUseCase();
        return await uc.fetchInternal({
            ...filter,
        }, index, pageSize);
    }

    return <ApprovalMiningContext.Provider value={{
        ...context
    }}>
        {children}
    </ApprovalMiningContext.Provider >
})
export { ApprovalMiningProvider };

