import { runInAction } from "mobx";
import { observer } from "mobx-react";
import moment from "moment";
import { createContext, useContext, useEffect, useState } from "react";
import { WarehouseAPI } from "../../../based/servers";
import { CreateTransferModel, ITranderProduct, PackageModelExtend } from "../../../based/servers/params/transfer.param";
import { ResponseUseCase, TRANSFER_STATUS, TRANSFER_TYPE } from "../../../models";
import { useCoreStores } from "../../../stores";
import { useManagementTransferWarehouseWarehousesContext } from "./management-transfer-warehouse-context";

interface Iprop {
    children?: React.ReactNode;
}

export type CreateTransferContextType = {
    data: CreateTransferModel;
    clearData: () => void
    initData: () => void;
    onSaveData: (isDraft?: boolean) => Promise<ResponseUseCase<any>>;
    onReject: () => Promise<ResponseUseCase<any>>;
    uploadDocuments: () => Promise<ResponseUseCase<any>>;
    deleteFileDocument: () => Promise<ResponseUseCase<any>>;
    editNameDocument: () => Promise<ResponseUseCase<any>>;
}

export const CreateTransferContext = createContext<any>(
    {
        data: new CreateTransferModel(),
        clearData: () => { throw "" },
        initData: () => { throw "" },
        onSaveData: () => new Promise(() => { }),
        uploadDocuments: () => new Promise(() => { }),
        deleteFileDocument: () => new Promise(() => { }),
        editNameDocument: () => new Promise(() => { }),
        onReject: () => new Promise(() => { }),
    }

)

export function useCreateTrasferContext(): CreateTransferContextType {
    return useContext(CreateTransferContext)
}

export const CreateTransferContextProvider = observer(({ children }: Iprop) => {
    const zoomUsValue = useProviderCreateTransferContext()

    return <CreateTransferContext.Provider value={zoomUsValue}>{children}</CreateTransferContext.Provider>
})

