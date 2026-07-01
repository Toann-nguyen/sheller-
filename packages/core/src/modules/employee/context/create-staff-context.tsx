import { IsNotEmpty, IsPhoneNumber, IsString, MinLength } from 'class-validator';
import { makeAutoObservable, makeObservable, observable, runInAction } from 'mobx';
import { observer } from 'mobx-react';
import React, { useContext, useState } from 'react';
import "reflect-metadata";
import { ImagesProductModel, UserAPI } from '../../../based/servers';
import { IStaffCreate } from '../../../based/servers/params/staff.param';
import { IStaffModel, IUser } from '../../../models';
import { ResponseUseCase } from '../../../models/response-usecase-model';
import { StaffUseCase } from '../usecase/employee-usecase';

export class CreateStaffObject {
  @IsString()
  @IsNotEmpty({ message: "err_name" })
  fullname!: string

  // @IsString()
  // @IsNotEmpty({ message: "err_email" })
  // @IsEmail({}, { message: "err_validate_email" })
  email!: string;

  @IsString()
  @IsNotEmpty({ message: "err_phone" })
  @IsPhoneNumber("VN", { message: "err_phone" })
  phone_number!: string;

  @IsString()
  @MinLength(6)
  // @MaxLength(20)
  @IsNotEmpty({ message: "err_user_name" })
  username!: string

  // @IsString()
  // @MinLength(6)
  // @MaxLength(20)
  // @IsNotEmpty({ message: "err_password" })
  // @Matches(/^(?=.*[A-Z]).{6,20}$/, { message: 'err_password_less_6' })
  password!: string;

  // @IsString()
  // @MinLength(6)
  // @MaxLength(20)
  // @IsNotEmpty({ message: "err_re_password" })
  // @Match('password', { message: "err_check_password" })
  re_password!: string;
}




export type CreateStaffContextType = {
  data: DataCreateStaffType
  onSubmit: () => Promise<any>
  onUpdate: () => Promise<any>
  onClear: () => void
  initDataUpdate: (employeeUpdate: IStaffModel) => void
}

export class DataCreateStaffType {
  @observable id?: string = undefined;
  @observable avatar?: any = undefined;
  @observable avatar_image_id?: number = undefined;
  @observable image?: File = undefined;
  @observable images?: ImagesProductModel = undefined;
  @observable avatar_url?: string = undefined;
  @observable fullname: string = '';
  @observable err_name?: string = '';
  @observable phone_number: string = '';
  @observable err_phone?: string = '';
  @observable email: string = '';
  @observable err_email?: string = '';
  @observable address: string = '';
  @observable dob?: string = undefined;
  @observable is_detail: boolean = false;
  @observable gender: number = 1;
  @observable language: number = 1;
  @observable department: any = undefined;
  @observable position: any = undefined;
  @observable direct_manager?: IUser = undefined;
  @observable direct_manager_id?: number = undefined;
  @observable username: string = '';
  @observable err_user_name?: string = '';
  @observable password: string = '';
  @observable err_password?: string = '';
  @observable re_password: string = '';
  @observable err_re_password?: string = '';
  @observable err_check_password?: string = '';
  @observable err_password_less_6?: string = '';
  @observable is_active: number = 1;
  @observable note?: string = "";
  @observable roles: IPropsDataEmployeeRole[] = [];
  @observable err_roles?: string = '';
  constructor() {
    makeAutoObservable(this)
  }
}

export class IPropsDataEmployeeRole {
  id?: number
  @observable name?: string
  @observable warehouse: IPropsAddress[] = []
  @observable pos: IPropsAddress[] = []
  constructor() {
    makeObservable(this);
  }
}
export class IPropsAddress {
  id?: number
  name?: string
  address?: string
}

export const CreateStaffContext = React.createContext<CreateStaffContextType>({
  data: new DataCreateStaffType(),
  onSubmit: () => new Promise<any>(() => { }),
  onUpdate: () => new Promise<any>(() => { }),
  onClear: () => { },
  initDataUpdate: (employeeUpdate: IStaffModel) => { " " }
})

export function useCreateStaffContext(): CreateStaffContextType {
  return useContext(CreateStaffContext)
}

