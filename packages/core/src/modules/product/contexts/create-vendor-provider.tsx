
import { makeAutoObservable, observable } from 'mobx';
import { observer } from "mobx-react";
import moment from 'moment';
import React, { useContext, useState } from "react";
import { ProductAPI } from '../../../based/servers';
import { ManageVendorModel, ResponseUseCase } from '../../../models';

export class Country {
    id?: number;
    name?: string;
}
export class DataCreateVendorModel {
    @observable id?: number = undefined;
    @observable name?: string = "";
    @observable created_at: moment.Moment = moment();
    @observable is_active: number = 1;
    @observable country?: Country = undefined
    @observable province_gso_id?: number = undefined;
    @observable district_gso_id?: number = undefined;
    @observable ward_gso_id?: number = undefined;
    @observable zipcode?: string = "";
    @observable tax_code?: string = "";
    @observable contact_name?: string = "";
    @observable phone_number?: string = undefined;
    @observable email?: string = "";
    @observable fax?: string = "";
    @observable url?: string = "";
    @observable description?: string = "";
    @observable province?: string = undefined;
    @observable district?: string = undefined
    @observable wards?: string = undefined
    @observable address?: string = ''
    @observable image_id!: number[]
    @observable errName?: string = undefined
    @observable errTaxCode?: string = undefined
    @observable errProvince?: string = undefined
    @observable errDistrict?: string = undefined
    @observable errWards?: string = undefined
    @observable errAddress?: string = undefined
    @observable errComtactName?: string = undefined
    @observable errPhoneNumber?: string = undefined
    @observable errEmail?: string = undefined
    @observable errImage?: string = undefined

    constructor() {
        makeAutoObservable(this)
    }
}

export const CreateVendorContext = React.createContext<CreateVendorContextType>({
    data: new DataCreateVendorModel(),
    onSubmit: () => new Promise(() => { }),
    onUpdate: () => new Promise(() => { }),
    onDelete: (id) => new Promise(() => { }),
    onClear: () => { },
    validateInput: () => new Promise(() => { }),
    initDataUpdate: (unitUpdate: ManageVendorModel) => { " " },
})

export type CreateVendorContextType = {
    data: DataCreateVendorModel
    onSubmit: () => Promise<ResponseUseCase<any>>
    onUpdate: () => Promise<ResponseUseCase<any>>
    onClear: () => void
    onDelete: (id) => Promise<any>
    validateInput: () => Promise<boolean>
    initDataUpdate: (unitUpdate: ManageVendorModel) => void
}

export function useCreateVendorContext(): CreateVendorContextType {
    return useContext(CreateVendorContext)
}

interface IProps {
    children: React.ReactNode
}

export const CreateVendorProvider = observer(({ children }: IProps) => {
    const zoomUsValue = useProviderCreateVendorContext()
    return <CreateVendorContext.Provider value={zoomUsValue}>{children}</CreateVendorContext.Provider>
})

