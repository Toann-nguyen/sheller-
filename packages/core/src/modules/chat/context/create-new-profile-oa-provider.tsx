import { observer } from "mobx-react";
import React, { useContext, useEffect, useState } from "react";
import { ChatAPI, DataProfileOaModel, FileDetail, ProfileOaDocument, } from '../../../based/servers';
import { IS_SHIPPING_PARTNER, ProfileOaChatModel, ResponseUseCase } from '../../../models';
import { useManagementProfileOAContext } from "./management-profile-oa-state";



export const CreateProfileOaContext = React.createContext<CreateProfileOaContextType>({
    data: new DataProfileOaModel(),
    files: new ProfileOaDocument(),
    onSubmit: () => new Promise<any>(() => { }),
    onClear: () => { },
})

export type CreateProfileOaContextType = {
    data: DataProfileOaModel
    files: ProfileOaDocument
    onSubmit: () => Promise<any>
    onClear: () => void
}

export function useCreateProfileOaContext(): CreateProfileOaContextType {
    return useContext(CreateProfileOaContext)
}

interface IProps {
    children: React.ReactNode
}

export const CreateProfileOaProvider = observer(({ children }: IProps) => {
    const zoomUsValue = useProviderCreateStaffContext()
    return <CreateProfileOaContext.Provider value={zoomUsValue}>{children}</CreateProfileOaContext.Provider>
})

function useProviderCreateStaffContext(): CreateProfileOaContextType {
    const [data, setData] = useState<DataProfileOaModel>(new DataProfileOaModel())
    const [files, setFiles] = useState<ProfileOaDocument>(new ProfileOaDocument())
    const { isCreateOrUpdate, itemUpdate, setItemUpdate, setCreateOrUpdate } = useManagementProfileOAContext()


    const getDetailProfileOa = async (id) => {
        let res = await ChatAPI.getDetailProFileOA(id);
        if (res.Status) {
            return res.Data;
        }
        return undefined;
    }

    const initData = async (item?: ProfileOaChatModel) => {
        let resDetail = await getDetailProfileOa(item?.id)
        console.log(resDetail, "resDetail")
        if (resDetail) {
            data.id = resDetail.id;
            data.OA_id_card = resDetail?.oa_id;
            data.link_OA = resDetail?.link_account_oa;
            data.catalog = resDetail?.categories;
            data.fullName = resDetail?.full_name;
            data.phone_number = resDetail?.phone;
            data.date_of_birth = resDetail?.birthday;
            data.is_shipping_partner = resDetail?.is_shipping_unit;

            files.card_id_back = new FileDetail()
            files.card_id_back.fileId = resDetail.cccd_after_file.id
            files.card_id_back.filePath = resDetail.cccd_after_file.path
            files.card_id_back.name = resDetail.cccd_after_file.filename

            files.card_id_font = new FileDetail()
            files.card_id_font.fileId = resDetail.cccd_before_file.id
            files.card_id_font.filePath = resDetail.cccd_before_file.path
            files.card_id_font.name = resDetail.cccd_before_file.filename

            files.business_certificate = new FileDetail()
            files.business_certificate.fileId = resDetail.cvxt_file.id
            files.business_certificate.filePath = resDetail.cvxt_file.path
            files.business_certificate.name = resDetail.cvxt_file.filename
        }
    }

    const onClear = () => {
        setItemUpdate(undefined)
        setCreateOrUpdate(undefined)
        setData(new DataProfileOaModel());
        setFiles(new ProfileOaDocument())
    }

    const convertToSting = () => {
        if (data.is_shipping_partner == IS_SHIPPING_PARTNER.YES) return true
        if (data.is_shipping_partner == IS_SHIPPING_PARTNER.NO) return false
        return ""
    }

    const convertTofile = (file: FileDetail) => {
        return new File([""], file.name, { type: file.type, lastModified: file.lastModified })
    }

    const onCreate = async (): Promise<ResponseUseCase<any>> => {
        let res: ResponseUseCase<any> = {
            status: false,
            data: undefined,
            message: undefined
        }
        let formData = new FormData();

        formData.append('cvxt_file', convertTofile(files.business_certificate!));
        formData.append('cccd_after_file', convertTofile(files.card_id_font!));
        formData.append("company", "OWS Vietnam D");
        formData.append('cccd_before_file', convertTofile(files.card_id_back!));
        formData.append('oa_id', data.OA_id_card);
        formData.append('link_account_oa', data.link_OA);
        formData.append('categories', data.catalog);
        formData.append('full_name', data.fullName);
        formData.append('phone', data.phone_number);
        formData.append('birthday', data.date_of_birth);
        formData.append('is_shipping_unit', convertToSting().toString());

        let resApi = await ChatAPI.createNewProfileOA(formData)
        if (resApi.Status) {
            res.status = true
            res.message = "create_success"
        } else {
            res.status = false
            res.message = resApi.Message
        }
        return res
    }
    const onUpdate = async (): Promise<ResponseUseCase<any>> => {
        let res: ResponseUseCase<any> = {
            status: false,
            data: undefined,
            message: undefined
        }
        let formData = new FormData();

        formData.append('cvxt_file', convertTofile(files.business_certificate!));
        formData.append('cccd_after_file', convertTofile(files.card_id_font!));
        formData.append("company", "OWS Vietnam D");
        formData.append('cccd_before_file', convertTofile(files.card_id_back!));
        formData.append('oa_id', data.OA_id_card);
        formData.append('link_account_oa', data.link_OA);
        formData.append('categories', data.catalog);
        formData.append('full_name', data.fullName);
        formData.append('phone', data.phone_number);
        formData.append('birthday', data.date_of_birth);
        formData.append('is_shipping_unit', convertToSting().toString());
        formData.append('_method', "PUT");

        let resApi = await ChatAPI.updateProfileOA(itemUpdate.id, formData)
        if (resApi.Status) {
            res.status = true
            res.message = "update_success"
        } else {
            res.status = false
            res.message = resApi.Message
        }
        return res
    }

    const onSubmit = async () => {
        if (itemUpdate.id) {
            let resSub: ResponseUseCase<any> = await onUpdate();
            return resSub;
        } else {
            let resSub: ResponseUseCase<any> = await onCreate();
            return resSub;
        }
    }


    useEffect(() => {
        if (isCreateOrUpdate && itemUpdate) {
            initData(itemUpdate);
        }
    }, [itemUpdate])

    useEffect(() => {
        if (isCreateOrUpdate && !itemUpdate) {
            setData(new DataProfileOaModel());
            setFiles(new ProfileOaDocument())
        }
    }, [isCreateOrUpdate])


    return {
        data: data,
        files: files,
        onSubmit: onSubmit,
        onClear: onClear
    }
}

