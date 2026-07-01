import { makeObservable, observable } from 'mobx'
import { observer } from 'mobx-react'
import moment from 'moment'
import * as React from 'react'
import { useContext } from 'react'
import { StatusSortWarehouse, TYPE_DATE } from '../../../based/assets'
import { DeviceRFIDModel } from '../../../models/device-rfid-model'
import { ManagerDeviceRFIDUseCase } from '../usecase'

export class ManagementRFIDWarehouseStatusFilterType {
    @observable type!: StatusSortWarehouse;
    @observable start?: string;
    @observable end?: string;
    @observable typeTime?: TYPE_DATE;
    constructor() {
        makeObservable(this);
    }
}

export class ManagementRFIDContextType {
    filter?: FilterManagementRFIDType;
    itemUpdate?: any;
    setItemUpdate!: (value) => void;
    isCreateOrUpdate?: boolean;
    setCreateOrUpdate!: (value) => void;
    onRefresh!: () => void;
    isRefreshing?: boolean;
    isAllocation?: boolean;
    setAllocation!: (value: boolean) => void;
    isRollback?: boolean;
    setRollback!: (value: boolean) => void;
    listDeviceRFID?: DeviceRFIDModel[];
}

export class FilterManagementRFIDType {
    @observable start?: moment.Moment = moment().startOf("week");
    @observable end?: moment.Moment = moment().endOf("week");
    @observable type?: any;
    @observable types: ManagementRFIDWarehouseStatusFilterType[] = [{
        type: StatusSortWarehouse.created_at,
        start: moment().add('month', -3).startOf('month').format('DD-MM-YYYY'),
        end: moment().endOf('month').format('DD-MM-YYYY'),
    }]
    constructor() {
        makeObservable(this);
    }
}

interface IProviderProps {
    children: React.ReactNode
}

export const ManagementRFIDContext = React.createContext<ManagementRFIDContextType>(
    {
        filter: undefined,
        itemUpdate: undefined,
        setItemUpdate: (value) => { throw "" },
        isCreateOrUpdate: undefined,
        setCreateOrUpdate: (value: boolean) => { throw "" },
        onRefresh: () => { },
        isRefreshing: undefined,
        isAllocation: undefined,
        setAllocation: (value: boolean) => { throw "" },
        isRollback: undefined,
        setRollback: (value: boolean) => { throw "" },
        listDeviceRFID: [],
    }
)

export function useManagementRFIDContext(): ManagementRFIDContextType {
    return useContext(ManagementRFIDContext)
}

export const ManagementRFIDProvider = observer(({ children }: IProviderProps) => {
    const data = useProviderManagementRFIDContext()

    return <ManagementRFIDContext.Provider value={data}>
        {children}
    </ManagementRFIDContext.Provider>
})

const useProviderManagementRFIDContext = (): ManagementRFIDContextType => {
    const [itemUpdate, setItemUpdate] = React.useState<any>();
    const [filter, setFilter] = React.useState<FilterManagementRFIDType>(new FilterManagementRFIDType())
    const [isCreateOrUpdate, setCreateOrUpdate] = React.useState<boolean>(false)
    const [isAllocation, setAllocation] = React.useState<boolean>(false)
    const [isRollback, setRollback] = React.useState<boolean>(false)
    const [isRefreshing, setRefreshing] = React.useState<boolean>(false);
    const [listDeviceRFID, setListDeviceRFID] = React.useState<DeviceRFIDModel[]>([])

    const getListRFID = async () => {
        let uc = new ManagerDeviceRFIDUseCase();
        let res = await uc.fetchInternal({}, 1, 1000);
        setListDeviceRFID(res.list)
    }

    React.useEffect(() => {
        getListRFID()
    }, [])

    const onRefresh = () => {
        setRefreshing(true);
        setTimeout(() => {
            getListRFID();
            setRefreshing(false)
        }, 1000)
    }
    return {
        filter,
        itemUpdate,
        setItemUpdate,
        isCreateOrUpdate,
        setCreateOrUpdate,
        onRefresh,
        isRefreshing,
        isAllocation,
        setAllocation,
        isRollback,
        setRollback,
        listDeviceRFID,
    }
}
