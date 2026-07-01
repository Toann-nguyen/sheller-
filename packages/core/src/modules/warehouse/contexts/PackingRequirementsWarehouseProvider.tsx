import { makeObservable, observable } from "mobx";
import { observer } from "mobx-react";
import moment from "moment";
import React, { useEffect } from "react";
import { StatusSortWarehouse, TYPE_DATE } from "../../../based/assets";
import { IBaseContextType, useBaseContextProvider } from "../../../based/context";
import { IUser } from "../../../models/user-model";
import { PACKING_REQUIREMENTS_WAREHOUSE_STATUS, PackingRequirementsWarehouseModel, WAREHOUSE_PACKING_REQUIREMENTS_TYPE } from "../../../models/warehouse-packing-requirements-model";
import { WarehousePackingRequirementsUseCase } from "../usecase/warehouse-packing-requirements-usecase";
import { useManagementPackingRequirementsWarehousesContext } from "./management-packing-requirements-context";

export class PackingRequirementsWarehouseContextType extends IBaseContextType<PackingRequirementsWarehouseModel, FilterPackingRequirementsWarehouseType> {
    setCreateOrUpdate?: (value: boolean) => void
}

export class StatusFilterTypePackReq {
    @observable type!: StatusSortWarehouse;
    @observable start?: string;
    @observable end?: string;
    @observable typeTime?: TYPE_DATE;
    @observable users_created?: IUser[] = []
    @observable created_by_id?: string = undefined
    constructor() {
        makeObservable(this);
    }
}

export class FilterPackingRequirementsWarehouseType {
    @observable status?: PACKING_REQUIREMENTS_WAREHOUSE_STATUS[] = [
        PACKING_REQUIREMENTS_WAREHOUSE_STATUS.STATUS_WAIT_ACCEPTANCE,
        PACKING_REQUIREMENTS_WAREHOUSE_STATUS.STATUS_ACCEPTED,
        PACKING_REQUIREMENTS_WAREHOUSE_STATUS.STATUS_DISCUSSING,
        PACKING_REQUIREMENTS_WAREHOUSE_STATUS.STATUS_CANCELED,
        PACKING_REQUIREMENTS_WAREHOUSE_STATUS.STATUS_REFUSE,
        PACKING_REQUIREMENTS_WAREHOUSE_STATUS.STATUS_DRAFT];
    @observable deliver_man_id?: string;
    @observable users?: IUser[] = [];
    @observable created_by_id?: string;
    @observable users_created?: IUser[] = [];
    @observable sort?: string = '-' + StatusSortWarehouse.created_at // "+"/"-" +  StatusSortContact
    @observable types: StatusFilterTypePackReq[] = [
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
    type: WAREHOUSE_PACKING_REQUIREMENTS_TYPE
}

export const PackingRequirementsWarehouseContext = React.createContext<PackingRequirementsWarehouseContextType | null>(null);

export const PackingRequirementsWarehousesProvider = observer(({ children, type }: IProviderProps) => {
    const managerContext = useManagementPackingRequirementsWarehousesContext()
    const context = useBaseContextProvider<FilterPackingRequirementsWarehouseType, PackingRequirementsWarehouseModel>(
        new FilterPackingRequirementsWarehouseType(),
        request
    )

    React.useEffect(() => {
        context.onRefresh()
    }, []);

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
        filter: FilterPackingRequirementsWarehouseType,
        index,
        pageSize
    ): Promise<{ count: number; list: PackingRequirementsWarehouseModel[]; offset: number }> {
        let uc = new WarehousePackingRequirementsUseCase();
        const newFilter = JSON.parse(JSON.stringify(filter));
        if (newFilter.types[0].typeTime !== TYPE_DATE.ALL) {
            newFilter[newFilter.types[0].type] = `${newFilter.types[0].start}${String(",")}${newFilter.types[0].end}`
        }
        else {
            newFilter[newFilter.types[0].type] = undefined;
        }
        if (newFilter.status) {
            newFilter.status = newFilter.status.join(",") as any;
        }
        if (type !== WAREHOUSE_PACKING_REQUIREMENTS_TYPE.ALL) {
            newFilter.reason_type = type;
        }

        if (type === WAREHOUSE_PACKING_REQUIREMENTS_TYPE.WAIT_APPROVE) {
            newFilter.reason_type = undefined;
            newFilter.status = WAREHOUSE_PACKING_REQUIREMENTS_TYPE.WAIT_APPROVE;
        }

        return await uc.fetchInternal(
            {
                ...newFilter,
                [newFilter.types[0].type]: `${newFilter.types[0].start}${String(",")}${newFilter.types[0].end}`,
            }, index, pageSize);
    }

    return <PackingRequirementsWarehouseContext.Provider value={{ ...context }}>
        {children}
    </PackingRequirementsWarehouseContext.Provider>
})