
import { makeObservable, observable } from 'mobx';
import { observer } from 'mobx-react';
import moment from 'moment';
import * as React from 'react';
import { IBaseContextType, IContextFilter, useBaseContextProvider } from '../../../based/context';
import { ListProductVendorModel } from '../../../models';
import { ListProductVendorUsecase } from '../usecase';
export class ListProductVendorFilterType extends IContextFilter {
    @observable start?: string = moment().startOf('week').format('YYYY-MM-DD');
    @observable end?: string = moment().endOf('week').format('YYYY-MM-DD');
    @observable sort?: '-created_at' | '+created_at' = '-created_at';
    constructor() {
        super();
        makeObservable(this);
    }
};


export class ListProductVendorContextType extends IBaseContextType<ListProductVendorModel, ListProductVendorFilterType> {
};

export const ListProductVendorContext = React.createContext<ListProductVendorContextType | null>(null);

interface IProviderProps {
    children: React.ReactNode,
    vendor_id: number,

}

const ListProductVendorProvider = observer(({ children, vendor_id }: IProviderProps) => {
    const context = useBaseContextProvider<ListProductVendorFilterType, ListProductVendorModel>(
        new ListProductVendorFilterType(),
        request
    );

    React.useMemo(() => {
        context.onRefresh();
    }, [])

    async function request(
        filter: ListProductVendorFilterType,
        index: number,
        pageSize: number,
    ): Promise<{ count: number, list: ListProductVendorModel[], offset: number }> {
        const uc = new ListProductVendorUsecase();
        const rs = await uc.fetchInternal(vendor_id, {
            ...filter,
        }, index, pageSize)
        return rs;
    }



    return <ListProductVendorContext.Provider value={{
        ...context,
    }}>
        {children}
    </ListProductVendorContext.Provider >
})
export { ListProductVendorProvider };

