
import { makeObservable, observable } from 'mobx';
import { observer } from 'mobx-react';
import * as React from 'react';
import { StatusSortBill } from '../../../../based/assets';
import { IBaseContextType, IContextFilter, useBaseContextProvider } from '../../../../based/context';
import { PROPS_MINING_APPROSAL_STATUS, RealEstateAPI, UserAPI } from '../../../../based/servers';
import { MiningApprosalModel, ProjectRealEstateModel, ResponseUseCase } from '../../../../models';
import { PropsMiningApprosalUseCase } from '../../usecase';
import { useManagementMiningApprosalContext } from './management-mining-approsal-context';

export class MiningApprosalFilterType extends IContextFilter {
    @observable sort: string = '-' + StatusSortBill.created_at;
    @observable status?: PROPS_MINING_APPROSAL_STATUS = undefined;
    @observable project: ProjectRealEstateModel[] = [];
    @observable project_id: number[] = [];
    @observable users_created: any[] = [];
    @observable created_by_id: number[] = [];
    constructor() {
        super();
        makeObservable(this);
    }
};

export class MiningApprosalContextType extends IBaseContextType<MiningApprosalModel, MiningApprosalFilterType> {
    itemView?: boolean;
    setItemView!: (value: boolean) => void;
    cancelMining!: (id: number) => Promise<ResponseUseCase<any>>;
    getDetail!: (id: number) => Promise<void>;
    dataDetail?: MiningApprosalModel;
    setDataDetail!: (value: MiningApprosalModel) => void;
};

export const MiningApprosalContext = React.createContext<MiningApprosalContextType | null>(null);

interface IProviderProps {
    children: React.ReactNode,
    tab?: PROPS_MINING_APPROSAL_STATUS
}

export const useMiningApprosalContext = (): MiningApprosalContextType => {
    return React.useContext(MiningApprosalContext) as MiningApprosalContextType;
}

const MiningApprosalProvider = observer(({ children, tab }: IProviderProps) => {
    const context = useBaseContextProvider<MiningApprosalFilterType, MiningApprosalModel>(new MiningApprosalFilterType(), request);
    const { isRefreshing, tabActive } = useManagementMiningApprosalContext();
    const [itemView, setItemView] = React.useState(false);
    const [dataDetail, setDataDetail] = React.useState<MiningApprosalModel>(new MiningApprosalModel());
    React.useEffect(() => {
        if (isRefreshing) {
            context.onRefresh()
        }
    }, [isRefreshing])

    React.useEffect(() => {
        context.onRefresh()
    }, [tabActive])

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


    async function request(filter: MiningApprosalFilterType, index: number, pageSize: number): Promise<{ count: number, list: MiningApprosalModel[], offset: number }> {

        if (tab) {
            filter.status = tab;
        }
        const uc = new PropsMiningApprosalUseCase();
        return await uc.fetchInternal({
            ...filter,
        }, index, pageSize);
    }

    const cancelMining = async (id: number) => {
        let res: ResponseUseCase<any> = {
            status: false,
            data: undefined,
            message: undefined
        }

        let resApi = await RealEstateAPI.cancelMiningApprosal(id, {})
        if (resApi.Status) {
            res.status = true
            res.message = resApi.Message
        } else {
            res.status = false
            res.message = resApi.Message
        }
        return res
    }

    const getDetail = async (id: number) => {
        let resApi = await RealEstateAPI.detailMiningApprosal(id)
        if (resApi.Status) {
            const newData = new MiningApprosalModel();
            Object.assign(dataDetail, { ...newData, ...resApi.Data.data });
        }
    }


    return <MiningApprosalContext.Provider value={{
        ...context,
        itemView,
        setItemView,
        cancelMining,
        getDetail,
        dataDetail,
        setDataDetail
    }}>
        {children}
    </MiningApprosalContext.Provider >
})
export { MiningApprosalProvider };

