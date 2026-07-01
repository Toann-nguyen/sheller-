import { makeAutoObservable, observable } from 'mobx';
import { observer } from "mobx-react";
import React, { useEffect } from "react";
import { StatusSortProductList, TYPE_DATE } from "../../../based/assets";
import { IBaseContextType, useBaseContextProvider } from "../../../based/context";
import { ProductAPI } from '../../../based/servers';
import { ContactPointVendorModel, VENDOR_STATUS } from '../../../models';
import { ContactPointUseCase } from '../usecase';

export class ContactPointVendorContextType extends IBaseContextType<ContactPointVendorModel, ContactPointVendorFilterType> {
    dataCreate?: ContactPointVendorModel
    onCreateContactPointVendor!: () => Promise<{ data: ContactPointVendorModel, message: string, status: boolean }>
    onUpdateContactPointVendor!: () => Promise<{ data: ContactPointVendorModel, message: string, status: boolean }>
    onDeleteContactPointVendor!: (contact_point_id: number) => Promise<{ message: string, status: boolean }>
    resetForm!: () => void
    onValidate!: () => Promise<boolean>
}

class StatusFilterType {
    @observable type!: StatusSortProductList
    @observable start?: string
    @observable end?: string
    @observable typeTime?: TYPE_DATE
    constructor() {
        makeAutoObservable(this)
    }
}

export class ContactPointVendorFilterType {
    @observable status?: VENDOR_STATUS
    @observable sort?: string = '-' + StatusSortProductList.created_at
    constructor() {
        makeAutoObservable(this)
    }
}

interface IProviderProps {
    children: React.ReactNode
    vendor_id: number
}

export const ContactPointVendorContext = React.createContext<ContactPointVendorContextType | null>(null)
export const ContactPointVendorProvider = observer(({ children, vendor_id }: IProviderProps) => {
    const [dataCreate, setDataCreate] = React.useState<ContactPointVendorModel>(new ContactPointVendorModel())

    const context = useBaseContextProvider<ContactPointVendorFilterType, ContactPointVendorModel>(
        new ContactPointVendorFilterType(),
        request
    )
    React.useEffect(() => {
        context.onRefresh()
    }, [])

    async function request(
        filter: ContactPointVendorFilterType,
        index,
        pageSize
    ): Promise<{ count: number; offset: number; list: ContactPointVendorModel[] }> {
        const uc = new ContactPointUseCase()

        return await uc.fetchInternal(vendor_id, { ...filter },
            index,
            pageSize,
        )
    }

    const onValidate = async () => {
        let isValid = true

        if (dataCreate.name === undefined || dataCreate.name === null || dataCreate.name === "") {
            isValid = false
            dataCreate.errorName = "error_name"
        }
        if (!dataCreate.email) {
            isValid = false
            dataCreate.errorEmail = "error_email"
        }
        if (dataCreate.email && !/^\w+([.-]?\w+)@\w+([.-]?\w+)(.\w{2,3})+$/.test(dataCreate.email)) {
            isValid = false
            dataCreate.errorEmail = "error_email2"
        }
        if (!dataCreate.phone_number) {
            isValid = false
            dataCreate.errorPhoneNumber = "error_phone"
        }
        if (dataCreate.phone_number && !/(03|05|07|08|09|01[2|6|8|9])+([0-9]{8})\b/.test(dataCreate.phone_number)) {
            isValid = false
            dataCreate.errorPhoneNumber = "error_phone2"
        }
        if (dataCreate.address === undefined || dataCreate.address === null || dataCreate.address === "") {
            isValid = false
            dataCreate.errorAddress = "err_address"
        }
        if (dataCreate.province === undefined || dataCreate.province === null || dataCreate.province === "") {
            isValid = false
            dataCreate.errorDistrict = "err_address2"
        }
        if (dataCreate.district === undefined || dataCreate.district === null || dataCreate.district === "") {
            isValid = false
            dataCreate.errorDistrict = "err_address2"
        }
        if (dataCreate.ward === undefined || dataCreate.ward === null || dataCreate.ward === "") {
            isValid = false
            dataCreate.errorDistrict = "err_address2"
        }

        return isValid
    }
    const onCreateContactPointVendor = async (): Promise<{ data: ContactPointVendorModel, message: string, status: boolean }> => {
        const params = {
            ...dataCreate,
            vendor_id: vendor_id
        }
        const res = {
            data: new ContactPointVendorModel(),
            message: '',
            status: false
        }
        const resApi = await ProductAPI.createContactPointVendor(vendor_id, params)
        if (resApi.Status) {
            res.data = resApi.Data.data
            res.status = true
            res.message = resApi.Message
        } else {
            res.message = resApi.Message
            res.status = false
        }
        return res;
    }

    const onUpdateContactPointVendor = async (): Promise<{ data: ContactPointVendorModel, message: string, status: boolean }> => {
        const contact_point_id = dataCreate?.id
        const params = {
            ...dataCreate,
            vendor_id: vendor_id
        }
        const res = {
            data: new ContactPointVendorModel(),
            message: '',
            status: false
        }
        const resApi = await ProductAPI.updateContactPointVendor(vendor_id, contact_point_id, params)
        if (resApi.Status) {
            res.data = resApi.Data.data
            res.status = true
            res.message = resApi.Message
        } else {
            res.message = resApi.Message
            res.status = false
        }
        return res;
    }

    const onDeleteContactPointVendor = async (contact_point_id: number): Promise<{ message: string, status: boolean }> => {
        const res = {
            message: '',
            status: false
        }
        const resApi = await ProductAPI.deleteContactPointVendor(vendor_id, contact_point_id)
        if (resApi.Status) {
            res.status = true
            res.message = resApi.Message
            await context.onRefresh()
        } else {
            res.message = resApi.Message
            res.status = false
        }
        return res;

    }

    const resetForm = () => {
        setDataCreate(new ContactPointVendorModel())
        context.setItemUpdate(undefined)
    }

    useEffect(() => {
        const newData = new ContactPointVendorModel()
        Object.assign(dataCreate, {...newData, ...context.itemUpdate})
    }, [context.itemUpdate])

    return (
        <ContactPointVendorContext.Provider value={{
            ...context,
            dataCreate,
            onCreateContactPointVendor,
            onUpdateContactPointVendor,
            onDeleteContactPointVendor,
            resetForm,
            onValidate
        }}>
            {children}
        </ContactPointVendorContext.Provider>
    )
})