interface IProps {
  children: React.ReactNode
}

export const CreateStaffProvider = observer(({ children }: IProps) => {
  const zoomUsValue = useProviderCreateStaffContext()
  return <CreateStaffContext.Provider value={zoomUsValue}>{children}</CreateStaffContext.Provider>
})


function useProviderCreateStaffContext(): CreateStaffContextType {
  const [data, setData] = useState<DataCreateStaffType>(new DataCreateStaffType())

  const initDataUpdate = async (employeeUpdate) => {
    let resDetail = await getDetailUser(employeeUpdate.id);
    Object.assign(data, new DataCreateStaffType());
    runInAction(() => {
      data.id = resDetail.id;
      data.fullname = resDetail.fullname;
      data.avatar_url = resDetail.avatar;
      data.email = resDetail.email;
      data.phone_number = resDetail.phone_number;
      data.username = resDetail.username;
      data.is_active = resDetail.is_active;
      data.note = resDetail.note;
      data.gender = resDetail.gender;
      data.language = resDetail.language;
      data.dob = resDetail.dob;
      let item_direct_manager: IUser = {
        id: resDetail.direct_manager_id,
        fullname: resDetail.direct_manager,
      };
      data.direct_manager = item_direct_manager;
      data.department = resDetail.department;
      data.position = resDetail.position;
      data.avatar_image_id = resDetail?.avatar_image_id;
      if (resDetail?.roles.length > 0) {
        data.roles[0] = new IPropsDataEmployeeRole();
        data.roles[0].id = resDetail?.roles[0]?.id!;
        data.roles[0].name = resDetail?.roles[0].name;
        data.roles[0].warehouse = resDetail?.roles[0].warehouse;
        data.roles[0].pos = resDetail?.roles[0].pos;
      }
    })
  }

  const getDetailUser = async (id) => {
    let resDetail = await UserAPI.getDetailUser(id)
    if (resDetail.Status) {

      return resDetail.Data.data;
    }
    return undefined;
  }

  const validate = () => {
    data.err_name = undefined
    data.err_phone = undefined
    data.err_email = undefined
    data.err_user_name = undefined
    data.err_password = undefined
    data.err_re_password = undefined
    data.err_check_password = undefined
    data.err_password_less_6 = undefined
    let isCheck = true
    let mailFormat = /^([A-Za-z0-9_\-\.])+\@([A-Za-z0-9_\-\.])+\.([A-Za-z]{2,4})$/
    if (data.fullname == '') {
      data.err_name = 'err_name'
      isCheck = false
    }
    if (data.phone_number == '') {
      data.err_phone = 'err_phone'
      isCheck = false
    }
    if (data.email == '') {
      data.err_email = 'err_email'
      isCheck = false
    }
    if (!data.email.match(mailFormat) && data.email != '') {
      data.err_email = 'err_validate_email'
      isCheck = false
    }
    if (data.username == '') {
      data.err_user_name = 'err_user_name'
      isCheck = false
    }
    if (!data.id && data.password == '') {
      data.err_password = 'err_password'
      isCheck = false
    }
    if (data.password && data.password.length < 6) {
      data.err_password = 'err_password_less_6'
      isCheck = false
    }
    if (data.password && data.re_password == '') {
      data.err_re_password = 'err_re_password'
      isCheck = false
    }
    if (data.roles.length == 0) {
      data.err_roles = 'err_roles'
      isCheck = false
    }
    if (!data.id && data.password != data.re_password && data.re_password != '') {
      data.err_check_password = 'err_check_password'
      data.err_re_password = undefined
      isCheck = true
    }
    if (
      data.re_password == data.password &&
      data.re_password != '' &&
      data.password != '' &&
      data.fullname != '' &&
      data.email != '' &&
      data.phone_number != '' &&
      data.username != '' &&
      data.err_roles != ''
    ) {
      data.err_name = undefined
      data.err_phone = undefined
      data.err_email = undefined
      data.err_user_name = undefined
      data.err_password = undefined
      data.err_re_password = undefined
      data.err_check_password = undefined
      data.err_roles = undefined
      isCheck = true
    }
    return isCheck
  }

  const onClear = () => {
    Object.assign(data, new DataCreateStaffType());
  }

  function dataURLtoFile(dataurl, filename) {
    var arr = dataurl.split(','),
      mime = arr[0].match(/:(.*?);/)[1],
      bstr = atob(arr[arr.length - 1]),
      n = bstr.length,
      u8arr = new Uint8Array(n);
    while (n--) {
      u8arr[n] = bstr.charCodeAt(n);
    }
    return new File([u8arr], filename, { type: mime });
  }

  const onSubmit = async (): Promise<ResponseUseCase<any>> => {
    let res: ResponseUseCase<any> = {
      status: false,
      data: undefined,
      message: undefined
    }
  
    let pos_ids: number[] = data.roles[0].pos?.map(x => x?.id!) || [];
    let warehouse_ids: number[] = data.roles[0].warehouse?.map(x => x?.id!) || [];
    let params: IStaffCreate = {
      fullname: data?.fullname,
      username: data?.username,
      email: data?.email,
      phone_number: data?.phone_number,
      password: data?.password,
      password_confirmation: data.re_password,
      gender: data?.gender,
      language: data?.language,
      dob: data.dob,
      role_info: [
        {
          role_id: data?.roles[0]?.id!,
          is_work_all_warehouse: 0,
          warehouse_ids: warehouse_ids,
          pos_ids: pos_ids
        }
      ],
      avatar_image_id: data?.images?.id,
      is_active: data?.is_active,
      position_id: data?.position?.id,
      position: data?.position?.name,
      department_id: data?.department?.id,
      department: data?.department?.name,
      direct_manager_id: data?.direct_manager?.id,
      direct_manager: data?.direct_manager?.fullname
    }
    if (data?.avatar && data?.avatar.startsWith("data:")) {
      params.avatar_file = dataURLtoFile(data?.avatar, 'avatar.png');
    }

    const uc = new StaffUseCase()
    let resUC = await uc.addNewUser(params)
    if (resUC.Status) {
      res.status = true
      res.message = 'success_create_new_staff'
      onClear()
    } else {
      res.status = false
      res.message = resUC.Message
    }
    return res
  }

  const onUpdate = async (): Promise<any> => {
    let res: ResponseUseCase<any> = {
      status: false,
      data: undefined,
      message: undefined
    }
    // if (!validate()) {
    //   res.message = 'error'
    //   return res
    // }
    if (data?.id) {
      let pos_ids: number[] = data.roles[0].pos?.map(x => x?.id!) || [];
      let warehouse_ids: number[] = data.roles[0].warehouse?.map(x => x?.id!) || [];
      let params: IStaffCreate = {
        fullname: data?.fullname,
        username: data?.username,
        email: data?.email,
        phone_number: data?.phone_number,
        password: data?.password,
        password_confirmation: data?.re_password,
        gender: data?.gender,
        language: data?.language,
        dob: data.dob,
        role_info: [
          {
            role_id: data?.roles[0]?.id!,
            is_work_all_warehouse: 0,
            warehouse_ids: warehouse_ids,
            pos_ids: pos_ids
          }
        ],
        avatar_image_id: data?.images?.id,
        is_active: data?.is_active,
        position_id: data?.position?.id,
        position: data?.position?.name,
        department_id: data?.department?.id,
        department: data?.department?.name,
        direct_manager_id: data?.direct_manager?.id,
        direct_manager: data?.direct_manager?.fullname
      }

      console.log('data?.avatar', data?.avatar)
      if (data?.avatar && data?.avatar.startsWith("data:")) {
        params.avatar_file = dataURLtoFile(data?.avatar, 'avatar.png');
      }


      const uc = new StaffUseCase()
      let resUC = await uc.updateDetailUser(data!.id, params)
      if (resUC.Status) {
        res.status = true
        res.message = 'success_update_staff'
        onClear()
      } else {
        res.status = false
        res.message = resUC.Message
      }
    }
    return res
  }

  return {
    data: data,
    onSubmit: onSubmit,
    onUpdate: onUpdate,
    onClear: onClear,
    initDataUpdate: initDataUpdate
  }
}
