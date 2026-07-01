import { makeObservable, observable } from 'mobx';
import { observer } from 'mobx-react';
import { createContext, useContext, useEffect, useState } from 'react';
import { WarehouseAPI } from '../../../based/servers';
import { ResponseUseCase, StatusTemplate, WarehousePackageTemplateModel, WarehousePackageTypeModel } from '../../../models';
import { PackagingTemplateManagementContextType } from './packaging-template-management-context';


export type CreatePackagingManagementContextType = {
  data: DataCreatePackagingManagementType;
  onSubmit: () => Promise<any>;
  // onUpdate: () => Promise<any>;
  dataPackageType: WarehousePackageTypeModel[];
  clearError: () => void
  onClear: () => void
  initDataUpdate: (item: WarehousePackageTemplateModel) => void;
  onUpdate: () => Promise<any>;
}

export class DataCreatePackagingManagementType {
  @observable id?: number = undefined;
  @observable name?: string = undefined;
  @observable err_name?: string = undefined;
  @observable specifications?: WarehousePackageTypeModel = undefined;
  @observable err_specifications?: string = undefined;
  @observable material?: number = undefined;
  @observable err_material?: string = undefined;
  @observable long?: number = undefined;
  @observable err_long?: string = undefined;
  @observable width?: number = undefined;
  @observable err_width?: string = undefined;
  @observable height?: number = undefined;
  @observable err_height?: string = undefined;
  @observable note?: string = undefined;
  @observable err_note?: string = undefined;
  @observable status?: StatusTemplate = StatusTemplate.ACTIVE;
  constructor() {
    makeObservable(this)
  }
}

let defaultContext = {
  data: new DataCreatePackagingManagementType(),
  onSubmit: () => new Promise<any>(() => { }),
  dataPackageType: [],
  clearError: () => { },
  onClear: () => { },
  initDataUpdate: (item: any) => { "throw" },
  onUpdate: () => new Promise<any>(() => { })
}
export const CreatePackagingTemplateManagementContext = createContext<CreatePackagingManagementContextType>(defaultContext)

interface IProps {
  children: React.ReactNode
  context: any;
}

export const CreatePackagingTemplateManagementProvider = observer(({ children, context }: IProps) => {
  const zoomUsValue = useProviderCreatePackageManagement(context)
  return (
    <CreatePackagingTemplateManagementContext.Provider value={zoomUsValue}>{children}</CreatePackagingTemplateManagementContext.Provider>
  )
})

export function useCreatePackagingTemplateManagementContext(): CreatePackagingManagementContextType {
  return useContext(CreatePackagingTemplateManagementContext)
}

function useProviderCreatePackageManagement(context: any): CreatePackagingManagementContextType {
  const [data, setData] = useState<DataCreatePackagingManagementType>(new DataCreatePackagingManagementType())
  const [dataPackageType, setDataPackageType] = useState<WarehousePackageTypeModel[]>([])
  const { itemUpdate } = useContext(context) as PackagingTemplateManagementContextType;

  const onClear = () => {
    setData(new DataCreatePackagingManagementType())
  }

  useEffect(() => {
    if (!itemUpdate) return;
    initDataUpdate(itemUpdate);
  }, [itemUpdate])

  const initDataUpdate = async (itemUpdate: WarehousePackageTemplateModel) => {
    if (itemUpdate) {
      data.id = itemUpdate.id;
      data.name = itemUpdate.name;
      let temp = dataPackageType.find((x) => x.id === itemUpdate.specification?.id);
      if (temp) {
        data.specifications = JSON.parse(JSON.stringify(temp));
      }
      data.material = itemUpdate.material?.id;
      data.long = itemUpdate.long;
      data.width = itemUpdate.width;
      data.height = itemUpdate.height;
      data.note = itemUpdate.notes;
      data.status = itemUpdate.active;
    }
  }

  useEffect(() => {
    getSamplePackageType()
  }, [])

  const getSamplePackageType = async (): Promise<any> => {
    let param = {
      include: "package_materials",
    }
    const res = await WarehouseAPI.getSamplePackageType(param);
    setDataPackageType(res.Data.data)
    if (res.Data.data.length > 0) {
      data.specifications = res.Data.data[0];
    }
  }

  const validate = () => {
    let isChecked = true;
    clearError();
    if (data.name === undefined) {
      data.err_name = "err_name";
      isChecked = false;
    }

    if (data.material === undefined) {
      data.err_material = "err_material";
      isChecked = false;
    }

    if (isNaN(Number(data.long))) {
      data.err_long = "err_long";
      isChecked = false;
    }

    if (isNaN(Number(data.width))) {
      data.err_width = "err_width";
      isChecked = false;
    }

    if (isNaN(Number(data.height))) {
      data.err_height = "err_height";
      isChecked = false;
    }
    return isChecked;
  }

  const clearError = () => {
    data.err_long = undefined;
    data.err_width = undefined;
    data.err_height = undefined;
    data.err_material = undefined;
    data.err_name = undefined;
  }

  const onSubmit = async (): Promise<any> => {
    let res: ResponseUseCase<any> = {
      status: false,
      data: undefined,
      message: undefined
    }

    let isChecked = validate();
    if (!isChecked) {
      return;
    }
    let param = {
      name: data.name,
      specification_id: data.specifications?.id,
      material_id: data.material,
      width: data.width,
      height: data.height,
      long: data.long,
      notes: data.note,
      active: data.status
    }

    let resApi = await WarehouseAPI.addTemplatePackage(param);
    if (resApi.Status) {
      res.status = true;
      onClear();
      return res;
    }
    res.message = resApi.Message;
    return res;
  }

  const onUpdate = async (): Promise<any> => {
    let res: ResponseUseCase<any> = {
      status: false,
      data: undefined,
      message: undefined
    }
    let isChecked = validate();
    if (!isChecked) {
      return;
    }
    let param = {
      name: data.name,
      specification_id: data.specifications?.id,
      material_id: data.material,
      width: data.width,
      height: data.err_long,
      long: data.long,
      notes: data.note,
      active: data.status
    }

    let resApi = await WarehouseAPI.updateTemplateWarehousePackage(data.id, param);
    if (resApi.Status) {
      res.status = true;
      onClear();

      return res;
    }
    res.message = resApi.Message;
    return res;
  }

  return {
    data: data,
    onSubmit: onSubmit,
    dataPackageType: dataPackageType,
    clearError: clearError,
    onClear: onClear,
    initDataUpdate: initDataUpdate,
    onUpdate: onUpdate
  }
}