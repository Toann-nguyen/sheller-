import { makeObservable, observable } from "mobx";
import { observer } from "mobx-react";
import moment from "moment";
import React, { useEffect } from "react";
import { StatusSortWarehouse, TYPE_DATE } from "../../../based/assets";
import { IBaseContextType, useBaseContextProvider } from "../../../based/context";
import { ApproveCareOfflineStatus, ApproveCareOfflineType, CareOfflineModel, IUser } from "../../../models";
import { CareOfflineUseCase } from "../usecase";
import { useManagementCareOfflineContext } from "./manage-care-offline";

export class StatusTypeApproveCareOffline {
    @observable type!: StatusSortWarehouse;
    @observable start?: string;
    @observable end?: string;
    @observable typeTime?: TYPE_DATE;
    constructor() {
        makeObservable(this);
    }
}
export class FilterCareOfflineType {
    @observable verification_status?: ApproveCareOfflineStatus[] = [
        ApproveCareOfflineStatus.NEW,
        ApproveCareOfflineStatus.DOING,
        ApproveCareOfflineStatus.DONE
    ];
    @observable sort?: string = '-' + StatusSortWarehouse.created_at // "+"/"-" +  StatusSortContact
    @observable users?: IUser[] = []
    @observable types: StatusTypeApproveCareOffline[] = [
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
export class CareOfflineTypeContext extends IBaseContextType<CareOfflineModel, FilterCareOfflineType> {
}
export const CareOfflineContextProvider = React.createContext<CareOfflineTypeContext | null>(null);

export function useCareOfflineContext(): CareOfflineTypeContext {
    return React.useContext(CareOfflineContextProvider) as CareOfflineTypeContext
}

interface IProviderProps {
    children?: React.ReactNode;
    type: ApproveCareOfflineType;
}

const CareOfflineMeetupProvider = observer(({ children, type }: IProviderProps) => {
    const context = useBaseContextProvider<FilterCareOfflineType, CareOfflineModel>(
        new FilterCareOfflineType(),
        request
    )
    const managerContext = useManagementCareOfflineContext()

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
        filter: FilterCareOfflineType,
        index,
        pageSize
    ): Promise<{ count: number; list: CareOfflineModel[]; offset: number }> {
        let uc = new CareOfflineUseCase();

        const newFilter = JSON.parse(JSON.stringify(filter));

        if (newFilter.types[1].typeTime !== TYPE_DATE.ALL) {
            newFilter[newFilter.types[1].type] = `${newFilter.types[1].start}${String(",")}${newFilter.types[1].end}`
        }
        else {
            newFilter[newFilter.types[1].type] = undefined;
        }

        if (type == ApproveCareOfflineType.ALL) {
            newFilter.verification_status = null
        }
        if (type == ApproveCareOfflineType.VERIFICATION_STATUS_CORRECT) {

            newFilter.verification_status = ApproveCareOfflineType.VERIFICATION_STATUS_CORRECT
        }
        if (type == ApproveCareOfflineType.VERIFICATION_STATUS_INCORRECT) {
            newFilter.verification_status = ApproveCareOfflineType.VERIFICATION_STATUS_INCORRECT
        }


        return await uc.fetchInternal(
            {
                ...newFilter,
                // [newFilter.types[0].type]: `${filterDate?.start}${String(",")}${filterDate?.end}`,
            }, index, pageSize)
    }

    return <CareOfflineContextProvider.Provider value={{ ...context }}>
        {children}
    </CareOfflineContextProvider.Provider>
});
export { CareOfflineMeetupProvider };

