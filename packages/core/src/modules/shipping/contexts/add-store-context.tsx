import { makeObservable, observable } from 'mobx'
import { observer } from 'mobx-react'
import React, { useContext, useState } from 'react'

export type AddStoreContextType = {
  data: DataAddStoreType
}
export class DataAddStoreType {
  @observable name: string = ''
  @observable style: 'storehouse' | 'store' = 'storehouse'
  @observable city: any = undefined
  @observable district: any = undefined
  @observable wards: any = undefined
  @observable adress: string = ''
  @observable responsible: any = undefined
  @observable phone_number: string = ''
  @observable status: 'using' | 'stop_using' = 'using'
  @observable note: string = ''
  constructor() {
    makeObservable(this)
  }
}
export const AddStoreContext = React.createContext<AddStoreContextType>({
  data: new DataAddStoreType()
})

export function useAddStoreContext(): AddStoreContextType {
  return useContext(AddStoreContext)
}

interface IProps {
  children: React.ReactNode
}

export const  AddStoreProvider = observer(({ children }: IProps) => {
  const zoomUsValue = useProviderAddStoreContext()
  return <AddStoreContext.Provider value={zoomUsValue}>{children}</AddStoreContext.Provider>
})

function useProviderAddStoreContext(): AddStoreContextType {
  const [data, setData] = useState<DataAddStoreType>(new DataAddStoreType())
  return {
    data: data
  }
}
