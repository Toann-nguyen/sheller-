import { makeObservable, observable } from 'mobx'
import { observer } from 'mobx-react'
import moment from 'moment'
import * as React from 'react'
import { useContext } from 'react'
import { ShippingAPI } from '../../../based/servers'
import { CodAndFeeModel, ResponseUseCase } from '../../../models'

export class ManagementCodAndFeesContextType {
    filter?: FilterManagementCodAndFeesType;
    itemUpdate?: CodAndFeeModel;
    setItemUpdate!: (value) => void;
    setFilter!: (value) => void;
    isCreateOrUpdate?: boolean;
    setCreateOrUpdate!: (value) => void;
    onRefresh!: () => void;
    onDeleteBill!: (id: number) => Promise<ResponseUseCase<any>>;
    isRefreshing?: boolean;
}

export class FilterManagementCodAndFeesType {
    @observable start?: string = moment().startOf('month').format('DD-MM-YYYY')
    @observable end?: string = moment().endOf('month').format('DD-MM-YYYY')
    constructor() {
        makeObservable(this);
    }
}

interface IProviderProps {
    children: React.ReactChild
}

export const ManagementCodAndFeesContext = React.createContext<ManagementCodAndFeesContextType>(
    {
        filter: undefined,
        setFilter: (value) => { throw "" },
        itemUpdate: undefined,
        setItemUpdate: (value) => { throw "" },
        isCreateOrUpdate: undefined,
        setCreateOrUpdate: (value: boolean) => { throw "" },
        onRefresh: () => { },
        onDeleteBill: (id) => new Promise(() => { }),
        isRefreshing: undefined
    }
)

export function useManagementCodAndFeesContext(): ManagementCodAndFeesContextType {
    return useContext(ManagementCodAndFeesContext)
}

export const ManagementCodAndFeesProvider = observer(({ children }: IProviderProps) => {
    const data = useProviderManagementCodAndFeesContext()


    return <ManagementCodAndFeesContext.Provider value={data}>
        {children}
    </ManagementCodAndFeesContext.Provider>
})

const useProviderManagementCodAndFeesContext = (): ManagementCodAndFeesContextType => {
    const [itemUpdate, setItemUpdate] = React.useState<CodAndFeeModel>()
    const [filter, setFilter] = React.useState<FilterManagementCodAndFeesType>(new FilterManagementCodAndFeesType())
    const [isCreateOrUpdate, setCreateOrUpdate] = React.useState<boolean>(false)
    const [isRefreshing, setRefreshing] = React.useState<boolean>(false)
    const onRefresh = () => {
        setRefreshing(true);
        setTimeout(() => {
            setRefreshing(false)
        }, 1000)
    }
    const onDeleteBill = async (id: number) => {
        let res: ResponseUseCase<any> = {
            status: false,
            data: undefined,
            message: "",
        }

        let resApi = await ShippingAPI.deleteForControlBIll(id);
        if (resApi.Status) {
            res.status = true
            res.message = resApi.Message
        }
        res.message = resApi.Message
        return res;
    }

    return {
        filter,
        setFilter,
        itemUpdate,
        setItemUpdate,
        isCreateOrUpdate,
        setCreateOrUpdate,
        isRefreshing,
        onDeleteBill,
        onRefresh,
    }
}