export const useProviderCreateTransferContext = (): CreateTransferContextType => {
    const [data, setData] = useState<CreateTransferModel>(new CreateTransferModel())
    const { isCreateOrUpdate, itemUpdate, setItemUpdate } = useManagementTransferWarehouseWarehousesContext()
    const { sessionStore } = useCoreStores();

    const getDetailTransfer = async (id) => {
        let res = await WarehouseAPI.getTransferBillDetail(id);
        if (res.Status) {
            return res.Data.data;
        }
        return undefined;
    }

    const initData = async () => {
        let resDetail = await getDetailTransfer(data.id)
        if (resDetail) {
            data.id = resDetail.id
            data.code = resDetail.code
            data.status = resDetail.status;
            data.to_warehouse = resDetail.to_warehouse
            data.created_by = resDetail.created_by
            data.receive_by = resDetail.receive_by
            data.from_warehouse = resDetail.from_warehouse;
            data.storekeeper = resDetail.storekeeper;
            data.status_title = resDetail.status_title
            data.transfer_date = resDetail.transfer_date || moment().format("YYYY-MM-DD HH:mm:ss");
            data.created_at = resDetail.created_at;
            if (resDetail.reason_type)
                data.reason_type = resDetail.reason_type;
            else
                data.reason_type = TRANSFER_TYPE.PRODUCT;
            if (resDetail.reason_type === TRANSFER_TYPE.PRODUCT) {
                data.items = []
                if (resDetail.items.length > 0) {
                    resDetail?.items?.map(product => {
                        let newProduct = new ITranderProduct()
                        newProduct.idUpdate = product?.id
                        newProduct.name = product.name
                        newProduct.sku = product.sku
                        newProduct.barcode = product.barcode
                        newProduct.id = product.product_id
                        // newProduct.counting_unit_id = product.counting_unit?.id
                        // newProduct.counting_unit_name = product.counting_unit?.name
                        newProduct.counting_units = product.counting_units
                        newProduct.expected_qty = product.expected_qty
                        return data.items = [...data.items, newProduct];
                    })
                }
            }
            if (resDetail.reason_type === TRANSFER_TYPE.PACKAGE) {
                data.packages = []
                if (resDetail.items.length > 0) {
                    resDetail?.items?.map(item => {
                        let newProduct = new PackageModelExtend()
                        newProduct.idUpdate = item?.id;
                        newProduct.code = item.code;
                        newProduct.package_id = item.package_id;
                        newProduct.order_id = item.order_id;
                        newProduct.order_info = item.order_info
                        newProduct.package_info = item.package_info
                        return data.packages = [...data.packages, newProduct];
                    })
                }
            }
        }
    }

    useEffect(() => {
        if (isCreateOrUpdate) {
            if (itemUpdate) {
                data.id = itemUpdate!.id
                onUpdateBill();
            } else {
                onCreateTransferDraft()
            }
        } else {
            setItemUpdate(undefined);
        }
    }, [isCreateOrUpdate, itemUpdate])

    const onUpdateBill = () => {
        runInAction(() => {
            initData()
        })
    }

    const onCreateTransferDraft = async () => {
        let param = {
            status: TRANSFER_STATUS.STATUS_DRAFT,
            from_warehouse: {
                id: sessionStore.warehouse_working.id,
                name: sessionStore.warehouse_working.name
            }
        }
        let resApi = await WarehouseAPI.addTransferBillDraft(param);
        if (resApi.Status) {
            data!.id = resApi.Data.data.id;
            initData()
        }
    }

    const onSaveData = async (isDraft): Promise<ResponseUseCase<any>> => {
        let res: ResponseUseCase<any> = {
            status: false,
            data: undefined,
            message: "",
        }
        if (data!.id) {
            let param: any = {
                receive_by: {
                    id: data?.receive_by?.id,
                    fullname: data.receive_by?.fullname,
                },
                from_warehouse: {
                    id: data?.from_warehouse?.id,
                    name: data.from_warehouse?.name,
                },
                to_warehouse: {
                    id: data?.to_warehouse?.id,
                    name: data.to_warehouse?.name,
                },
                storekeeper: {
                    id: data?.storekeeper?.id,
                    fullname: data.storekeeper?.fullname,
                },
                transfer_date: moment(data.transfer_date).format('YYYY-MM-DD'),
                status: isDraft ? TRANSFER_STATUS.STATUS_DRAFT : TRANSFER_STATUS.STATUS_WAIT_ACCEPTANCE,
                items: [],
                reason_type: data.reason_type
            }
            if (data.reason_type === TRANSFER_TYPE.PACKAGE) {
                param.items = data!.packages.map((el, index) => {
                    return {
                        id: el.idUpdate,
                        package_id: el.package_id,
                        code: el.code,
                        order_id: el.order_id,
                        order_info: {
                            id: el.order_info?.id,
                            code: el.order_info?.code,
                            created_at: el.order_info?.created_at,
                        },
                        package_info: {
                            id: el.package_info?.id,
                            code: el.package_info?.code,
                            long: el.package_info?.long,
                            width: el.package_info?.width,
                            height: el.package_info?.height,
                            weight: el.package_info?.height,
                            products: el.package_info?.products
                        }
                    }
                })
            }
            if (data.reason_type === TRANSFER_TYPE.PRODUCT) {
                param.items = data!.items.map((el, index) => {
                    return {
                        id: el.idUpdate,
                        name: el.name,
                        sku: el.sku,
                        barcode: el.barcode,
                        product_id: el.id,
                        image_ids: el.image_ids,
                        // counting_unit_id: el.counting_unit_id,
                        // counting_unit_name: el.counting_unit_name,
                        counting_units: el.counting_units,
                        expected_qty: el.expected_qty,
                    }
                })
            }
            let resApi = await WarehouseAPI.updateTransferBill(data!.id, param);
            if (resApi.Status) {
                clearData();
                res.status = true;
            } else {
                res.message = resApi.Message;
            }
        }
        
        return res;
    }

    const clearData = () => {
        setData(new CreateTransferModel())
    }

    const onReject = async (): Promise<ResponseUseCase<any>> => {
        let res: ResponseUseCase<any> = {
            status: false,
            data: undefined,
            message: "",
        }
        let resApi = await WarehouseAPI.rejectTransferBill(data!.id, {});
        if (resApi.Status) {
            res.status = true;
            res.message = resApi.Message;
        } else {
            res.status = false;
            res.message = resApi.Message;
        }
        return res;
    }

    const uploadDocuments = async (): Promise<ResponseUseCase<any>> => {
        let res: ResponseUseCase<any> = {
            status: false,
            data: undefined,
            message: "",
        }

        if (data.id) {
            var formdata = new FormData();

            data.file_documents?.map(x => {
                let item = new File([x], x?.name!, {
                    type: x!.type,
                });
                formdata.append("files[]", item);
                formdata.append("type", "1");
            })

            let resApi = await WarehouseAPI.uploadDocumentsTransfer(data.id, formdata);
            if (resApi.Status) {
                let detail = await getDetailTransfer(data.id);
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
        if (data.id) {
            let resApi = await WarehouseAPI.updateNameDocumentsTransfer(data.id, data!.edit_document!.id, param);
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

        if (data.id) {
            let resApi = await WarehouseAPI.deleteFileDocumentsTransfer(data.id, param);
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
        initData: initData,
        onSaveData,
        onReject,
        clearData: clearData,
        deleteFileDocument,
        editNameDocument,
        uploadDocuments,
    }
}