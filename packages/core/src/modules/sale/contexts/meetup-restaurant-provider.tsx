
import { makeObservable, observable } from 'mobx';
import { observer } from 'mobx-react';
import moment from 'moment';
import * as React from 'react';
import { StatusFilterContact, StatusSortContact, TYPE_DATE } from '../../../based/assets';
import { IBaseContextType, useBaseContextProvider } from '../../../based/context';
import { AddressType } from '../../../models/meetup-detail-model';
import { MeetupRestaurantUsecase } from '../usecase/meetup-restaurant-usecase';

class MeetupRestaurantStatusFilterType {
    @observable type!: StatusFilterContact;
    @observable start?: string;
    @observable end?: string;
    @observable typeTime?: TYPE_DATE;
    constructor() {
        makeObservable(this);
    }
}

export class MeetupRestaurantContextType extends IBaseContextType<AddressType, MeetupRestaurantFilterType> {

};

export class MeetupRestaurantFilterType {
    @observable province_gso_id?: number[] = []
    @observable sort?: string = '-' + StatusSortContact.created_at; // "+"/"-" +  StatusSortContact
    @observable types: MeetupRestaurantStatusFilterType[] = [{
        type: StatusFilterContact.created_at,
        start: moment().startOf('month').format('DD-MM-YYYY'),
        end: moment().endOf('month').format('DD-MM-YYYY'),
    },
    {
        type: StatusFilterContact.callback_at,
        start: moment().add('year', -2).format('DD-MM-YYYY'),
        end: moment().add('year', 2).format('DD-MM-YYYY'),
        typeTime: TYPE_DATE.ALL
    },
    ]
    constructor() {
        makeObservable(this);
    }
};

interface IProviderProps {
    children: React.ReactChild
}

export const MeetupRestaurantContext = React.createContext<MeetupRestaurantContextType | null>(null);

const MeetupRestaurantProvider = observer(({ children }: IProviderProps) => {
    const context = useBaseContextProvider<MeetupRestaurantFilterType, AddressType>(new MeetupRestaurantFilterType(), request);

    React.useEffect(() => {
        context.onRefresh()
    }, []);


    async function request(filter: MeetupRestaurantFilterType, index, pageSize): Promise<{ count: number, list: AddressType[], offset: number }> {
        const uc = new MeetupRestaurantUsecase();
        const newFilter = JSON.parse(JSON.stringify(filter));
        console.log("newFilter", newFilter);

        if (newFilter.province_gso_id) {
            newFilter.province_gso_id = newFilter.province_gso_id.join(",") as any;
        }
        return await uc.processList({
            ...newFilter,
        }, index, pageSize);
    }



    return < MeetupRestaurantContext.Provider value={{
        ...context,
    }}>
        {children}
    </ MeetupRestaurantContext.Provider >
})
export { MeetupRestaurantProvider };

