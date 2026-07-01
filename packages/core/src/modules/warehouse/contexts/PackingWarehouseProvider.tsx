import { makeObservable, observable } from "mobx";
import { observer } from "mobx-react";
import moment from "moment";
import React, { useEffect } from "react";
import { StatusSortWarehouse, TYPE_DATE } from "../../../based/assets";
import { IBaseContextType, useBaseContextProvider } from "../../../based/context";
import { IUser } from "../../../models";
import { PackingWarehouseModel, WAREHOUSE_PACKING_TYPE } from "../../../models/warehouse-packing-model";
import { WarehousePackageUseCase } from "../usecase/warehouse-package";
import { useManagementPackingWarehousesContext } from "./management-packing-state-context";

export class PackingWarehouseContextType extends IBaseContextType<PackingWarehouseModel, FilterPackingWarehouseType> {
    setCreateOrUpdate?: (value: boolean) => void
}

class StatusFilterType {
    @observable type!: StatusSortWarehouse
    @observable start?: string
    @observable end?: string
    @observable typeTime?: TYPE_DATE
    constructor() {
        makeObservable(this)
    }
}

export class FilterPackingWarehouseType {
    @observable status = '1,2,3,4,5,6,7'
    @observable check_id?: string
    @observable users?: IUser[] = [];
    @observable reason_type?: WAREHOUSE_PACKING_TYPE = undefined;
    @observable users_created?: IUser[] = []
    @observable created_by_id?: string = undefined
    @observable users_packing?: IUser[] = []
    @observable packing_by_id?: string = undefined

    @observable sort?: string = '-' + StatusSortWarehouse.created_at // "+"/"-" +  StatusSortContact
    @observable types: StatusFilterType[] = [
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

interface IProviderProps {
    children?: React.ReactNode;
    type: WAREHOUSE_PACKING_TYPE;
}

export const PackingWarehouseContext = React.createContext<PackingWarehouseContextType | null>(null);

export const PackingWarehousesProvider = observer(({ children, type }: IProviderProps) => {
    const managerContext = useManagementPackingWarehousesContext()
    const context = useBaseContextProvider<FilterPackingWarehouseType, PackingWarehouseModel>(
        new FilterPackingWarehouseType(),
        request
    )

    React.useEffect(() => {
        context.onRefresh()
    }, [managerContext.filter?.start, managerContext.filter?.end]);

    React.useEffect(() => {
        if (managerContext.isRefreshing) {
            context.onRefresh()
        }
    }, [managerContext.isRefreshing])

    useEffect(() => {
        if (managerContext.filter?.start && managerContext.filter?.end) {
            context.filter.types[0].start = managerContext.filter?.start.format('DD-MM-YYYY');
            context.filter.types[0].end = managerContext.filter?.end.format('DD-MM-YYYY');
            context.onRefresh()
        }
    }, [managerContext.filter?.start, managerContext.filter?.end])

    async function request(
        filter: FilterPackingWarehouseType,
        index,
        pageSize
    ): Promise<{ count: number; list: PackingWarehouseModel[]; offset: number }> {
        let newFilter = {
            ...filter,
        }
        if (type !== WAREHOUSE_PACKING_TYPE.ALL) {
            newFilter.reason_type = type;
        }
        // if (newFilter.types[0].typeTime !== TYPE_DATE.ALL) {
        //     newFilter[newFilter.types[0].type] = `${newFilter.types[0].start}${String(',')}${newFilter.types[0].end}`
        // } else {
        //     newFilter[newFilter.types[0].type] = undefined
        // }
        let uc = new WarehousePackageUseCase();
        return await uc.fetchInternal({
            ...newFilter,
            [StatusSortWarehouse.created_at]: `${managerContext.filter?.start}${String(",")}${managerContext.filter?.end}`,
        }, index, pageSize);
    }

    return <PackingWarehouseContext.Provider value={{ ...context }}>
        {children}
    </PackingWarehouseContext.Provider>
})
