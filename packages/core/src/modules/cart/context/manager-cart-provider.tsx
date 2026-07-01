
import { makeObservable, observable } from 'mobx';
import { observer } from 'mobx-react';
import * as React from 'react';
import { IBaseContextType, useBaseContextProvider } from '../../../based/context';
import { ICart } from '../../../based/servers';
import { CartUseCase } from '../usecase';

// export class DataCartMulti {
//     @observable data: ICart[] = [];
//     @observable filter: filterCart = new filterCart();
//     constructor() {
//         makeObservable(this);
//     }
// }

export class CartMultiContextType extends IBaseContextType<ICart, FilterMutipleCartType> {
    onViewLayout!: (item?: ICart) => void;
    onRemoveItemView!: (item: ICart) => void;
    activeTab?: string;
    setActiveTab!: (value) => void;
    itemView: ICart | undefined = undefined;
};

export class FilterMutipleCartType {
    @observable query: string = '';
    constructor() {
        makeObservable(this)
    }
}

interface IProviderProps {
    children: React.ReactChild
}

export const CartMultiContext = React.createContext<CartMultiContextType | null>(null);

export const useCartMultiContext = () => {
    return React.useContext(CartMultiContext) as CartMultiContextType;
}

const CartMultiProvider = observer(({ children }: IProviderProps) => {
    const [activeTab, setActiveTab] = React.useState<string>();
    const [itemView, setItemView] = React.useState<ICart>();
    const context = useBaseContextProvider<FilterMutipleCartType, ICart>(
        new FilterMutipleCartType(),
        request
    )

    const onViewLayout = React.useCallback((item?: ICart) => {
        setItemView(item)
    }, [])

    const onRemoveItemView = React.useCallback((item: ICart) => {

    }, [])

    React.useEffect(() => {
        context.onRefresh()
    }, [])

    async function request(
        filter: FilterMutipleCartType,
        index,
        pageSize
    ): Promise<{ count: number; list: ICart[]; offset: number }> {
        const uc = new CartUseCase()
        const newFilter = JSON.parse(JSON.stringify(filter));
        return await uc.fetchInternal(
            {
                ...newFilter,
            },
            index,
            pageSize
        )
    }

    return <CartMultiContext.Provider value={{
        ...context,
        onViewLayout,
        onRemoveItemView,
        activeTab,
        setActiveTab,
        itemView,
    }}>
        {children}
    </CartMultiContext.Provider >
})
export { CartMultiProvider };

