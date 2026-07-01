import { makeObservable, observable } from 'mobx'
import { observer } from 'mobx-react'
import * as React from 'react'
import { StatusAdvance } from '../../../based/assets'
import { IBaseContextType, useBaseContextProvider } from '../../../based/context'
import { CONTRACT_TEMPLATE_TYPE, ContractTemplateModel, IUser } from '../../../models'
import { ContractTemplateUseCase } from '../usecase'
import { useManagementContractTemplateContext } from './management-contract-template-context'

export class ContractTemplateContextType extends IBaseContextType<ContractTemplateModel, FilterContractTemplateType> {
}

export class FilterContractTemplateType {
  @observable is_active?: number = 1
  @observable create_by: IUser[] = []
  @observable type?: number = undefined
  @observable sort?: string = '-' + StatusAdvance.created_at // "+"/"-" +  StatusSortContact
  constructor() {
    makeObservable(this)
  }
}

interface IProviderProps {
  children: React.ReactNode;
  type: CONTRACT_TEMPLATE_TYPE;
}

export const ContractTemplateContext = React.createContext<ContractTemplateContextType | null>(null)
const ContractTemplateProvider = observer(({ children, type }: IProviderProps) => {
  const context = useBaseContextProvider<FilterContractTemplateType, ContractTemplateModel>(new FilterContractTemplateType(), request)
  const [itemUpdate, setItemUpdate] = React.useState<ContractTemplateModel>()
  const { isRefreshing } = useManagementContractTemplateContext()

  React.useEffect(() => {
    context.onRefresh()
  }, [])

  React.useEffect(() => {
    if (isRefreshing) {
      context.onRefresh()
    }
  }, [isRefreshing])

  async function request(
    filter: FilterContractTemplateType,
    index,
    pageSize
  ): Promise<{ count: number; list: ContractTemplateModel[]; offset: number }> {
    const uc = new ContractTemplateUseCase()

    const newFilter = JSON.parse(JSON.stringify(filter));
    if (type == CONTRACT_TEMPLATE_TYPE.ALL) {
      newFilter.type = undefined
    } else {
      newFilter.type = type
    }
    newFilter.created_by_id = filter.create_by.map(el => el.id).join(",")

    return await uc.fetchInternal(
      {
        ...newFilter
      },
      index,
      pageSize
    )
  }

  return <ContractTemplateContext.Provider value={{ ...context }}>
    {children}
  </ContractTemplateContext.Provider>
})
export { ContractTemplateProvider }

