import { makeObservable, observable } from "mobx";
import { observer } from "mobx-react";
import moment from "moment";
import React, { useEffect } from "react";
import { StatusSortWarehouse, TYPE_DATE } from "../../../based/assets";
import { IBaseContextType, useBaseContextProvider } from "../../../based/context";
import { ApproveCareOfflineContactModel, ApproveCareOfflineType, IUser } from "../../../models";
import { ApproveCareOfflineContactUseCase } from "../usecase";
import { useManagementApproveCareOfflineContactContext } from "./manager-approve-care-offline";

export class StatusTypeApproveCareOfflineContact {
    @observable type!: StatusSortWarehouse;
    @observable start?: string;
    @observable end?: string;
    @observable typeTime?: TYPE_DATE;
    constructor() {
        makeObservable(this);
    }
}
export class FilterApproveCareOfflineContactType {
    @observable status?: ApproveCareOfflineType[] = [
        ApproveCareOfflineType.ALL,
        ApproveCareOfflineType.VERIFICATION_STATUS_CORRECT,
        ApproveCareOfflineType.VERIFICATION_STATUS_INCORRECT
    ];
    @observable sort?: string = '-' + StatusSortWarehouse.created_at // "+"/"-" +  StatusSortContact
    @observable users?: IUser[] = []
    @observable types: StatusTypeApproveCareOfflineContact[] = [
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
export class ApproveCareOfflineContactContextType extends IBaseContextType<ApproveCareOfflineContactModel, FilterApproveCareOfflineContactType> {
}
export const ApproveCareOfflineContactContext = React.createContext<ApproveCareOfflineContactContextType | null>(null);

export function useApproveCareOfflineContactContext(): ApproveCareOfflineContactContextType {
    return React.useContext(ApproveCareOfflineContactContext) as ApproveCareOfflineContactContextType
}

interface IProviderProps {
    children?: React.ReactNode;
    type: ApproveCareOfflineType;
    target_object: "lead" | "customer";
}

const ApproveCareOfflineContactsProvider = observer(({ children, type, target_object }: IProviderProps) => {
    const context = useBaseContextProvider<FilterApproveCareOfflineContactType, ApproveCareOfflineContactModel>(
        new FilterApproveCareOfflineContactType(),
        request
    )
    const managerContext = useManagementApproveCareOfflineContactContext()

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
        filter: FilterApproveCareOfflineContactType,
        index,
        pageSize
    ): Promise<{ count: number; list: ApproveCareOfflineContactModel[]; offset: number }> {
        let uc = new ApproveCareOfflineContactUseCase();

        const newFilter = JSON.parse(JSON.stringify(filter));

        if (newFilter.types[1].typeTime !== TYPE_DATE.ALL) {
            newFilter[newFilter.types[1].type] = `${newFilter.types[1].start}${String(",")}${newFilter.types[1].end}`
        }
        else {
            newFilter[newFilter.types[1].type] = undefined;
        }

        if (type == ApproveCareOfflineType.ALL) {
            newFilter.status = null
        }
        if (type == ApproveCareOfflineType.VERIFICATION_STATUS_CORRECT) {

            newFilter.status = ApproveCareOfflineType.VERIFICATION_STATUS_CORRECT
        }
        if (type == ApproveCareOfflineType.VERIFICATION_STATUS_INCORRECT) {
            newFilter.status = ApproveCareOfflineType.VERIFICATION_STATUS_INCORRECT
        }


        return await uc.fetchInternal(
            {
                target_object,
                ...newFilter,
                // [newFilter.types[0].type]: `${filterDate?.start}${String(",")}${filterDate?.end}`,
            }, index, pageSize)
    }

    return <ApproveCareOfflineContactContext.Provider value={{ ...context }}>
        {children}
    </ApproveCareOfflineContactContext.Provider>
});
export { ApproveCareOfflineContactsProvider };

