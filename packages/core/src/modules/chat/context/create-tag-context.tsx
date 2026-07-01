import { makeAutoObservable, observable } from 'mobx'
import { observer } from 'mobx-react'
import React, { useContext, useState } from 'react'
import { TagAPI } from '../../../based/servers'
import { TagModel } from '../../../models'

export class DataCreateTagType {
  @observable id?: number
  @observable name?: string = undefined
  @observable short_name?: string = undefined
  @observable color?: string = undefined
  constructor() {
    makeAutoObservable(this)
  }
}
export type CreateTagContextType = {
  data: DataCreateTagType;
  onSubmit: (value: TagModel) => Promise<any>;
  clearData: () => void;
  setItemUpdate: (item: TagModel) => void;
  deleteTag: (id: number) => Promise<any>;
}
export const CreateTagContext = React.createContext<CreateTagContextType>({
  data: new DataCreateTagType(),
  onSubmit: () => new Promise<any>(() => { }),
  clearData: () => { },
  setItemUpdate: () => { },
  deleteTag: () => new Promise<any>(() => { }),
})

export function useCreateTagContext(): CreateTagContextType {
  return useContext(CreateTagContext)
}
interface IProps {
  children: React.ReactNode
}
export const CreateTagProvider = observer(({ children }: IProps) => {
  const roleValue = useProviderCreateTagContext()
  return <CreateTagContext.Provider value={roleValue}>{children}</CreateTagContext.Provider>
})

function useProviderCreateTagContext(): CreateTagContextType {
  const [data, setData] = useState<DataCreateTagType>(new DataCreateTagType())

  const setItemUpdate = (item: TagModel) => {
    data.id = item.id;
    data.name = item.name;
    data.short_name = item.short_name;
    data.color = item.color;
  }

  const onSubmit = async (value) => {
    let param: any = {
      name: value.name,
      short_name: value.short_name,
      color: value.color,
      // target_object: "lead",
    }
    if (data.id) {
      param.id = data.id;
      return await TagAPI.update(data.id, param);
    } else {
      return await TagAPI.create(param);
    }
  }

  const deleteTag = async (id: number) => {
    await TagAPI.delete(id);
  }

  const clearData = () => {
    data.id = undefined;
    data.name = undefined;
    data.short_name = undefined
    data.color = undefined
  }

  return {
    data: data,
    onSubmit,
    clearData,
    setItemUpdate,
    deleteTag,
  }
}
