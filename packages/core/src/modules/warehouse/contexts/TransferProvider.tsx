import { makeObservable, observable } from "mobx"
import { observer } from "mobx-react"
import moment from "moment"
import React, { useEffect } from "react"
import { StatusSortWarehouse, TYPE_DATE } from "../../../based/assets"
import { IBaseContextType, useBaseContextProvider } from "../../../based/context"
import { IUser, IWarehouseAddress } from "../../../models"
import { TRANSFER_TYPE, TransferModel } from "../../../models/transfer-model"
import { TransferUsecase } from "../usecase/transfer-usecase"
import { useManagementTransferWarehouseWarehousesContext } from "./management-transfer-warehouse-context"

class StatusFilterTransferType {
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
    type: TRANSFER_TYPE;
}

export class FilterTransferType {
    @observable status?= '1,2,3,4,5,6'
    @observable include?= 'items'
    @observable checker_id?: string
    @observable users?: IUser[] = []
    @observable users_created?: IUser[] = []
    @observable created_by_id?: string = undefined
    @observable to_warehouse_id?: string = undefined
    @observable warehouse?: IWarehouseAddress[] = [];
    @observable sort?: string = '-' + StatusSortWarehouse.created_at // "+"/"-" +  StatusSortContact
    @observable types: StatusFilterTransferType[] = [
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

export class TransferContextType extends IBaseContextType<TransferModel, FilterTransferType> {
    setCreateOrUpdate?: (value: boolean) => void
}

export const TransferContext = React.createContext<TransferContextType | null>(null);

export const TransferProvider = observer(({ children, type }: IProviderProps) => {
    const context = useBaseContextProvider<FilterTransferType, TransferModel>(
        new FilterTransferType(),
        request
    )
    const managementContext = useManagementTransferWarehouseWarehousesContext()

    React.useEffect(() => {
        context.onRefresh()
    }, []);

    React.useEffect(() => {
        if (managementContext.isRefreshing) {
            context.onRefresh()
        }
    }, [managementContext.isRefreshing])

    useEffect(() => {
        if (managementContext.filter?.start && managementContext.filter?.end) {
            context.filter.types[0].start = managementContext.filter?.start.format('DD-MM-YYYY');
            context.filter.types[0].end = managementContext.filter?.end.format('DD-MM-YYYY');
            context.onRefresh()
        }
    }, [managementContext.filter?.start, managementContext.filter?.end])

    async function request(
        filter: FilterTransferType,
        index,
        pageSize
    ): Promise<{ count: number; list: TransferModel[]; offset: number }> {
        const uc = new TransferUsecase()
        if (filter.types[0].typeTime !== TYPE_DATE.ALL) {
            filter[filter.types[0].type] = `${filter.types[0].start}${String(',')}${filter.types[0].end}`
        } else {
            filter[filter.types[0].type] = undefined
        }

        return await uc.fetchInternal(
            {
                ...filter,
                [filter.types[0].type]: `${filter.types[0].start}${String(',')}${filter.types[0].end}`,
                reason_type: type !== 0 ? type : undefined
            },
            index,
            pageSize
        )
    }

    return <TransferContext.Provider value={{ ...context }}>
        {children}
    </TransferContext.Provider>
})