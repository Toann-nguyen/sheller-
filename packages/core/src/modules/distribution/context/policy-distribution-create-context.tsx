import { observer } from 'mobx-react'
import { createContext, useContext, useEffect, useState } from 'react'
import { PolicyDistributionModel } from '../../../models'
import { PolicyDistributionContext } from './policy-distribution-context'

export class PolicyDistributionCreateContextModel {
  data: PolicyDistributionModel = new PolicyDistributionModel()
  setData?: (data: PolicyDistributionModel) => void
  onAddPolicy?: () => void
  onUpdatePolicy?: () => void
}

export const PolicyDistributionCreateContext = createContext<PolicyDistributionCreateContextModel>(
  new PolicyDistributionCreateContextModel()
)

interface IProps {
  children: React.ReactNode
}

export const PolicyCreateOrUpdateProvider = observer(({ children }: IProps) => {
  const [data, setData] = useState<PolicyDistributionModel>(new PolicyDistributionModel())
  const { onAdd, onUpdate, setItemUpdate, itemUpdate, setCreate } = useContext(PolicyDistributionContext)

  const isValidate = () => {
    if (!data.name) {
      data.errMessage.name = 'name_required'
      return false
    }
    data.errMessage.name = ''
    return true
  }

  const onAddPolicy = () => {
    if (!isValidate()) {
      return
    }
    // console.log('onAddPolicy', data)
    const newPolicy = new PolicyDistributionModel()
    newPolicy.setPolicyDistribution(data)
    onAdd && onAdd(newPolicy)
    setCreate(false)
    data.reset()
  }

  const onUpdatePolicy = () => {
    if (!isValidate()) {
      return
    }
    // console.log('onUpdatePolicy')
    const newPolicy = new PolicyDistributionModel()
    newPolicy.setPolicyDistribution(data)
    onUpdate && onUpdate(newPolicy)
    setCreate(false)
    data.reset()
    setItemUpdate(undefined)
  }

  useEffect(() => {
    if (itemUpdate) {
      data.setPolicyDistribution(itemUpdate)
    }
  }, [itemUpdate])

  return (
    <PolicyDistributionCreateContext.Provider
      value={{
        data,
        setData,
        onAddPolicy,
        onUpdatePolicy
      }}
    >
      {children}
    </PolicyDistributionCreateContext.Provider>
  )
})
