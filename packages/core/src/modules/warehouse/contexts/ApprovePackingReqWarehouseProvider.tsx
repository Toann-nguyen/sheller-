import { makeObservable, observable } from "mobx";
import { observer } from "mobx-react";
import moment from "moment";
import React, { useEffect } from "react";
import { StatusSortWarehouse, TYPE_DATE } from "../../../based/assets";
import { IBaseContextType, useBaseContextProvider } from "../../../based/context";
import { IUser } from "../../../models";
import { APPROVE_PACKING_REQ_WAREHOUSE_STATUS, ApprovePackingReqWarehouseModel, WAREHOUSE_APPROVE_PACKING_REQ_TYPE } from "../../../models/warehouse-approve-packing-req-model";
import { WarehouseApprovePackReqUseCase } from "../usecase";
import { useManagementPackingRequirementsWarehousesContext } from "./management-packing-requirements-context";
export class StatusFilterTypeApprovePackReq {
    @observable type!: StatusSortWarehouse;
    @observable start?: string;
    @observable end?: string;
    @observable typeTime?: TYPE_DATE;
    constructor() {
        makeObservable(this);
    }
}
export class FilterApprovePackingReqWarehouseType {
    @observable users_created?: IUser[] = []
    @observable created_by_id?: string = undefined
    @observable status?: APPROVE_PACKING_REQ_WAREHOUSE_STATUS[] = [
        APPROVE_PACKING_REQ_WAREHOUSE_STATUS.STATUS_WAIT_ACCEPTANCE,
        APPROVE_PACKING_REQ_WAREHOUSE_STATUS.STATUS_ACCEPTED,
        APPROVE_PACKING_REQ_WAREHOUSE_STATUS.STATUS_DISCUSSING,
        APPROVE_PACKING_REQ_WAREHOUSE_STATUS.STATUS_REFUSE,
    ];
    @observable sort?: string = '-' + StatusSortWarehouse.created_at // "+"/"-" +  StatusSortContact
    @observable types: StatusFilterTypeApprovePackReq[] = [
        {
            type: StatusSortWarehouse.created_at,
            start: moment().startOf("week").format('DD-MM-YYYY'),
            end: moment().endOf('week').format('DD-MM-YYYY')
        },
        {
            type: StatusSortWarehouse.callback_at,
            start: moment().add('year', -2).format('DD-MM-YYYY'),
            end: moment().add('year', 2).format('DD-MM-YYYY'),
            typeTime: TYPE_DATE.ALL
        }
    ]
    constructor() {
        makeObservable(this)
    }
}
export class ApprovePackingReqWarehouseContextType extends IBaseContextType<ApprovePackingReqWarehouseModel, FilterApprovePackingReqWarehouseType> {
}
export const ApprovePackingReqWarehouseContext = React.createContext<ApprovePackingReqWarehouseContextType | null>(null);

export function useWarehouseApprovePackReqContext(): ApprovePackingReqWarehouseContextType {
    return React.useContext(ApprovePackingReqWarehouseContext) as ApprovePackingReqWarehouseContextType
}

interface IProviderProps {
    children?: React.ReactNode;
    type: WAREHOUSE_APPROVE_PACKING_REQ_TYPE;
}

const ApprovePackingReqWarehousesProvider = observer(({ children, type }: IProviderProps) => {
    const context = useBaseContextProvider<FilterApprovePackingReqWarehouseType, ApprovePackingReqWarehouseModel>(
        new FilterApprovePackingReqWarehouseType(),
        request
    )
    const managerContext = useManagementPackingRequirementsWarehousesContext()

    React.useEffect(() => {
        context.onRefresh()
    }, []);

    useEffect(() => {
        if (managerContext.filter?.start && managerContext.filter?.end) {
            context.filter.types[0].start = managerContext.filter?.start.format('DD-MM-YYYY');
            context.filter.types[0].end = managerContext.filter?.end.format('DD-MM-YYYY');
            context.onRefresh()
        }
    }, [managerContext.filter?.start, managerContext.filter?.end])

    async function request(
        filter: FilterApprovePackingReqWarehouseType,
        index,
        pageSize
    ): Promise<{ count: number; list: ApprovePackingReqWarehouseModel[]; offset: number }> {
        let uc = new WarehouseApprovePackReqUseCase();
        const newFilter = JSON.parse(JSON.stringify(filter));
        if (newFilter.types[1].typeTime !== TYPE_DATE.ALL) {
            newFilter[newFilter.types[1].type] = `${newFilter.types[1].start}${String(",")}${newFilter.types[1].end}`
        }
        else {
            newFilter[newFilter.types[1].type] = undefined;
        }
        if (newFilter.status) {
            newFilter.status = newFilter.status.join(",") as any;
        }
        if (type !== WAREHOUSE_APPROVE_PACKING_REQ_TYPE.ALL) {
            newFilter.reason_type = type;
        }

        if (type === WAREHOUSE_APPROVE_PACKING_REQ_TYPE.WAIT_APPROVE) {
            newFilter.reason_type = undefined;
            newFilter.status = APPROVE_PACKING_REQ_WAREHOUSE_STATUS.STATUS_WAIT_ACCEPTANCE;
        }

        return await uc.fetchInternal(
            {
                ...newFilter,
                [newFilter.types[0].type]: `${newFilter.types[0].start}${String(",")}${newFilter.types[0].end}`,
            }, index, pageSize);
    }

    return <ApprovePackingReqWarehouseContext.Provider value={{ ...context }}>
        {children}
    </ApprovePackingReqWarehouseContext.Provider>
});
export { ApprovePackingReqWarehousesProvider };

