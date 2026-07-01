import { makeObservable, observable } from "mobx"
import { observer } from "mobx-react"
import React from "react"
import { StatusSortWarehouse, TYPE_DATE } from "../../../based/assets"
import { IBaseContextType, useBaseContextProvider } from "../../../based/context"
import { TemplateRFIDUsecase } from "../usecase/list-template-rfid.usecase"

class StatusFilterListTemplateRFIDType {
    @observable type!: StatusSortWarehouse
    @observable start?: string
    @observable end?: string
    @observable typeTime?: TYPE_DATE
    constructor() {
        makeObservable(this)
    }
}

interface IProviderProps {
    children?: React.ReactNode;
}

export class FilterListTemplateRFIDType {
    // @observable status? = '1,2,3,4,5,6'
    // @observable include? = 'items'
    // @observable checker_id?: string
    // @observable users?: IUser[] = []
    // @observable users_created?: IUser[] = []
    // @observable created_by_id?: string = undefined
    // @observable to_warehouse_id?: string = undefined
    // @observable warehouse?: IWarehouseAddress[] = [];
    // @observable sort?: string = '-' + StatusSortWarehouse.created_at // "+"/"-" +  StatusSortContact
    // @observable types: StatusFilterListTemplateRFIDType[] = [
    //     {
    //         type: StatusSortWarehouse.created_at,
    //         start: moment().startOf("week").format('DD-MM-YYYY'),
    //         end: moment().endOf('week').format('DD-MM-YYYY')
    //     },
    //     // {
    //     //     type: StatusSortWarehouse.callback_at,
    //     //     start: moment().add('year', -2).format('DD-MM-YYYY'),
    //     //     end: moment().add('year', 2).format('DD-MM-YYYY'),
    //     //     typeTime: TYPE_DATE.ALL
    //     // }
    // ]
    constructor() {
        makeObservable(this)
    }
}

export class ListTemplateRFIDContextType extends IBaseContextType<any, FilterListTemplateRFIDType> {
    setCreateOrUpdate?: (value: boolean) => void
}

export const ListTemplateRFIDContext = React.createContext<ListTemplateRFIDContextType | null>(null);

export const ListTemplateRFIDProvider = observer(({ children }: IProviderProps) => {
    const context = useBaseContextProvider<FilterListTemplateRFIDType, any>(
        new FilterListTemplateRFIDType(),
        request
    )

    React.useEffect(() => {
        context.onRefresh()
    }, []);

    async function request(
        filter: FilterListTemplateRFIDType,
        index,
        pageSize
    ): Promise<{ count: number; list: any[]; offset: number }> {
        const uc = new TemplateRFIDUsecase()

        return await uc.fetchInternal(
            {
                ...filter,
            },
            index,
            pageSize
        )
    }

    return <ListTemplateRFIDContext.Provider value={{ ...context }}>
        {children}
    </ListTemplateRFIDContext.Provider>
})