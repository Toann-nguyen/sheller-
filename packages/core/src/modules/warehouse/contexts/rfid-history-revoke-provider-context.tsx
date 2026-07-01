import { makeObservable, observable } from "mobx"
import { observer } from "mobx-react"
import moment from "moment"
import React from "react"
import { StatusSortWarehouse, TYPE_DATE } from "../../../based/assets"
import { IBaseContextType, useBaseContextProvider } from "../../../based/context"
import { IUser, IWarehouseAddress } from "../../../models"
import { RFIDHistoryRevokeUsecase } from "../usecase/rfid-history-revoke-usecase"

class StatusFilterRFIDHistoryRevokeType {
    @observable type!: StatusSortWarehouse
    @observable start?: string
    @observable end?: string
    @observable typeTime?: TYPE_DATE
    constructor() {
        makeObservable(this)
    }
}

interface IProviderProps {
    children?: React.ReactNode;
}

export class FilterRFIDHistoryRevokeType {
    @observable status? = '1,2,3,4,5,6'
    @observable include? = 'items'
    @observable checker_id?: string
    @observable users?: IUser[] = []
    @observable users_created?: IUser[] = []
    @observable created_by_id?: string = undefined
    @observable to_warehouse_id?: string = undefined
    @observable warehouse?: IWarehouseAddress[] = [];
    @observable sort?: string = '-' + StatusSortWarehouse.created_at // "+"/"-" +  StatusSortContact
    @observable types: StatusFilterRFIDHistoryRevokeType[] = [
        {
            type: StatusSortWarehouse.created_at,
            start: moment().startOf("week").format('DD-MM-YYYY'),
            end: moment().endOf('week').format('DD-MM-YYYY')
        },
        // {
        //     type: StatusSortWarehouse.callback_at,
        //     start: moment().add('year', -2).format('DD-MM-YYYY'),
        //     end: moment().add('year', 2).format('DD-MM-YYYY'),
        //     typeTime: TYPE_DATE.ALL
        // }
    ]
    constructor() {
        makeObservable(this)
    }
}

export class RFIDHistoryRevokeContextType extends IBaseContextType<any, FilterRFIDHistoryRevokeType> {
    setCreateOrUpdate?: (value: boolean) => void
}

export const RFIDHistoryRevokeContext = React.createContext<RFIDHistoryRevokeContextType | null>(null);

export const RFIDHistoryRevokeProvider = observer(({ children }: IProviderProps) => {
    const context = useBaseContextProvider<FilterRFIDHistoryRevokeType, any>(
        new FilterRFIDHistoryRevokeType(),
        request
    )

    React.useEffect(() => {
        context.onRefresh()
    }, []);

    async function request(
        filter: FilterRFIDHistoryRevokeType,
        index,
        pageSize
    ): Promise<{ count: number; list: any[]; offset: number }> {
        const uc = new RFIDHistoryRevokeUsecase()
        if (filter.types[0].typeTime !== TYPE_DATE.ALL) {
            filter[filter.types[0].type] = `${filter.types[0].start}${String(',')}${filter.types[0].end}`
        } else {
            filter[filter.types[0].type] = undefined
        }

        return await uc.fetchInternal(
            {
                ...filter,
                [filter.types[0].type]: `${filter.types[0].start}${String(',')}${filter.types[0].end}`,
            },
            index,
            pageSize
        )
    }

    return <RFIDHistoryRevokeContext.Provider value={{ ...context }}>
        {children}
    </RFIDHistoryRevokeContext.Provider>
})