import { makeObservable, observable } from "mobx";
import { observer } from "mobx-react";
import React from "react";
import { StatusWarehouse, TYPE_DATE } from "../../../based/assets";
import { IBaseContextType, useBaseContextProvider } from "../../../based/context";
import { TypeAddressMeetup } from "../../../models";
import { AddressType } from "../../../models/meetup-detail-model";
import { MeetupUseCase } from "../usecase/meetup-usecase";

export class StatusFilterTypeAddressMeetup {
    @observable name!: StatusWarehouse;
    @observable start?: string;
    @observable end?: string;
    @observable typeTime?: TYPE_DATE;
    constructor() {
        makeObservable(this);
    }
}

export class FilterListAddressMeetupType {
    @observable province_gso_id?: number[] = []
    @observable sort?: string = '-' + StatusWarehouse.name // "+"/"-" +  StatusSortContact
    constructor() {
        makeObservable(this)
    }
}
export class ListAddressMeetupContextType extends IBaseContextType<AddressType, FilterListAddressMeetupType> {
}
export const ListAddressMeetupContext = React.createContext<ListAddressMeetupContextType | null>(null);

export function useListAddressMeetupContext(): ListAddressMeetupContextType {
    return React.useContext(ListAddressMeetupContext) as ListAddressMeetupContextType
}

interface IProviderProps {
    children?: React.ReactNode;
    type: TypeAddressMeetup;
    lead_id?: number;
    customer_id?: number;
}

const ListAddressMeetupsProvider = observer(({ children, type, lead_id, customer_id }: IProviderProps) => {
    const context = useBaseContextProvider<FilterListAddressMeetupType, AddressType>(
        new FilterListAddressMeetupType(),
        request
    )

    React.useEffect(() => {
        context.onRefresh()
    }, []);



    async function request(
        filter: FilterListAddressMeetupType,
        index,
        pageSize,
    ): Promise<{ count: number; list: AddressType[]; offset: number }> {
        let uc = new MeetupUseCase();
        const newFilter = JSON.parse(JSON.stringify(filter));

        if (newFilter.province_gso_id) {
            newFilter.province_gso_id = newFilter.province_gso_id.join(",") as any;
        }

        // if (newFilter.status) {
        //     newFilter.status = newFilter.status.join(",") as any;
        // }

        return await uc.fetchInternal({
            ...newFilter,
            // [newFilter.types[0].type]: `${newFilter.types[0].start}${String(",")}${newFilter.types[0].end}`,
        }, index, pageSize, type, lead_id, customer_id);
    }

    return <ListAddressMeetupContext.Provider value={{ ...context }}>
        {children}
    </ListAddressMeetupContext.Provider>
});
export { ListAddressMeetupsProvider };

