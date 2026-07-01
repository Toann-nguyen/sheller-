import { makeObservable, observable } from "mobx";
import { observer } from "mobx-react";
import moment from "moment";
import React, { useEffect } from "react";
import { StatusAdvance, TYPE_DATE } from "../../../based/assets";
import { IBaseContextType, useBaseContextProvider } from "../../../based/context";
import { CreatePromotionModel, IUser, PROMOTION_TYPE } from "../../../models";
import { PromotionUseCase } from "../usecase/promotion-usecase";
import { useManagementPromotionContext } from "./management-promotion-context";

export class PromotionContextType extends IBaseContextType<CreatePromotionModel, FilterPromotionType> {
    setCreateOrUpdate?: (value: boolean) => void
}

class StatusFilterType {
    @observable type!: StatusAdvance
    @observable start?: string
    @observable end?: string
    @observable typeTime?: TYPE_DATE
    constructor() {
        makeObservable(this)
    }
}

export class FilterPromotionType {
    @observable status = '1,2'
    @observable users?: IUser[] = [];
    @observable reason_type?: PROMOTION_TYPE = undefined;
    // @observable created_by_id?: string
    // @observable users_created?: IUser[] = []
    @observable sort?: string = '-' + StatusAdvance.created_at // "+"/"-" +  StatusSortContact
    @observable types: StatusFilterType[] = [
        {
            type: StatusAdvance.created_at,
            start: moment().startOf("week").format('DD-MM-YYYY'),
            end: moment().endOf('week').format('DD-MM-YYYY')
        },
        // {
        //     type: StatusAdvance.callback_at,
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
    type: PROMOTION_TYPE;
}

export const PromotionContext = React.createContext<PromotionContextType | null>(null);

export const PromotionsProvider = observer(({ children, type }: IProviderProps) => {
    const managerContext = useManagementPromotionContext()
    const context = useBaseContextProvider<FilterPromotionType, CreatePromotionModel>(
        new FilterPromotionType(),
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
        filter: FilterPromotionType,
        index,
        pageSize
    ): Promise<{ count: number; list: CreatePromotionModel[]; offset: number }> {
        let newFilter = {
            ...filter,
        }
        if (type !== PROMOTION_TYPE.ALL) {
            newFilter.reason_type = type;
        }
        if (newFilter.types[0].typeTime !== TYPE_DATE.ALL) {
            newFilter[newFilter.types[0].type] = `${newFilter.types[0].start}${String(',')}${newFilter.types[0].end}`
        } else {
            newFilter[newFilter.types[0].type] = undefined
        }
        let uc = new PromotionUseCase();
        return await uc.fetchInternal({ ...newFilter }, index, pageSize);
    }

    return <PromotionContext.Provider value={{ ...context }}>
        {children}
    </PromotionContext.Provider>
})


