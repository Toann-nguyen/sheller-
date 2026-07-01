import { makeAutoObservable, observable, runInAction } from 'mobx'
import { observer } from 'mobx-react'
import React, { useContext, useMemo, useState } from 'react'
import { UserAPI } from '../../../based/servers'
import { PermissionsItemType, PermissionsType, ResponseUseCase } from '../../../models'
import { SystemUseCase } from '../../system'
import { ManageRoleUseCase } from '../usecase'
import { ManageRoleContextType } from './manage-role-context'

export class DataCreateRoleType {
  @observable id?: number
  @observable name: string = ''
  @observable err_name?: string = ''
  @observable group: 'staff' | 'manager' = 'staff'
  @observable err_group?: string = ''
  @observable status: 'active' | 'stop_active' = 'active'
  @observable err_status?: string = ''
  @observable setting: string[] = []
  @observable err_setting?: string = ''
  @observable listMenu: string[] = []
  @observable listSystem: PermissionsType[] = []
  @observable permissions: PermissionsType[] = [];
  constructor() {
    makeAutoObservable(this)
  }
}
export class CreateRoleType {
  name!: string
  is_active!: number
  group!: 'staff' | 'manager'
  menus!: string[]
  permissions!: PermissionsType[]
}
export type CreateRoleContextType = {
  data: DataCreateRoleType
  onSubmit: () => Promise<any>
  onUpdate: () => Promise<any>
  onToggleMenu: (route: string) => void;
  clearData: () => void;
}
export const CreateRoleContext = React.createContext<CreateRoleContextType>({
  data: new DataCreateRoleType(),
  onSubmit: () => new Promise<any>(() => { }),
  onUpdate: () => new Promise<any>(() => { }),
  onToggleMenu: (route: string) => { },
  clearData: () => { }
})

export function useCreateRoleContext(): CreateRoleContextType {
  return useContext(CreateRoleContext)
}
interface IProps {
  children: React.ReactNode
  context: any
}
export const CreateRoleProvider = observer(({ children, context }: IProps) => {
  const roleValue = useProviderCreateRoleContext(context)
  return <CreateRoleContext.Provider value={roleValue}>{children}</CreateRoleContext.Provider>
})

function useProviderCreateRoleContext(context): CreateRoleContextType {
  const [data, setData] = useState<DataCreateRoleType>(new DataCreateRoleType())
  const systemUC = new SystemUseCase()
  const roleUC = new ManageRoleUseCase()
  const { dataUpdate } = useContext(context) as ManageRoleContextType;
  const getListSystem = async () => {
    let value = await systemUC.fetchSystemInternal()
    if (value) {
      runInAction(() => {
        data.permissions = value.data;
        data.listSystem = value.data;
      })
    }
  }

  useMemo(async () => {
    await getListSystem()
  }, []);

  const getPermissionDetail = async (id) => {
    let res = await UserAPI.listRole({ id: id })
    if (res.Status && res.Data.data.length > 0) {
      return res.Data.data[0];
    }
    return undefined;
  }

  useMemo(async () => {
    if (!dataUpdate) return;
    let dataTemp = await getPermissionDetail(dataUpdate.id);
    // let dataTemp = dataUpdate
    if (!dataTemp) return;
    //   runInAction(() => {
    data.id = dataTemp.id;
    data.name = dataTemp.name;
    data.setting = dataTemp.menus;
    data.group = dataUpdate.group;
    if (!dataTemp.permissions || dataTemp.permissions.length == 0) return;
    data.listSystem = data.listSystem.map((obj) => {
      let itemPermission = dataTemp.permissions.find(x => x.group_code == obj.group_code);
      let item = new PermissionsType();
      item.group_code = obj.group_code;
      item.group_name = obj.group_name;
      item.isChecked = false;
      if (itemPermission) {
        if (itemPermission.alias.length === obj.data?.length) {
          item.isChecked = true;
        }
      }
      item.data = obj.data?.map((alias) => {
        let aliObj = new PermissionsItemType();
        aliObj.alias = alias.alias;
        aliObj.id = alias.id;
        aliObj.name = alias.name;
        aliObj.short_alias = alias.short_alias;
        if (itemPermission && itemPermission?.alias?.findIndex(x => x === alias.alias) >= 0) {
          aliObj.isChecked = true;
        } else {
          aliObj.isChecked = false;
        }
        return aliObj;
      })
      return item;
    })
  }, [dataUpdate]);

  const clearData = () => {
    let newData = new DataCreateRoleType();
    Object.assign(data, { ...newData, listSystem: data.listSystem });
    data.listSystem = data.listSystem.map((obj) => {
      obj.isChecked = false;
      obj.data?.map((j) => {
        j.isChecked = false;
      })
      return obj;
    })

  }

  const onToggleMenu = (route: string) => {
    if (data.setting.find(x => x === route)) {
      data.setting = data.setting.filter(x => x !== route)
    } else {
      data.setting = [...data.setting, route];
    }
  }

  const validate = () => {
    let isCheck = true
    runInAction(() => {
      data.err_name = undefined
      data.err_status = undefined
      if (data.name == '') {
        data.err_name = 'err_name'
        isCheck = false
      }
      if (data.group == undefined) {
        data.err_group = 'err_group'
        isCheck = false
      }
    })
    return isCheck
  }

  const onSubmit = async () => {
    let res: ResponseUseCase<CreateRoleType> = {
      status: false,
      data: undefined,
      message: undefined
    }
    if (!validate()) {
      res.message = 'error'
      res.status = false
      return res
    }
    res.message = 'success'
    res.status = true
    let permissions = data.listSystem.map((obj) => {
      let aliasArray = obj.data?.filter(x => x.isChecked);
      let objTemp = {
        group_code: obj.group_code,
        group_name: obj.group_name,
        alias: aliasArray?.map(x => x.alias),

      }
      return objTemp;
    })
    let param: CreateRoleType = {
      name: data.name,
      is_active: data.status == 'active' ? 1 : 0,
      group: data.group,
      menus: data.setting,
      permissions: permissions.filter(x => x.alias && x.alias.length > 0)
    }
    console.log("param", param)
    let temp = await roleUC.createInternal(param)
    if (temp) return temp
  }
  const onUpdate = async () => {
    if (!data.id) return;
    let res: ResponseUseCase<CreateRoleType> = {
      status: false,
      data: undefined,
      message: undefined
    }
    if (!validate()) {
      res.message = 'error'
      res.status = false
      return res
    }
    res.message = 'success'
    res.status = true
    console.log('data.listSystem', data.listSystem.filter(x => x.isChecked === true));
    let permissions = data.listSystem.map((obj) => {
      let aliasArray = obj.data?.filter(x => x.isChecked === true);
      let objTemp = {
        group_code: obj.group_code,
        group_name: obj.group_name,
        alias: aliasArray?.map(x => x.alias),

      }
      return objTemp;
    })
    let param: CreateRoleType = {
      name: data.name,
      is_active: data.status == 'active' ? 1 : 0,
      group: data.group,
      menus: data.setting,
      permissions: permissions.filter(x => x.alias && x.alias.length > 0)
    }
    console.log("param", param)

    let temp = await roleUC.updateInternal(param, data.id)
    if (temp) {
      res.status = true;
      return res;
    } else {
      res.message = "error";
      return res;
    }
  }
  return {
    data: data,
    onSubmit: onSubmit,
    onUpdate: onUpdate,
    onToggleMenu,
    clearData,
  }
}
