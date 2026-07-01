import { makeAutoObservable, observable } from 'mobx';
import { observer } from "mobx-react";
import React from "react";
import { StatusSortProductList, TYPE_DATE } from "../../../based/assets";
import { IBaseContextType, useBaseContextProvider } from "../../../based/context";
import { IUser, TemplateEmailModel, USING_TYPE } from '../../../models';
import { TemplateEmailUsecase } from '../usecase';

export class TemplateEmailContextType extends IBaseContextType<TemplateEmailModel, FilterEmailTemplateType> {

}

class StatusFilterType {
    @observable type!: StatusSortProductList
    @observable start?: string
    @observable end?: string
    @observable typeTime?: TYPE_DATE
    constructor() {
        makeAutoObservable(this)
    }
}

export class FilterEmailTemplateType {
    @observable create_by: IUser[] = []
    @observable used_for_entity?: USING_TYPE[] = [USING_TYPE.CUSTOMER, USING_TYPE.AGENCY, USING_TYPE.CONTACT]
    @observable sort?: string = '-' + StatusSortProductList.created_at

    constructor() {
        makeAutoObservable(this)
    }
}

interface IProviderProps {
    children: React.ReactNode
}

export const TemplateEmailContext = React.createContext<TemplateEmailContextType | null>(null)
export const TemplateEmailContextProvider = observer(({ children }: IProviderProps) => {
    const context = useBaseContextProvider<FilterEmailTemplateType, TemplateEmailModel>(
        new FilterEmailTemplateType(),
        request,
        deleteRequest
    )
    React.useEffect(() => {
        context.onRefresh()
    }, [])

    async function request(
        filter: FilterEmailTemplateType,
        index,
        pageSize
    ): Promise<{ count: number; offset: number; list: TemplateEmailModel[] }> {
        const uc = new TemplateEmailUsecase()
        const newFilter = JSON.parse(JSON.stringify(filter));
        if (filter.create_by && filter.create_by.length > 0)
            newFilter.created_by_id = filter.create_by.map(el => el.id).join(",")
        return await uc.fetchInternal(
            {
                ...newFilter,

            },
            index,
            pageSize
        )
    }

    async function deleteRequest(
        dataSelect: TemplateEmailModel[]
    ): Promise<{ count: number; list: TemplateEmailModel[]; offset: number }> {
        const uc = new TemplateEmailUsecase()
        let id_delete: (number | string | undefined)[] = []
        dataSelect.forEach((x) => {
            id_delete = [...id_delete, x.id]
        })
        return await uc.deleteInternal(id_delete)
    }

    return (
        <TemplateEmailContext.Provider value={{
            ...context
        }}>
            {children}
        </TemplateEmailContext.Provider>
    )
})