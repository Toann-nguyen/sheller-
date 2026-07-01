import { makeObservable, observable } from "mobx";
import { observer } from "mobx-react";
import moment from "moment";
import React, { useEffect } from "react";
import { StatusSortWarehouse, TYPE_DATE } from "../../../based/assets";
import { IBaseContextType, useBaseContextProvider } from "../../../based/context";
import { IUser, IWarehouseAddress } from "../../../models";
import { APPROVE_REQ_TRANSFER_WAREHOUSE_STATUS, ApproveReqTransferWarehouseModel, WAREHOUSE_APPROVE_REQ_TRANSFER_TYPE } from "../../../models/warehouse-approve-req-transfer-model";
import { WarehouseApproveReqTransferUseCase } from "../usecase/warehouse-approve-req-transfer-usecase";
import { useManagementTransferRequirementsWarehousesContext } from "./management-req-transfer-warehouse-context";
export class StatusFilterTypeApproveReqTransfer {
    @observable type!: StatusSortWarehouse;
    @observable start?: string;
    @observable end?: string;
    @observable typeTime?: TYPE_DATE;
    constructor() {
        makeObservable(this);
    }
}
export class FilterApproveReqTransferWarehouseType {
    @observable users_created?: IUser[] = []
    @observable created_by_id?: string = undefined
    @observable to_warehouse_id?: string = undefined
    @observable warehouse?: IWarehouseAddress[] = [];
    @observable status?: APPROVE_REQ_TRANSFER_WAREHOUSE_STATUS[] = [
        APPROVE_REQ_TRANSFER_WAREHOUSE_STATUS.STATUS_WAIT_ACCEPTANCE,
        APPROVE_REQ_TRANSFER_WAREHOUSE_STATUS.STATUS_ACCEPTED,
        APPROVE_REQ_TRANSFER_WAREHOUSE_STATUS.STATUS_DISCUSSING,
        APPROVE_REQ_TRANSFER_WAREHOUSE_STATUS.STATUS_REFUSE,
    ];
    @observable sort?: string = '-' + StatusSortWarehouse.created_at // "+"/"-" +  StatusSortContact
    @observable types: StatusFilterTypeApproveReqTransfer[] = [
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
export class ApproveReqTransferWarehouseContextType extends IBaseContextType<ApproveReqTransferWarehouseModel, FilterApproveReqTransferWarehouseType> {
}
export const ApproveReqTransferWarehouseContext = React.createContext<ApproveReqTransferWarehouseContextType | null>(null);

export function useWarehouseApproveReqTransferContext(): ApproveReqTransferWarehouseContextType {
    return React.useContext(ApproveReqTransferWarehouseContext) as ApproveReqTransferWarehouseContextType
}

interface IProviderProps {
    children?: React.ReactNode;
    type: WAREHOUSE_APPROVE_REQ_TRANSFER_TYPE;
}

const ApproveReqTransferWarehousesProvider = observer(({ children, type }: IProviderProps) => {
    const context = useBaseContextProvider<FilterApproveReqTransferWarehouseType, ApproveReqTransferWarehouseModel>(
        new FilterApproveReqTransferWarehouseType(),
        request
    )
    const managerContext = useManagementTransferRequirementsWarehousesContext()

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
        filter: FilterApproveReqTransferWarehouseType,
        index,
        pageSize
    ): Promise<{ count: number; list: ApproveReqTransferWarehouseModel[]; offset: number }> {
        let uc = new WarehouseApproveReqTransferUseCase();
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
        if (type !== WAREHOUSE_APPROVE_REQ_TRANSFER_TYPE.ALL) {
            newFilter.reason_type = type;
        }

        if (type === WAREHOUSE_APPROVE_REQ_TRANSFER_TYPE.WAIT_APPROVE) {
            newFilter.reason_type = undefined;
            newFilter.status = WAREHOUSE_APPROVE_REQ_TRANSFER_TYPE.WAIT_APPROVE;
        }


        return await uc.fetchInternal(
            {
                ...newFilter,
                [newFilter.types[0].type]: `${newFilter.types[0].start}${String(",")}${newFilter.types[0].end}`,
            }, index, pageSize);
    }

    return <ApproveReqTransferWarehouseContext.Provider value={{ ...context }}>
        {children}
    </ApproveReqTransferWarehouseContext.Provider>
});
export { ApproveReqTransferWarehousesProvider };

