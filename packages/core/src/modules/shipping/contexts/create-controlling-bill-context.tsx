import { isObject } from "lodash";
import { runInAction } from "mobx";
import { observer } from "mobx-react";
import React, { useContext, useEffect, useState } from "react";
import { BillOfLadingForControlModel, ControllingBillData, OrderNeedToBeChecked, ShippingAPI } from "../../../based/servers";
import { ACTION_RECONCILIATION_TYPE, CodAndFeeModel, FEE_CHECK_BILL_STATUS, ResponseUseCase } from "../../../models";
import { useCoreStores } from "../../../stores";
import { useManagementCodAndFeesContext } from "./management-fee-and-cod";

export type CreateControllingBillContextType = {
    data: ControllingBillData;
    setData: (value: ControllingBillData) => void;
    onCreateControlBillDraft: () => void;
    dataDetail?: CodAndFeeModel;
    onSubmitStep: () => Promise<ResponseUseCase<any>>;
    onSubmitDraft: () => Promise<ResponseUseCase<any>>;
    uploadDocuments: () => Promise<ResponseUseCase<any>>;
    editNameDocument: () => Promise<ResponseUseCase<any>>;
    deleteFileDocument: () => Promise<ResponseUseCase<any>>;
    openDetailControlBill: (value: any) => void;
    clearData: () => void;
    rejectBill: () => Promise<ResponseUseCase<any>>;
    onDeleteBill: () => Promise<ResponseUseCase<any>>;
}
export const CreateControllingBillsContext = React.createContext<CreateControllingBillContextType>({
    data: new ControllingBillData(),
    setData: (value: ControllingBillData) => { throw "" },
    onCreateControlBillDraft: () => { },
    onSubmitStep: () => new Promise(() => { }),
    onSubmitDraft: () => new Promise(() => { }),
    uploadDocuments: () => new Promise(() => { }),
    editNameDocument: () => new Promise(() => { }),
    deleteFileDocument: () => new Promise(() => { }),
    openDetailControlBill: (value: any) => { throw "" },
    clearData: () => { throw "" },
    rejectBill: () => new Promise(() => { }),
    onDeleteBill: () => new Promise(() => { }),
});
export function useCreateControllingBillsContext(): CreateControllingBillContextType {
    return useContext(CreateControllingBillsContext)
}

interface IProps {
    children: React.ReactNode;
}

export const CreateControllingBillProvider = observer(({ children }: IProps) => {
    const zoomUsValue = useProviderCreateControllingBillContext()

    return <CreateControllingBillsContext.Provider value={zoomUsValue}>{children}</CreateControllingBillsContext.Provider>
})



