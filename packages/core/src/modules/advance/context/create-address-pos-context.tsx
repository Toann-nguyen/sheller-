import { makeObservable, observable } from 'mobx'
import { observer } from 'mobx-react'
import React, { useContext, useState } from 'react'
import { ImagesProductModel } from '../../../based/servers'
import { IPOSCreate, IWarehouseType } from '../../../based/servers/params/pos.param'
import { ResponseUseCase } from '../../../models'
import { AddressPOSUseCase } from '../usecase/address-pos-usecase'
import { AddressPOSContextType } from './address-pos-context'

export type CreateAddressPOSContextType = {
  data: DataCreateAddressPOSType;
  onClear: () => void;
  onSubmit: () => Promise<any>;
}


export class DataCreateAddressPOSType {
  @observable name: string = ''
  @observable errName?: string = ''
  @observable city: any = undefined
  @observable errCity?: string = ''
  @observable district: any = undefined
  @observable errDistrict?: string = ''
  @observable wards: any = undefined
  @observable errWards?: string = ''
  @observable address: string = ''
  @observable errAddress?: string = ''
  @observable tax: string = ''
  @observable errTax?: string = ''
  @observable branch_name: string = ''
  @observable errBranchName?: string = ''
  @observable leader: any = undefined
  @observable errLeader?: string = ''
  @observable cashier: any = undefined
  @observable errCashier?: string = ''
  @observable phone_number: string = ''
  @observable errPhoneNumber?: string = ''
  @observable status: 1 | 0 = 1;
  @observable note: string = ''
  @observable warehouse: IWarehouseType[] = []
  @observable warehouseName: string = ''
  @observable statusCreateAutoWarehouse: 'using' | 'stop_using' = 'using'
  @observable noteCreateAutoWarehouse: string = '';
  // @observable images?: string[] | File[] = [];
  @observable image?: File = undefined;
  @observable images?: ImagesProductModel[] = undefined;
  @observable preview?: string | File = undefined;
  @observable image_ids?: any[] = [];
  @observable has_warehouse: boolean = true;
  constructor() {
    makeObservable(this)
  }
}

export const CreateAddressPOSContext = React.createContext<CreateAddressPOSContextType>({
  data: new DataCreateAddressPOSType(),
  onSubmit: () => new Promise<any>(() => { }),
  onClear: () => { }
})

export function useCreateAddressPOSContext(): CreateAddressPOSContextType {
  return useContext(CreateAddressPOSContext)
}

interface IProps {
  children: React.ReactNode;
  context: any;
}

export const CreateAddressPOSProvider = observer(({ children, context }: IProps) => {
  const zoomUsValue = useProviderCreateAddressPOSContext(context)
  return <CreateAddressPOSContext.Provider value={zoomUsValue}>{children}</CreateAddressPOSContext.Provider>
})

