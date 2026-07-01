import { makeObservable, observable } from 'mobx';
import { observer } from 'mobx-react';
import * as React from 'react';
import { StatusSortWarehouse, TYPE_DATE } from '../../../based/assets';
import { IBaseContextType, useBaseContextProvider } from '../../../based/context';
import { PROFILE_STATUS, ProfileOaChatModel } from '../../../models';
import { ProfileOaUseCase } from '../usecase/profile-oa-usecase';
import { useManagementProfileOAContext } from './management-profile-oa-state';


class StatusFilterType {
    @observable type!: StatusSortWarehouse
    @observable start?: string
    @observable end?: string
    @observable typeTime?: TYPE_DATE
    constructor() {
        makeObservable(this)
    }
}

export class ProfileOAContextType extends IBaseContextType<ProfileOaChatModel, FilterProfileOAType> {
}

export class FilterProfileOAType {
    @observable status: PROFILE_STATUS = PROFILE_STATUS.ALL
    @observable sort?: string = '-' + StatusSortWarehouse.created_at
    constructor() {
        makeObservable(this)
    }
}

interface IProviderProps {
    children: React.ReactChild;
    type: PROFILE_STATUS
}

export const ProfileOAContext = React.createContext<ProfileOAContextType | null>(null)
export const ProfileOAProvider = observer(({ type, children }: IProviderProps) => {
    const { isRefreshing, filter: filterDate, } = useManagementProfileOAContext()
    const context = useBaseContextProvider<FilterProfileOAType, ProfileOaChatModel>(
        new FilterProfileOAType(),
        request
    )

    React.useEffect(() => {
        context.onRefresh()
    }, [])

    React.useEffect(() => {
        if (isRefreshing) {
            context.onRefresh()
        }
    }, [isRefreshing])

    React.useEffect(() => {
        context.onRefresh()
    }, [filterDate?.start, filterDate?.end])

    async function request(
        filter: FilterProfileOAType,
        index,
        pageSize
    ): Promise<{ count: number; list: ProfileOaChatModel[]; offset: number }> {
        const uc = new ProfileOaUseCase()
        const newFilter = JSON.parse(JSON.stringify(filter));

        if (type === PROFILE_STATUS.ALL) {
            newFilter.status = null
        } else {
            newFilter.status = type
        }
        return await uc.fetchInternal(
            {
                ...newFilter,
            },
            index,
            pageSize
        )
    }

    return (
        <ProfileOAContext.Provider
            value={{
                ...context,
            }}
        >
            {children}
        </ProfileOAContext.Provider>
    )
})