const useProviderCreateControllingBillContext = (): CreateControllingBillContextType => {
    const { filter, itemUpdate, setItemUpdate, setCreateOrUpdate, isCreateOrUpdate } = useManagementCodAndFeesContext()
    const [data, setData] = useState<ControllingBillData>(new ControllingBillData())
    const [dataDetail, setDataDetail] = useState<CodAndFeeModel>()
    const { sessionStore } = useCoreStores()

    const mappingData = () => {

    }

    const initData = async (result?: any) => {
        let resDetail: CodAndFeeModel;
        if (result) {
            resDetail = result;
        } else {
            resDetail = await getDetailControlBill(data.id)
        }
        if (resDetail) {
            setDataDetail(resDetail)
            data.fee_check_at = resDetail.transportforcontrol_at
            data.created_at = resDetail.created_at
            data.receiver = { id: resDetail.receive_by_id, fullname: resDetail.receive_by_name }
            data.created_by = { id: resDetail.created_by_id, fullname: resDetail.created_by_name }
            data.controller = resDetail.transportforcontrol_by_id ? { id: resDetail.transportforcontrol_by_id, fullname: resDetail.transportforcontrol_by_name } : undefined
            data.shipping_partner = isObject(resDetail.ship_vendor_info) ? resDetail.ship_vendor_info : undefined
            data.export_bill_reference = resDetail.ref_documents ? resDetail.ref_documents : []
            data.id = resDetail.id;
            data.step = resDetail.status === FEE_CHECK_BILL_STATUS.STATUS_DRAFT ? FEE_CHECK_BILL_STATUS.STATUS_NEW : resDetail.status;
            data.code = resDetail.code;
            data.documents = resDetail.documents;
            data.isSelectExportReference = resDetail.ref_documents && resDetail.ref_documents.length > 0 ? true : false
            data.reconcilation_files = resDetail.reconcilation_files
            data.dataOrder = []
            data.deliver = ""
            if (resDetail.transportforcontrol_details && resDetail.transportforcontrol_details.length > 0) {
                data.deliver = resDetail.transportforcontrol_details[0].shipping_account_name
                let transportForControllDetail = resDetail.transportforcontrol_details.map(transportPackage => {
                    let newBillOfLading = { ...new BillOfLadingForControlModel(), ...transportPackage }
                    newBillOfLading.transport_code = newBillOfLading.tracking_code
                    newBillOfLading.package_id = newBillOfLading.packing_id
                    newBillOfLading.ship_vendor_pack_characteristic = newBillOfLading.shipping_characteristics
                    newBillOfLading.controlling_results_status = newBillOfLading.check_packing_status ? newBillOfLading.check_packing_status : ACTION_RECONCILIATION_TYPE.DEFAULT
                    return newBillOfLading as BillOfLadingForControlModel
                })
                transportForControllDetail?.forEach(transportPackage => {
                    let indexExit = data.dataOrder.findIndex(x => x.id == transportPackage.order_info?.id)
                    if (indexExit != undefined && indexExit >= 0) {
                        data.dataOrder = data.dataOrder?.map((obj, index) => {
                            if (index == indexExit) {
                                let billOfLadingExit = obj.bill_of_lading.find(el => el.transport_code == transportPackage.transport_code)
                                if (!billOfLadingExit) {
                                    obj.bill_of_lading.push(transportPackage)
                                }
                            }
                            return obj;
                        })
                    } else {
                        let model = { ...new OrderNeedToBeChecked(), ...transportPackage.order_info };
                        model.bill_of_lading = [transportPackage]
                        data.dataOrder = [...data.dataOrder || [], model];
                    }
                })
            }
        }

    }
    const rejectBill = async () => {
        let res: ResponseUseCase<any> = {
            status: false,
            data: undefined,
            message: "",
        }
        let param: any = {
            status: FEE_CHECK_BILL_STATUS.STATUS_CANCELED
        }

        let resApi = await ShippingAPI.cancleForControlBill(data.id, param);
        if (resApi.Status) {
            res.status = true
            res.message = resApi.Message
        }
        res.message = resApi.Message
        return res;
    }

    const onDeleteBill = async () => {
        let res: ResponseUseCase<any> = {
            status: false,
            data: undefined,
            message: "",
        }

        let resApi = await ShippingAPI.deleteForControlBIll(data.id);
        if (resApi.Status) {
            res.status = true
            res.message = resApi.Message
        }
        res.message = resApi.Message
        return res;
    }


    const openDetailControlBill = (item) => {
        runInAction(() => {
            data.id = item.id;
            initData();
        })
    }

    useEffect(() => {
        if (isCreateOrUpdate) {
            if (itemUpdate) {
                console.log(itemUpdate)
                openDetailControlBill(itemUpdate);
            } else {
                onCreateControlBillDraft()
            }
        } else {
            setDataDetail(undefined);
            setItemUpdate(undefined);
        }
    }, [isCreateOrUpdate, itemUpdate])

    const clearData = () => {
        setDataDetail(undefined);
        setCreateOrUpdate(undefined);
        setData(new ControllingBillData());
    }

    const getDetailControlBill = async (id) => {
        let res = await ShippingAPI.detailControlBill(id);
        if (res.Status) {
            return res.Data.data;
        }
        return undefined;
    }

    const onCreateControlBillDraft = async () => {
        let param = {
            status: FEE_CHECK_BILL_STATUS.STATUS_DRAFT,
            warehouse: {
                id: sessionStore.warehouse_working.id,
                name: sessionStore.warehouse_working.name,
            }
        }
        let resApi = await ShippingAPI.createControlBillDraft(param);
        if (resApi.Status) {
            data!.id = resApi.Data.data.id;
            initData()
        }
    }

    const onSaveDataStep1 = async (isDraft: boolean): Promise<ResponseUseCase<any>> => {
        let res: ResponseUseCase<any> = {
            status: false,
            data: undefined,
            message: "",
        }

        if (data?.id) {
            try {
                let param: any = {
                    "warehouse": {
                        id: sessionStore.warehouse_working.id,
                        name: sessionStore.warehouse_working.name
                    },
                    "transportforcontrol_by": {
                        "id": data.controller?.id,
                        "fullname": data.controller?.fullname
                    },
                    "receive_by": {
                        "id": data.receiver?.id,
                        "fullname": data.receiver?.fullname
                    },
                    "transportforcontrol_at": data.fee_check_at,
                    "status": isDraft ? FEE_CHECK_BILL_STATUS.STATUS_NEW : FEE_CHECK_BILL_STATUS.STATUS_CONTROLING,
                    "ref_documents": data.export_bill_reference?.map(el => {
                        return {
                            "id": el.id,
                            "code": el.code,
                            "created_at": el.created_at
                        }
                    }),
                    "ship_vendor_info": {
                        "id": data.shipping_partner?.id,
                        "code": data.shipping_partner?.code,
                        "name": data.shipping_partner?.name,
                        "owner_name": data.shipping_partner?.owner_name,
                        "business_code": data.shipping_partner?.business_code,
                        "contact_name": data.shipping_partner?.contact_name,
                        "email": data.shipping_partner?.email,
                        "phone_number": data.shipping_partner?.phone_number,
                        "is_active": data.shipping_partner?.is_active,
                        "is_integrated": data.shipping_partner?.is_integrated,
                        "address": data.shipping_partner?.address,
                        "image_ids": data.shipping_partner?.image_ids,
                        "created_at": data.shipping_partner?.created_at
                    },
                    "reconcilation_files": data.reconcilation_files?.map(el => el.id),
                    "items": data.dataBillOfLading.map(el => {
                        return {
                            "tracking_code": el.transport_code,
                            "packing_id": el.package_id,
                            "ship_vendor_specification_id": el?.ship_vendor_specification_id,
                            "ship_vendor_specification_name": el?.ship_vendor_specification_name,
                            "ship_vendor_long": el?.ship_vendor_long,
                            "ship_vendor_width": el?.ship_vendor_width,
                            "ship_vendor_height": el?.ship_vendor_height,
                            "shipping_characteristics": el.ship_vendor_pack_characteristic,
                            "ship_vendor_weight": el.ship_vendor_weight,
                            "shipping_account_name": data.deliver,
                            "ship_vendor_fee": el.ship_vendor_fee,
                            "shipping_address_to": el.shipping_address_to,
                            "shipping_address_from": el.shipping_address_from,
                            // "delivery_status": el.delivery_status,
                            "delivery_status": el.status,
                            "check_packing_status": el.controlling_results_status != ACTION_RECONCILIATION_TYPE.DEFAULT ? el.controlling_results_status : null,
                            "ref_documents_id": el.export_lists_id,
                            "order_info": {
                                "id": el.order_info?.id,
                                "code": el.order_info?.code,
                                "created_at": el.order_info?.created_at,
                                "shipping_fee_for_buyer": el.order_info?.shipping_fee_for_buyer,
                                "shipping_fee_for_seller": el.order_info?.shipping_fee_for_seller,
                                "shipping_fee_in_separate_bill": el.order_info?.shipping_fee_in_separate_bill,
                                "shipping_fee_pay_type": el.order_info?.shipping_fee_pay_type,
                                "value_total": el.order_info?.value_total,
                                "total_bill_done_amount": el.order_info?.total_bill_done_amount,
                                "payment_method": el.order_info?.payment_method,
                                "payment_status_title": el.order_info?.payment_status_title
                            }
                        }
                    })
                }

                let resApi = await ShippingAPI.updateForControlBill(data!.id, param);
                if (resApi.Status) {
                    initData();
                    res.status = true;
                    res.message = resApi.Message;
                    return res
                }
                res.message = resApi.Message;
                return res;

            } catch (error) {
                console.log(error)
            }
        }
        return res;
    }

    const onSaveDataStep2 = async (isDraft): Promise<ResponseUseCase<any>> => {
        let res: ResponseUseCase<any> = {
            status: false,
            data: undefined,
            message: "",
        }

        if (data?.id) {
            try {
                let param: any = {
                    "warehouse": {
                        id: sessionStore.warehouse_working.id,
                        name: sessionStore.warehouse_working.name
                    },
                    "transportforcontrol_by": {
                        "id": data.controller?.id,
                        "fullname": data.controller?.fullname
                    },
                    "transportforcontrol_at": data.fee_check_at,
                    "status": isDraft ? FEE_CHECK_BILL_STATUS.STATUS_CONTROLING : FEE_CHECK_BILL_STATUS.STATUS_FINISHED,
                    "ref_documents": data.export_bill_reference?.map(el => {
                        return {
                            "id": el.id,
                            "code": el.code,
                            "created_at": el.created_at
                        }
                    }),
                    "ship_vendor_info": {
                        "id": data.shipping_partner?.id,
                        "code": data.shipping_partner?.code,
                        "name": data.shipping_partner?.name,
                        "owner_name": data.shipping_partner?.owner_name,
                        "business_code": data.shipping_partner?.business_code,
                        "contact_name": data.shipping_partner?.contact_name,
                        "email": data.shipping_partner?.email,
                        "phone_number": data.shipping_partner?.phone_number,
                        "is_active": data.shipping_partner?.is_active,
                        "is_integrated": data.shipping_partner?.is_integrated,
                        "address": data.shipping_partner?.address,
                        "image_ids": data.shipping_partner?.image_ids,
                        "created_at": data.shipping_partner?.created_at
                    },
                    "reconcilation_files": data.reconcilation_files?.map(el => el.id),
                    "items": data.dataBillOfLading.map(el => {
                        return {
                            "tracking_code": el.transport_code,
                            "packing_id": el.package_id,
                            "ship_vendor_specification_id": el.ship_vendor_specification_id,
                            "ship_vendor_specification_name": el.ship_vendor_specification_name,
                            "ship_vendor_weight": el.ship_vendor_weight,
                            "ship_vendor_fee": el.ship_vendor_fee,
                            "shipping_address_to": el.shipping_address_to,
                            "shipping_address_from": el.shipping_address_from,
                            "delivery_status": el.delivery_status,
                            "check_packing_status": el.controlling_results_status != ACTION_RECONCILIATION_TYPE.DEFAULT ? el.controlling_results_status : null,
                            "ref_documents_id": el.export_lists_id,
                            "order_info": {
                                "id": el.order_info?.id,
                                "code": el.order_info?.code,
                                "created_at": el.order_info?.created_at,
                                "shipping_fee_for_buyer": el.order_info?.shipping_fee_for_buyer,
                                "shipping_fee_for_seller": el.order_info?.shipping_fee_for_seller,
                                "shipping_fee_in_separate_bill": el.order_info?.shipping_fee_in_separate_bill,
                                "shipping_fee_pay_type": el.order_info?.shipping_fee_pay_type,
                                "value_total": el.order_info?.value_total,
                                "total_bill_done_amount": el.order_info?.total_income_amount,
                                "total_income_amount": el.order_info?.total_income_amount,
                                // "payment_method": el.order_info?.payment_method,
                                // "payment_status_title": el.order_info?.payment_status_title
                            }
                        }
                    })
                }

                let resApi = await ShippingAPI.updateForControlBill(data!.id, param);
                if (resApi.Status) {
                    initData();
                    res.status = true;
                    res.message = resApi.Message;
                    return res;
                }
                res.message = resApi.Message;
                return res;
            } catch (error) {
                console.log(error)
            }
        }

        return res;
    }

    const onSubmitDraft = async (): Promise<ResponseUseCase<any>> => {
        let res: ResponseUseCase<any> = {
            status: false,
            data: undefined,
            message: "",
        }
        if (data?.step === FEE_CHECK_BILL_STATUS.STATUS_NEW) {
            let resSub = await onSaveDataStep1(true);
            return resSub;
        }
        if (data?.step === FEE_CHECK_BILL_STATUS.STATUS_CONTROLING) {
            let resSub = await onSaveDataStep2(true);
            return resSub;
        }
        return res;
    }

    const onSubmitStep = async (): Promise<ResponseUseCase<any>> => {
        let res: ResponseUseCase<any> = {
            status: false,
            data: undefined,
            message: "",
        }
        if (data?.step === FEE_CHECK_BILL_STATUS.STATUS_NEW) {
            let resSub = await onSaveDataStep1(false);
            return resSub;
        }
        if (data?.step === FEE_CHECK_BILL_STATUS.STATUS_CONTROLING) {
            let resSub = await onSaveDataStep2(false);
            return resSub;
        }
        return res;
    }

    const uploadDocuments = async (): Promise<ResponseUseCase<any>> => {
        let res: ResponseUseCase<any> = {
            status: false,
            data: undefined,
            message: "",
        }

        if (dataDetail) {
            var formdata = new FormData();

            data.file_documents?.map(x => {
                let item = new File([x], x?.name!, {
                    type: x!.type,
                });
                formdata.append("files[]", item);
                formdata.append("type", "1");
            })

            let resApi = await ShippingAPI.uploadDocuments(dataDetail.id, formdata);
            if (resApi.Status) {
                let detail = await getDetailControlBill(dataDetail.id);
                if (detail) {
                    data.documents = detail.documents;
                }
                data.file_documents = [];
                res.status = true;
                res.message = "upload_document_success";
                return res;
            }
            res.message = "upload_document_failed";
            return res;
        }
        return res;
    }

    const editNameDocument = async (): Promise<ResponseUseCase<any>> => {
        let res: ResponseUseCase<any> = {
            status: false,
            data: undefined,
            message: "",
        }
        let param = {
            filename: data!.edit_document?.filename
        }
        if (dataDetail) {
            let resApi = await ShippingAPI.updateNameDocuments(dataDetail.id, data!.edit_document!.id, param);
            if (resApi.Status) {
                initData()
                res.status = true;
                res.message = "edit_document_success";
                return res;
            }
            res.message = "edit_document_failed";
            return res;
        }
        return res;
    }

    const deleteFileDocument = async (): Promise<ResponseUseCase<any>> => {
        let res: ResponseUseCase<any> = {
            status: false,
            data: undefined,
            message: "",
        }
        let param;
        data?.documents_selected?.map(x => {
            if (!param) {
                return param = x.id;
            } else {
                return param = `${param}, ${x.id}`;
            }
        })

        if (dataDetail) {
            let resApi = await ShippingAPI.deleteFileDocuments(dataDetail.id, param);
            if (resApi.Status) {
                initData()
                res.status = true;
                res.message = "remove_document_success";
                return res;
            }
            res.message = "remove_document_failed";
            return res;
        }
        return res;
    }

    return {
        data: data,
        setData: setData,
        onCreateControlBillDraft: onCreateControlBillDraft,
        onSubmitStep: onSubmitStep,
        onSubmitDraft: onSubmitDraft,
        uploadDocuments: uploadDocuments,
        editNameDocument: editNameDocument,
        deleteFileDocument: deleteFileDocument,
        openDetailControlBill: openDetailControlBill,
        clearData: clearData,
        onDeleteBill: onDeleteBill,
        rejectBill,
    }
}