function useProviderCreateAddressPOSContext(context): CreateAddressPOSContextType {
  const [data, setData] = useState<DataCreateAddressPOSType>(new DataCreateAddressPOSType())
  const { itemUpdate, setItemUpdate } = useContext(context) as AddressPOSContextType;

  const initDataUpdate = () => {

    Object.assign(data, new DataCreateAddressPOSType());
    data.name = itemUpdate?.name || "";
    data.city = {
      name: itemUpdate?.province,
      gso_id: itemUpdate?.province_gso_id,
    };
    data.district = {
      name: itemUpdate?.district,
      gso_id: itemUpdate?.district_gso_id,
    };
    data.wards = {
      name: itemUpdate?.ward,
      gso_id: itemUpdate?.ward_gso_id,
    };
    data.address = itemUpdate?.address || "";
    data.phone_number = itemUpdate?.phone_number || "";
    data.tax = itemUpdate?.tax_code || "";
    data.branch_name = itemUpdate?.branch || "";
    data.leader = itemUpdate?.head;
    data.cashier = itemUpdate?.cashier;
    data.status = itemUpdate?.is_active ? 1 : 0;
    data.note = itemUpdate?.note || "";
    data.images = itemUpdate?.images;
    itemUpdate?.image_ids?.map(item => (
      data.image_ids?.push({
        id: item,
      })
    ))
    data.warehouse = itemUpdate?.warehouse || [];
    data.has_warehouse = itemUpdate?.warehouse?.length ?? 0 > 0 ? true : false
  }

  React.useEffect(() => {
    if (itemUpdate)
      initDataUpdate()
  }, [itemUpdate])

  const validate = () => {
    data.errName = undefined
    data.errCity = undefined
    data.errDistrict = undefined
    data.errWards = undefined
    data.errAddress = undefined
    data.errPhoneNumber = undefined
    data.errTax = undefined
    data.errBranchName = undefined
    data.errLeader = undefined
    data.errCashier = undefined
    let isCheck = true
    if (data.name == '') {
      data.errName = 'error_name_empty'
      isCheck = false
    }
    if (data.city == undefined) {
      data.errCity = 'error_city_empty'
      isCheck = false
    }
    if (data.district == undefined) {
      data.errDistrict = 'error_district_empty'
      isCheck = false
    }
    if (data.wards == undefined) {
      data.errWards = 'error_wards_empty'
      isCheck = false
    }
    if (data.address == '') {
      data.errAddress = 'error_address_empty'
      isCheck = false
    }
    // if (data.phone_number == '') {
    //   data.errPhoneNumber = 'error_phone_number_empty'
    //   isCheck = false
    // }
    // if (data.tax == '') {
    //   data.errTax = 'error_tax_empty'
    //   isCheck = false
    // }

    // if (data.branch_name == '') {
    //   data.errBranchName = 'error_branch_name_empty'
    //   isCheck = false
    // }
    // if (data.leader == undefined) {
    //   data.errLeader = 'error_leader_empty'
    //   isCheck = false
    // }
    // if (data.cashier == undefined) {
    //   data.errCashier = 'error_cashier_empty'
    //   isCheck = false
    // }
    return isCheck
  }

  const onClear = () => {
    setData(new DataCreateAddressPOSType());
    setItemUpdate(undefined);
  }

  const onSubmit = async (): Promise<any> => {
    try {
      let res: ResponseUseCase<any> = {
        status: false,
        data: undefined,
        message: undefined
      }
      if (!validate()) {
        res.message = 'error'
        return res
      }
      let param: IPOSCreate = {
        is_active: data.status,
        name: data.name,
        branch: data.branch_name,

        // image_files: data.images,
        phone_number: data.phone_number,
        tax_code: data.tax,
        province: data.city.name,
        province_gso_id: data.city.gso_id,
        district: data.district.name,
        district_gso_id: data.district.gso_id,
        ward: data.wards.name,
        ward_gso_id: data.wards.gso_id,
        address: data.address,
        note: data.note,
        image_ids: [],
        has_warehouse: data?.has_warehouse ? 1 : 0
      }

      data?.image_ids?.map(item => (
        param?.image_ids?.push(item.id)
      ))
      // param.image_ids = [...data.image_ids!];
      if (data.cashier) {
        param.cashier = {
          id: data.cashier.id,
          fullname: data.cashier.fullname
        }
      }

      if (data.leader) {
        param.head = {
          id: data.leader.id,
          fullname: data.leader.fullname
        }
      }

      if (itemUpdate) {
        param.id = itemUpdate.id;
      }

      let fromData = new FormData();
      for (const key in param) {
        if (Object.prototype.hasOwnProperty.call(param, key)) {
          const element = param[key];
          fromData.append(key, element);
        }
      }

      const uc = new AddressPOSUseCase()
      let resUC;
      if (itemUpdate) {
        resUC = await uc.updateAddressPOS(itemUpdate.id!, param)
      } else
        resUC = await uc.createAddressPOS(param);
      if (resUC.Status) {
        res.status = true
        if (itemUpdate) {
          res.message = 'success_update_address_pos'
        } else
          res.message = 'success_create_address_pos'
        onClear()
      } else {
        res.status = false
        res.message = resUC.Message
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
