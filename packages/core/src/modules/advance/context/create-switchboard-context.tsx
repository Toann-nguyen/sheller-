import { makeObservable, observable } from 'mobx'
import { observer } from 'mobx-react'
import React, { useContext, useState } from 'react'
import { FistNumberType, IAccountInSwitchboard } from '../../../based/servers'
import { ResponseUseCase } from '../../../models'
import { SwitchboardContext, SwitchboardContextType } from './switchboard-context'

export type CreateSwitchboardContextType = {
  data: DataCreateSwitchboardType;
  onClear: () => void;
  onSubmit: () => Promise<any>;
}

export class DataCreateSwitchboardType {
  @observable vendor ?: string;
  @observable server ?: string;
  @observable port ?: string;
  @observable token ?: string;
  @observable accounts?: IAccountInSwitchboard[] = [];
  @observable fist_number?: FistNumberType[] = [{ id: 1, value: '' }]
  constructor() {
    makeObservable(this)
  }
}

export const CreateSwitchboardContext = React.createContext<CreateSwitchboardContextType>({
  data: new DataCreateSwitchboardType(),
  onSubmit: () => new Promise<any>(() => { }),
  onClear: () => { }
})

export function useCreateSwitchboardContext(): CreateSwitchboardContextType {
  return useContext(CreateSwitchboardContext)
}

interface IProps {
  children: React.ReactNode;
}

export const CreateSwitchboardProvider = observer(({ children }: IProps) => {
  const zoomUsValue = useProviderCreateSwitchboardContext()
  return <CreateSwitchboardContext.Provider value={zoomUsValue}>{children}</CreateSwitchboardContext.Provider>
})

function useProviderCreateSwitchboardContext(): CreateSwitchboardContextType {
  const [data, setData] = useState<DataCreateSwitchboardType>(new DataCreateSwitchboardType())
  const { itemUpdate, setItemUpdate } = useContext(SwitchboardContext) as SwitchboardContextType;

  const initDataUpdate = () => {
    console.log('itemUpdate1111', itemUpdate)
    // data.name = itemUpdate?.name || "";

  }

  React.useEffect(() => {
    if (itemUpdate)
      initDataUpdate()
  }, [itemUpdate])

  const validate = () => {
    // data.errName = undefined

    // return isCheck
  }

  const onClear = () => {
    setData(new DataCreateSwitchboardType());
    setItemUpdate(undefined);
  }

  const onSubmit = async (): Promise<any> => {
    try {
      let res: ResponseUseCase<any> = {
        status: false,
        data: undefined,
        message: undefined
      }
      return res
    } catch (e) {
      console.log(e);
    }
  }
  return {
    data: data,
    onSubmit: onSubmit,
    onClear
  }
}
