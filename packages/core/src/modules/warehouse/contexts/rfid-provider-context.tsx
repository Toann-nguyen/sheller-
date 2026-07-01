import { makeObservable, observable } from "mobx"
import { observer } from "mobx-react"
import React from "react"
import { StatusSortWarehouse, TYPE_DATE } from "../../../based/assets"
import { IBaseContextType, useBaseContextProvider } from "../../../based/context"
import { RFIDModel } from "../../../models"
import { RFIDUsecase } from "../usecase/rfid-usecase"
import { useManagementRFIDContext } from "./management-rfid-provider-context"

class StatusFilterRFIDType {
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
    type: number;
}

export class FilterRFIDType {
    // @observable status? = '1,2,3,4,5,6'
    // @observable include? = 'items'
    // @observable checker_id?: string
    // @observable users?: IUser[] = []
    // @observable users_created?: IUser[] = []
    // @observable created_by_id?: string = undefined
    // @observable to_warehouse_id?: string = undefined
    // @observable warehouse?: IWarehouseAddress[] = [];
    @observable sort?: string = '-' + StatusSortWarehouse.created_at // "+"/"-" +  StatusSortContact
    // @observable types: StatusFilterRFIDType[] = [
    //     {
    //         type: StatusSortWarehouse.created_at,
    //         start: moment().startOf("week").format('DD-MM-YYYY'),
    //         end: moment().endOf('week').format('DD-MM-YYYY')
    //     },
    //     // {
    //     //     type: StatusSortWarehouse.callback_at,
    //     //     start: moment().add('year', -2).format('DD-MM-YYYY'),
    //     //     end: moment().add('year', 2).format('DD-MM-YYYY'),
    //     //     typeTime: TYPE_DATE.ALL
    //     // }
    // ]
    constructor() {
        makeObservable(this)
    }
}

export class RFIDContextType extends IBaseContextType<RFIDModel, FilterRFIDType> {
    setCreateOrUpdate?: (value: boolean) => void
}

export const RFIDContext = React.createContext<RFIDContextType | null>(null);

export const RFIDProvider = observer(({ children, type }: IProviderProps) => {
    let managementContext = useManagementRFIDContext();
    const context = useBaseContextProvider<FilterRFIDType, RFIDModel>(
        new FilterRFIDType(),
        request
    )

    React.useEffect(() => {
        context.onRefresh()
    }, []);

    React.useEffect(() => {
        if (managementContext.isRefreshing) {
            context.onRefresh()
        }
    }, [managementContext.isRefreshing])

    // useEffect(() => {
    //     if (managementContext.filter?.start && managementContext.filter?.end) {
    //         context.filter.types[0].start = managementContext.filter?.start.format('DD-MM-YYYY');
    //         context.filter.types[0].end = managementContext.filter?.end.format('DD-MM-YYYY');
    //         context.onRefresh()
    //     }
    // }, [managementContext.filter?.start, managementContext.filter?.end])

    async function request(
        filter: FilterRFIDType,
        index,
        pageSize
    ): Promise<{ count: number; list: RFIDModel[]; offset: number }> {
        const uc = new RFIDUsecase()
        // if (filter.types[0].typeTime !== TYPE_DATE.ALL) {
        //     filter[filter.types[0].type] = `${filter.types[0].start}${String(',')}${filter.types[0].end}`
        // } else {
        //     filter[filter.types[0].type] = undefined
        // }

        return await uc.fetchInternal(
            {
                ...filter,
                // [filter.types[0].type]: `${filter.types[0].start}${String(',')}${filter.types[0].end}`,
                status: type !== 0 ? type : undefined
            },
            index,
            pageSize
        )
    }

    return <RFIDContext.Provider value={{ ...context }}>
        {children}
    </RFIDContext.Provider>
})