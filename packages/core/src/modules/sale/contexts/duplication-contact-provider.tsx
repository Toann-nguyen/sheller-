import { makeObservable, observable } from "mobx";
import { observer } from "mobx-react";
import moment from "moment";
import React, { useEffect } from "react";
import { StatusSortWarehouse, TYPE_DATE } from "../../../based/assets";
import { IBaseContextType, useBaseContextProvider } from "../../../based/context";
import { DuplicationContactModel, IUser, STATUS_HISTORIES_CONTACT } from "../../../models";
import { DuplicationContactUseCase } from "../usecase";
import { useManagementDuplicationContactContext } from "./manager-duplication-contact";
export class StatusDuplicationTypeDuplicationContact {
    @observable type!: StatusSortWarehouse;
    @observable start?: string;
    @observable end?: string;
    @observable typeTime?: TYPE_DATE;
    constructor() {
        makeObservable(this);
    }
}
export class FilterDuplicationContactType {
    @observable status?: STATUS_HISTORIES_CONTACT[] = [
        STATUS_HISTORIES_CONTACT.LEAD_IMPORT_HISTORY_STATUS_ALL,
        STATUS_HISTORIES_CONTACT.LEAD_IMPORT_HISTORY_STATUS_DUPLICATE_CHECKED,
        STATUS_HISTORIES_CONTACT.LEAD_IMPORT_HISTORY_STATUS_IMPORTED,
        STATUS_HISTORIES_CONTACT.LEAD_IMPORT_HISTORY_STATUS_ERROR,
        STATUS_HISTORIES_CONTACT.LEAD_IMPORT_HISTORY_STATUS_DUPLICATE_CHECKING,
    ];
    @observable sort?: string = '-' + StatusSortWarehouse.created_at // "+"/"-" +  StatusSortContact
    @observable users?: IUser[] = []
    @observable types: StatusDuplicationTypeDuplicationContact[] = [
        {
            type: StatusSortWarehouse.created_at,
            start: moment().add(-30, "day").format('YYYY-MM-DD'),
            end: moment().format('YYYY-MM-DD'),
        },
    ]
    constructor() {
        makeObservable(this)
    }
}
export class DuplicationContactContextType extends IBaseContextType<DuplicationContactModel, FilterDuplicationContactType> {
}
export const DuplicationContactContext = React.createContext<DuplicationContactContextType | null>(null);

export function useDuplicationContactContext(): DuplicationContactContextType {
    return React.useContext(DuplicationContactContext) as DuplicationContactContextType
}

interface IProviderProps {
    children?: React.ReactNode;
    type: STATUS_HISTORIES_CONTACT;
}

const DuplicationContactsProvider = observer(({ children, type }: IProviderProps) => {
    const context = useBaseContextProvider<FilterDuplicationContactType, DuplicationContactModel>(
        new FilterDuplicationContactType(),
        request
    )
    const managerContext = useManagementDuplicationContactContext()

    React.useEffect(() => {
        context.onRefresh()
    }, []);

    useEffect(() => {
        if (managerContext.filter?.types && managerContext?.filter.types[0].start && managerContext.filter.types[0].end) {
            context.filter.types[0].start = managerContext.filter.types[0].start;
            context.filter.types[0].end = managerContext.filter.types[0].end;
            context.onRefresh()
        }
    }, [managerContext.filter?.types[0].start, managerContext.filter?.types[0].end])


    async function request(
        filter: FilterDuplicationContactType,
        index,
        pageSize
    ): Promise<{ count: number; list: DuplicationContactModel[]; offset: number }> {
        let uc = new DuplicationContactUseCase();

        const newFilter = JSON.parse(JSON.stringify(filter));

        newFilter[newFilter.types[0].type] = `${newFilter.types[0].start}${String(",")}${newFilter.types[0].end}`

        if (type == STATUS_HISTORIES_CONTACT.LEAD_IMPORT_HISTORY_STATUS_ALL) {
            newFilter.status = null
        }
        if (type == STATUS_HISTORIES_CONTACT.LEAD_IMPORT_HISTORY_STATUS_DUPLICATE_CHECKED) {

            newFilter.status = STATUS_HISTORIES_CONTACT.LEAD_IMPORT_HISTORY_STATUS_DUPLICATE_CHECKED
        }
        if (type == STATUS_HISTORIES_CONTACT.LEAD_IMPORT_HISTORY_STATUS_DUPLICATE_CHECKING) {
            newFilter.status = STATUS_HISTORIES_CONTACT.LEAD_IMPORT_HISTORY_STATUS_DUPLICATE_CHECKING
        }
        if (type == STATUS_HISTORIES_CONTACT.LEAD_IMPORT_HISTORY_STATUS_IMPORTED) {
            newFilter.status = STATUS_HISTORIES_CONTACT.LEAD_IMPORT_HISTORY_STATUS_IMPORTED
        }
        if (type == STATUS_HISTORIES_CONTACT.LEAD_IMPORT_HISTORY_STATUS_IMPORTING) {
            newFilter.status = STATUS_HISTORIES_CONTACT.LEAD_IMPORT_HISTORY_STATUS_IMPORTING
        }
        if (type == STATUS_HISTORIES_CONTACT.LEAD_IMPORT_HISTORY_STATUS_ERROR) {
            newFilter.status = STATUS_HISTORIES_CONTACT.LEAD_IMPORT_HISTORY_STATUS_ERROR
        }


        return await uc.fetchInternal(
            {
                ...newFilter,
            }, index, pageSize)
    }

    return <DuplicationContactContext.Provider value={{ ...context }}>
        {children}
    </DuplicationContactContext.Provider>
});
export { DuplicationContactsProvider };

