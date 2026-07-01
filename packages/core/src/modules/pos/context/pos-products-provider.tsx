import { makeObservable, observable } from 'mobx'
import { observer } from 'mobx-react'
import * as React from 'react'
import { StatusSortProductList, TYPE_DATE } from '../../../based/assets'
import { IBaseContextType, IContextFilter, useBaseContextProvider } from '../../../based/context'
import { BOOLEAN_ENUM, CategoryInfo, IProduct } from '../../../based/servers'
import { ProductListsUseCase } from '../../product'

class StatusPosProductFilterType {
  @observable type!: StatusSortProductList;
  @observable start?: string;
  @observable end?: string;
  @observable typeTime?: TYPE_DATE;
  constructor() {
    makeObservable(this);
  }
}

export class PosProductListingsContextType extends IBaseContextType<IProduct, FilterPosProductListingsType> {
  categorySelect?: CategoryInfo;
  priceTarget?: number;
  setPriceTarget!: (group_id: number) => void
  setCategorySelect!: (category: any) => void
}

export class FilterPosProductListingsType extends IContextFilter {
  @observable is_active?: number[] = [BOOLEAN_ENUM.ENUM_TRUE];
  @observable sort?: string = '-' + StatusSortProductList.created_at // "+"/"-" +  StatusSortContact
  @observable has_price?: number = BOOLEAN_ENUM.ENUM_TRUE;
  @observable type: string = "simple,group,bundle";
  @observable category_ids?: number = undefined
  constructor() {
    super()
    makeObservable(this)
  }
}

interface IProviderProps {
  children: React.ReactNode;
  has_price?: number;
}

export const usePosProductListingsContext = () => {
  return React.useContext(PosProductListingsContext) as PosProductListingsContextType
}

export const PosProductListingsContext = React.createContext<PosProductListingsContextType | null>(null)
const PosProductListingsProvider = observer(({ children, has_price }: IProviderProps) => {
  const [categorySelect, setCategorySelect] = React.useState<CategoryInfo>()
  const [priceTarget, setPriceTarget] = React.useState<number>(0)
  const context = useBaseContextProvider<FilterPosProductListingsType, IProduct>(
    new FilterPosProductListingsType(),
    request
  )
  React.useEffect(() => {
    context.setGrid(true)
    context.onRefresh()
  }, [])

  async function request(
    filter: FilterPosProductListingsType,
    index,
    pageSize
  ): Promise<{ count: number; list: IProduct[]; offset: number }> {
    const uc = new ProductListsUseCase()

    return await uc.fetchInternal(
      {
        ...filter,
        is_active: filter.is_active?.join(","),
      },
      index,
      pageSize
    )
  }

  return <PosProductListingsContext.Provider value={{
    ...context,
    categorySelect,
    setCategorySelect,
    priceTarget,
    setPriceTarget
  }}>{children}</PosProductListingsContext.Provider>
})
export { PosProductListingsProvider }

