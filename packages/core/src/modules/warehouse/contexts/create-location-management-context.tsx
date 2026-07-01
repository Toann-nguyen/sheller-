import { makeAutoObservable, observable } from 'mobx'
import { observer } from 'mobx-react'
import { createContext, useContext, useState } from 'react'
import { ImagesProductModel, WarehouseAPI } from '../../../based/servers'
import { ResponseUseCase } from '../../../models'

export type CreateLocationManagementContextType = {
  data: DataCreateLocationManagementType;
  onSubmit: () => Promise<any>;
  onUpdate: () => Promise<any>;
  initDataUpdate: (item: any) => void;
  onClear: () => void
}

export class DataCreateLocationManagementType {
  @observable id?: number = undefined;
  @observable code_location?: string = undefined;
  @observable err_code_location?: string = undefined;
  @observable object_id?: string = undefined;
  @observable object_name?: string = undefined;
  @observable err_warehouse?: string = undefined;
  @observable coordinates?: string = undefined;
  @observable err_coordinates?: string = undefined;
  @observable describe?: string = undefined;
  @observable image?: File = undefined;
  @observable images?: ImagesProductModel = undefined;
  @observable image_ids?: number[] = [];
  @observable preview?: File | string = undefined;
  constructor() {
    makeAutoObservable(this)
  }
}

export const CreateLocationManagementContext = createContext<CreateLocationManagementContextType>({
  data: new DataCreateLocationManagementType(),
  onSubmit: () => new Promise<any>(() => { }),
  onUpdate: () => new Promise<any>(() => { }),
  initDataUpdate: (item: any) => { throw "" },
  onClear: () => { }
})

interface IProps {
  children: React.ReactNode;
  type: "pose" | "warehouse";
}

export const CreateLocationManagementProvider = observer(({ children, type }: IProps) => {
  const zoomUsValue = useProviderCreateLocationManagement({ type })
  return (
    <CreateLocationManagementContext.Provider value={zoomUsValue}>{children}</CreateLocationManagementContext.Provider>
  )
})

export function useCreateLocationManagementContext(): CreateLocationManagementContextType {
  return useContext(CreateLocationManagementContext)
}

function useProviderCreateLocationManagement({ type }): CreateLocationManagementContextType {
  const [data, setData] = useState<DataCreateLocationManagementType>(new DataCreateLocationManagementType())

  const onClear = () => {
    data.code_location = undefined;
    data.err_code_location = undefined;
    data.object_id = undefined;
    data.object_name = undefined;
    data.err_warehouse = undefined;
    data.coordinates = undefined;
    data.err_coordinates = undefined;
    data.describe = undefined;
    data.image = undefined;
    data.images = undefined;
    data.preview = undefined;
    data.image_ids = []
    // setData(new DataCreateLocationManagementType())
  }

  const initDataUpdate = async (itemUpdate) => {
    if (itemUpdate) {
      data.id = itemUpdate.id;
      data.code_location = itemUpdate.name;
      data.object_id = itemUpdate.object_id;
      data.object_name = itemUpdate.object_name;
      data.coordinates = itemUpdate?.coordinates;
      data.describe = itemUpdate?.description;
      data.image_ids = itemUpdate?.image_ids;
      data.images = new ImagesProductModel();
      data.images.id = itemUpdate?.image_ids && itemUpdate?.image_ids[0];
    }
  }

  const validate = () => {
    let isCheck = true;
    if (!data.object_id) {
      isCheck = false
      data.err_warehouse = type === "warehouse" ? 'err_warehouse' : "error_poses";
    } else {
      data.err_warehouse = undefined;
    }
    if (!data.coordinates) {
      isCheck = false;
      data.err_coordinates = 'err_coordinates';
    } else {
      data.err_coordinates = undefined;
    }
    return isCheck;
  }

  const onSubmit = async (): Promise<any> => {
    let res: ResponseUseCase<any> = {
      status: false,
      data: undefined,
      message: undefined
    }
    if (validate()) {
      let param: any = {
        name: data.code_location,
        is_active: 1,
        is_default: 0,
        description: data?.describe,
        coordinates: data.coordinates,
        image_ids: [data?.images?.id]
      }
      param.object_type = type;
      param.object_name = data.object_name;
      param.object_id = data.object_id;

      let resApi = await WarehouseAPI.createPositionInStoreOrWarehouse(param);
      if (resApi.Status) {
        res.status = true;
        onClear();
        return res;
      }
      res.message = resApi.Message;
      return res;
    }
    return res;
  }

  const onUpdate = async (): Promise<any> => {
    let res: ResponseUseCase<any> = {
      status: false,
      data: undefined,
      message: undefined
    }
    if (validate()) {
      let param = {
        name: data.code_location,
        object_type: type,
        object_name: data.object_name,
        object_id: data.object_id,
        is_active: 1,
        is_default: 0,
        description: data?.describe,
        coordinates: data.coordinates,
        image_ids: data?.images?.id ? [data?.images?.id] : data?.image_ids,
      }

      let resApi = await WarehouseAPI.updatePositionInStoreOrWarehouse(data.id, param);
      if (resApi.Status) {
        res.status = true;
        onClear();
        return res;
      }
      res.message = resApi.Message;
      return res;
    }
    return res;
  }

  return {
    data: data,
    onClear: onClear,
    onSubmit: onSubmit,
    onUpdate: onUpdate,
    initDataUpdate: initDataUpdate
  }
}
