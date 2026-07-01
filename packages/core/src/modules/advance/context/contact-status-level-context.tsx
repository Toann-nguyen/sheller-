import { makeAutoObservable, observable } from 'mobx';
import { observer } from "mobx-react";
import moment from 'moment';
import React, { useContext, useEffect } from "react";
import { StatusAdvance, TYPE_DATE } from "../../../based/assets";
import { IBaseContextType, useBaseContextProvider } from "../../../based/context";
import { IProduct } from '../../../based/servers';
import { IUser, LeadLevelSetModel } from '../../../models';
import { ContactLevelStatusUsecase } from '../usecase';

export class ContactLevelStatusContextType extends IBaseContextType<LeadLevelSetModel, FilterContactLevelSetType> {

}

class StatusFilterType {
    @observable type!: StatusAdvance
    @observable start?: string
    @observable end?: string
    @observable typeTime?: TYPE_DATE
    constructor() {
        makeAutoObservable(this)
    }
}

class FilterContactLevelSetType {
    @observable is_active?: number = 1
    @observable create_by: IUser[] = []
    @observable product?: IProduct = undefined
    @observable created_by_id?: string = undefined
    @observable product_ids?: number = undefined
    @observable sort?: string = '-' + StatusAdvance.created_at
    @observable types: StatusFilterType[] = [
        {
            type: StatusAdvance.created_at,
            start: moment().add('month', -3).startOf('month').format('DD-MM-YYYY'),
            end: moment().endOf('month').format('DD-MM-YYYY')
        },
        {
            type: StatusAdvance.callback_at,
            start: moment().add('year', -2).format('DD-MM-YYYY'),
            end: moment().add('year', 2).format('DD-MM-YYYY'),
            typeTime: TYPE_DATE.ALL
        }
    ]
    constructor() {
        makeAutoObservable(this)
    }
}

interface IProviderProps {
    children: React.ReactNode
    onSelect?: (items: LeadLevelSetModel[]) => void
}

export function useContactStatusLevelContext(): ContactLevelStatusContextType {
    return useContext(ContactStatusLevelContext) as ContactLevelStatusContextType
}

export const ContactStatusLevelContext = React.createContext<ContactLevelStatusContextType | null>(null)
export const ContactStatusLevelProvider = observer(({ children, onSelect }: IProviderProps) => {
    const context = useBaseContextProvider<FilterContactLevelSetType, LeadLevelSetModel>(
        new FilterContactLevelSetType(),
        request,
    )
    useEffect(() => {
        context.onRefresh()
    }, [])

    useEffect(() => {
        if (onSelect) {
            onSelect(context.dataSelect)
        }
    }, [onSelect, context.dataSelect])


    async function request(
        filter: FilterContactLevelSetType,
        index,
        pageSize
    ): Promise<{ count: number; offset: number; list: LeadLevelSetModel[] }> {
        const uc = new ContactLevelStatusUsecase()
        if (filter.types[1].typeTime !== TYPE_DATE.ALL) {
            filter[filter.types[1].type] = `${filter.types[1].start}${String(',')}${filter.types[1].end}`
        } else {
            filter[filter.types[1].type] = undefined
        }
        filter.created_by_id = filter.create_by.join(',')
        filter.product_ids = filter.product?.id

        return await uc.fetchInternal(
            {
                ...filter,
            },
            index,
            pageSize
        )
    }

    return (
        <ContactStatusLevelContext.Provider value={{
            ...context
        }}>
            {children}
        </ContactStatusLevelContext.Provider>
    )
})