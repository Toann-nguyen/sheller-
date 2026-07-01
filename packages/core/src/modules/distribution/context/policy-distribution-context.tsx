import { makeAutoObservable, observable } from 'mobx'
import { observer } from 'mobx-react'
import React from 'react'
import { IBaseContextType, useBaseContextProvider } from '../../../based/context'
import { PolicyDistributionModel, STATUS_POLICY_DISTRIBUTION, TYPE_SERVICE_POLICY_DISTRIBUTION } from '../../../models'

export class PolicyDistributionContextType extends IBaseContextType<PolicyDistributionModel, FilterPolicyType> {
  onAdd?: (item: PolicyDistributionModel) => void
  onUpdate?: (item: PolicyDistributionModel) => void
  onDeletePolicyDistribution?: (item: PolicyDistributionModel) => void
}

export enum StatusSortPolicyDistribution {
  created_at = 'created_at'
}

export class FilterPolicyType {
  @observable applyServiceType?: TYPE_SERVICE_POLICY_DISTRIBUTION[] = []
  @observable status?: STATUS_POLICY_DISTRIBUTION[] = []
  @observable sort?: string = '-' + StatusSortPolicyDistribution.created_at // "+"/"-" +  StatusSortContact}
  constructor() {
    makeAutoObservable(this)
  }
}

interface IProviderProps {
  children: React.ReactNode
}

export const PolicyDistributionContext = React.createContext<PolicyDistributionContextType>(
  new PolicyDistributionContextType()
)
const PolicyDistributionProvider = observer(({ children }: IProviderProps) => {
  const context = useBaseContextProvider<FilterPolicyType, PolicyDistributionModel>(new FilterPolicyType(), request)

  const onAdd = (item: PolicyDistributionModel) => {
    context.setData([...context.data, item])
  }

  const onUpdate = (item: PolicyDistributionModel) => {
    let temp = context.data.map((x) => {
      if (x.id === item.id) {
        return item
      }
      return x
    })
    context.setData(temp)
  }

  const onDeletePolicyDistribution = (item: PolicyDistributionModel) => {
    context.setData(context.data.filter((x) => x.id !== item.id))
  }

  React.useEffect(() => {}, [])

  async function request(
    filter: FilterPolicyType,
    index,
    page_size
  ): Promise<{ count: number; offset: number; list: PolicyDistributionModel[] }> {
    return { count: 0, list: [], offset: 0 }
  }

  return (
    <PolicyDistributionContext.Provider value={{ ...context, onAdd, onUpdate, onDeletePolicyDistribution }}>
      {children}
    </PolicyDistributionContext.Provider>
  )
})

export { PolicyDistributionProvider }