function useProviderCreateVendorContext(): CreateVendorContextType {
    const [data, setData] = useState<DataCreateVendorModel>(new DataCreateVendorModel())

    const onSubmit = async (): Promise<ResponseUseCase<any>> => {
        let res: ResponseUseCase<any> = {
            status: false,
            data: undefined,
            message: "",
        }
        let param = {
            name: data.name,
            is_active: data.is_active,
            province: data.province,
            district: data.district,
            ward: data.wards,
            province_gso_id: data.province_gso_id,
            district_gso_id: data.district_gso_id,
            ward_gso_id: data.ward_gso_id,
            zipcode: data.zipcode,
            address: data.address,
            contact_name: data.contact_name,
            phone_number: data.phone_number,
            email: data.email,
            fax: data.fax,
            tax_code: data.tax_code,
            url: data.url,
            image_ids: data.image_id,
            description: data.description,
            created_at: moment(data.created_at).format('YYYY-MM-DD')
        }
        let resApi = await ProductAPI.createVendor(param)
        if (resApi.Status) {
            res.status = true;
            res.message = resApi.Message;
            onClear();
            return res;
        }
        res.message = resApi.Message;
        return res;
    }

    const initDataUpdate = async (employeeUpdate) => {
        let resDetail = await getDetailUser(employeeUpdate.id);
        data.id = resDetail.id;
        data.name = resDetail.name;
        data.is_active = resDetail.is_active;
        data.province = resDetail.province;
        data.province_gso_id = resDetail.province_gso_id;
        data.district = resDetail.district;
        data.district_gso_id = resDetail.district_gso_id;
        data.wards = resDetail.ward;
        data.ward_gso_id = resDetail.ward_gso_id;
        data.zipcode = resDetail.zipcode;
        data.address = resDetail.address;
        data.contact_name = resDetail.contact_name;
        data.phone_number = resDetail.phone_number;
        data.email = resDetail.email;
        data.fax = resDetail.fax;
        data.url = resDetail.url;
        data.tax_code = resDetail.tax_code,
            data.description = resDetail.description;
        data.image_id = resDetail.image_ids;
        data.created_at = resDetail.created_at;
    }

    const getDetailUser = async (id) => {
        let resDetail = await ProductAPI.getVendorDetail(id)
        if (resDetail.Status) {
            return resDetail.Data.data;
        }
        return undefined;
    }

    const validate = async () => {
        data.errName = undefined
        data.errProvince = undefined
        data.errDistrict = undefined
        data.errWards = undefined
        data.errAddress = undefined
        data.errComtactName = undefined
        data.errPhoneNumber = undefined
        data.errEmail = undefined
        data.errImage = undefined
        data.errImage = undefined
        data.errTaxCode = undefined

        let isCheck = true
        if (data.name == '') {
            data.errName = "error_name"
            isCheck = false
        }
        if (data.tax_code == '') {
            data.errTaxCode = "error_tax_code"
            isCheck = false
        }
        if (data.province == undefined) {
            data.errProvince = 'error_province'
            isCheck = false
        }
        if (data.district == undefined) {
            data.errDistrict = 'error_district'
            isCheck = false
        }
        if (data.wards == undefined) {
            data.errWards = 'error_ward'
            isCheck = false
        }
        if (data.address == '') {
            data.errAddress = 'error_address'
            isCheck = false
        }
        if (data.image_id == null) {
            data.errImage = 'error_image'
            isCheck = false
        }
        return isCheck
    }

    const onUpdate = async (): Promise<ResponseUseCase<any>> => {
        let res: ResponseUseCase<any> = {
            status: false,
            data: undefined,
            message: undefined
        }

        if (data?.id) {
            let params = {
                name: data.name,
                is_active: data.is_active,
                province: data.province,
                province_gso_id: data.province_gso_id,
                district: data.district,
                district_gso_id: data.district_gso_id,
                wards: data.wards,
                ward_gso_id: data.ward_gso_id,
                zipcode: data.zipcode,
                address: data.address,
                contact_name: data.contact_name,
                phone_number: data.phone_number,
                tax_code: data.tax_code,
                email: data.email,
                fax: data.fax,
                url: data.url,
                description: data.description,
                image_ids: data.image_id,
                created_at: data.created_at,
            }
            let resApi = await ProductAPI.upDateVendor(data.id, params)
            if (resApi.Status) {
                res.status = true
                res.message = resApi.Message;
                onClear()
            } else {
                res.status = false
                res.message = resApi.Message
            }
        }
        return res
    }

    const onDelete = async (item) => {
        let res: ResponseUseCase<any> = {
            status: false,
            data: undefined,
            message: undefined
        }
        if (item.id) {
            let resApi = await ProductAPI.deleteVendor(item!.id)
            if (resApi.Status) {
                res.status = true
                res.message = resApi.Message;
            } else {
                res.status = false
                res.message = resApi.Message
            }
        }
        return res
    }

    const onClear = () => {
        setData(new DataCreateVendorModel())
    }

    return {
        data: data,
        onSubmit: onSubmit,
        validateInput: validate,
        onClear: onClear,
        onUpdate: onUpdate,
        initDataUpdate: initDataUpdate,
        onDelete: onDelete
    }
}

