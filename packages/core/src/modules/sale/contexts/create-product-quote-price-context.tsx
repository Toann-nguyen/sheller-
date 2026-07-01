import { observer } from "mobx-react";
import moment from "moment";
import React, { useContext, useEffect, useState } from "react";
import { convertObjectToFile, generateProductQuotetNumber, isLatinWithoutSpaces } from "../../../based/common";
import { AddvanceSettingAPI, BankAccountAPI, CompanyAPI, ContactAPI, CustomerAPI, DataProductPriecParamModel, IProduct, IQuantityCompound, ProductInQuotationSheet, ProductQuoteAPI } from "../../../based/servers";
import { APPROVE_PRODUCT_QUOTE_SHEET_TYPE, CompanyModel, CONTACT_JOB_TYPE, ContactModel, CustomerModel, PRODUCT_QUOTE_OBJECT_TYPE, PRODUCT_QUOTE_SHEET_TYPE, ProductPriceQuoteModel, ResponseUseCase, SEND_CUSTOMER_VIA } from "../../../models";
import { OBJECT_TYPE_BANK_ACCOUNT } from "../../../models/bank-account-model";
import { useManageProductQuoteBillTypesContext } from "./management-product-quote-bill-type-context";

export type CreateProductPriceQuoteContextType = {
    data: DataProductPriecParamModel;
    setData: (value: DataProductPriecParamModel) => void;
    addProductToQuote: (items: IProduct[]) => void;
    changePriceDefault: (items: number) => void;
    onClear: () => void
    inintData: (id) => void
    createProductQuote: (data?: any) => Promise<any>
    updateProductQuote: (data?: any) => Promise<any>
    updateProductQuoteStatus: (data?: any) => Promise<ResponseUseCase<any>>
    duplicateProductQuote: (data?: any) => Promise<any>
    deleteProductQuote: (data?: any) => Promise<any>
    onSaveData: (data?: any) => Promise<any>
    onNextStep: (data?: any) => Promise<any>
    getDetailCompany: (id) => Promise<any>;
    getListBankAccount: (id, type: OBJECT_TYPE_BANK_ACCOUNT) => Promise<any>;
    uploadDocuments: () => Promise<ResponseUseCase<any>>;
    uploadDocumentsV2: () => Promise<ResponseUseCase<any>>;
    editNameDocument: () => Promise<ResponseUseCase<any>>;
    onSendEmailContact: () => Promise<any>;
    validateFuntion: () => Promise<ResponseUseCase<any>>;
    loading: boolean;
    approveProductQuote: () => Promise<ResponseUseCase<any>>;
    deleteFileDocument: () => Promise<ResponseUseCase<any>>;
}
export const CreateProductPriceQuotesContext = React.createContext<CreateProductPriceQuoteContextType>({
    data: new DataProductPriecParamModel(),
    addProductToQuote: (items: IProduct[]) => { throw "" },
    changePriceDefault: (items: number) => { throw "" },
    setData: (value: DataProductPriecParamModel) => { throw "" },
    onClear: () => { },
    inintData: (id) => { },
    createProductQuote: (data) => new Promise(() => { }),
    updateProductQuote: (data) => new Promise(() => { }),
    updateProductQuoteStatus: (data) => new Promise(() => { }),
    duplicateProductQuote: (data) => new Promise(() => { }),
    deleteProductQuote: (data) => new Promise(() => { }),
    uploadDocuments: () => new Promise(() => { }),
    uploadDocumentsV2: () => new Promise(() => { }),
    onSendEmailContact: () => new Promise(() => { }),
    editNameDocument: () => new Promise(() => { }),
    deleteFileDocument: () => new Promise(() => { }),
    getDetailCompany: (id) => new Promise(() => { }),
    getListBankAccount: (id, type: OBJECT_TYPE_BANK_ACCOUNT) => new Promise(() => { }),
    onSaveData: (data) => new Promise(() => { }),
    onNextStep: (data) => new Promise(() => { }),
    loading: false,
    approveProductQuote: () => new Promise(() => { }),
    validateFuntion: () => new Promise(() => { })
});
export function useCreateProductPriceQuotesContext(): CreateProductPriceQuoteContextType {
    return useContext(CreateProductPriceQuotesContext)
}

interface IProps {
    children: React.ReactNode;
}

export const CreateProductPriceQuoteProvider = observer(({ children }: IProps) => {
    const zoomUsValue = useProviderCreateProductPriceQuoteContext()
    return <CreateProductPriceQuotesContext.Provider value={zoomUsValue}>{children}</CreateProductPriceQuotesContext.Provider>
})

const useProviderCreateProductPriceQuoteContext = (): CreateProductPriceQuoteContextType => {
    const { filter, itemUpdate, setItemUpdate, setCreateOrUpdate, isCreateOrUpdate } = useManageProductQuoteBillTypesContext()
    const [data, setData] = useState<DataProductPriecParamModel>(new DataProductPriecParamModel())
    const [loading, setLoading] = useState<boolean>(false)

    const addProductToQuote = (products: IProduct[]) => {
        products.forEach((pro) => {
            let newProduct = Object.assign(new ProductInQuotationSheet(), pro)
            if (pro.counting_units) {
                newProduct.expected_quantity[0].unit = pro.counting_units[0]
                newProduct.expected_quantity[0].price = pro.price_settings?.find(el => el.customer_group_id == data?.customer_group_id)?.price
            }
            let itemExits = data?.product_list?.find(it => it.id == newProduct.id)
            if (!itemExits) {
                data!.product_list = [...data.product_list || [], newProduct]
            }
        })
    }

    const changePriceDefault = (customer_group_id) => {
        if (data.product_list.length > 0) {
            data.customer_group_id = customer_group_id
            setProductPriceByCustomerGroup()
        }
    }

    const setProductPriceByCustomerGroup = () => {
        data.product_list = data.product_list.map((item) => {
            item.expected_quantity = item.expected_quantity.map((qty) => {
                item.price_settings?.forEach(price => {
                    if (qty.unit?.id == price.counting_unit_id && price.customer_group_id == data.customer_group_id) {
                        qty.price = price.price
                    }
                })
                return qty
            })
            return item
        })
    }

    const convertArrayToFiles = async (fileObjects) => {
        const filePromises = fileObjects.map(fileObject => convertObjectToFile(fileObject));
        const files = await Promise.all(filePromises);
        return files;
    };

    const inintData = async (id) => {
        let resDetail = await detailProductQuote(id);

        if (resDetail.status) {
            data.step = resDetail.data?.status!
            data.approval_status = resDetail.data?.approval_status!
            data.name = resDetail.data?.name ? resDetail.data?.name : ""
            data.id = resDetail.data?.id!
            data.documents = resDetail.data?.documents
            convertArrayToFiles(data.attachments).then(files => {
                data.file_documents = files
                // You can now use the array of file objects as needed
            });
            data.attachments = resDetail.data?.attachments ? resDetail.data?.attachments : []
            data.is_transport = resDetail.data?.transport?.is_transport
            data.shipping_fee = resDetail.data?.transport?.price
            data.start_date = moment(resDetail.data?.start_date)
            data.end_date = moment(resDetail.data?.end_date)
            data.created_at = resDetail.data?.created_at ? moment(resDetail.data?.created_at).format("DD/MM/YYYY") : moment().format("DD/MM/YYYY")
            data.pdf_id = resDetail.data?.pdf_id
            data.quote_recipent!.isSendAuto = false
            data.quote_recipent!.isSendManual = true
            // data.object_id = resDetail.data?.object_id
            // data.object_type = resDetail.data?.object_type
            data.subject_type = resDetail.data?.subject_type!
            data.customer_type = resDetail.data?.customer_type!

            if (data.subject_type == CONTACT_JOB_TYPE.PERSONAL) {
                data.quote_recipent!.id = resDetail.data?.customer_id
                data.quote_recipent!.name = resDetail.data?.object_name
                data.quote_recipent!.phoneNumber = resDetail.data?.object_phone
                data.quote_recipent!.address = resDetail.data?.object_address
                if (data.customer_type == PRODUCT_QUOTE_OBJECT_TYPE.CUSTOMER) {
                    getCustomerDetail(resDetail.data?.customer_id).then(res => {
                        if (res.status) {
                            data.quote_recipent!.emails = res.data?.email_list ? res.data?.email_list : []
                            data.quote_recipent!.emmailSelected = data.quote_recipent!.emails[0]
                        }
                    })
                    let resApi = await CustomerAPI.listJob(resDetail.data?.customer_id)
                    if (resApi.Status) {
                        data.quote_recipent!.jobs = resApi.Data.data
                        let defaultJob = data.quote_recipent?.getTheDefaultJobs
                        if (defaultJob) {
                            getListBankAccount(defaultJob.company_id, OBJECT_TYPE_BANK_ACCOUNT.COMPANY).then(res => {
                                if (res.status) {
                                    data.enterpriseBankAccount = res.data.find((item) => item.is_default == 1)
                                }
                            })
                            getDetailCompany(defaultJob.company_id).then(res => {
                                if (res.status) {
                                    data.default_enterprise = Object.assign(new CompanyModel(), res.data)
                                }
                            })
                        }
                    }
                }
                if (data.customer_type == PRODUCT_QUOTE_OBJECT_TYPE.LEAD) {
                    getDetailContact(resDetail.data?.customer_id).then(res => {
                        if (res.status) {
                            data.quote_recipent!.emails = res.data?.email_list ? res.data?.email_list : []
                            data.quote_recipent!.emmailSelected = data.quote_recipent!.emails[0]
                        }
                    })
                    let resApi = await ContactAPI.listJob(resDetail.data?.customer_id)
                    if (resApi.Status) {
                        data.quote_recipent!.jobs = resApi.Data.data
                        let defaultJob = data.quote_recipent?.getTheDefaultJobs
                        if (defaultJob) {
                            getListBankAccount(defaultJob.company_id, OBJECT_TYPE_BANK_ACCOUNT.COMPANY).then(res => {
                                if (res.status) {
                                    data.enterpriseBankAccount = res.data.find((item) => item.is_default == 1)
                                }
                            })
                            getDetailCompany(defaultJob.company_id).then(res => {
                                if (res.status) {
                                    data.default_enterprise = Object.assign(new CompanyModel(), res.data)
                                }
                            })
                        }
                    }
                }
            }
            if (data.subject_type == CONTACT_JOB_TYPE.COMPANY) {
                if (data.customer_type == PRODUCT_QUOTE_OBJECT_TYPE.CUSTOMER) {
                    getCustomerDetail(resDetail.data?.customer_id).then(res => {
                        if (res.status) {
                            data.quote_recipent!.emails = res.data?.email_list ? res.data?.email_list : []
                            data.quote_recipent!.emmailSelected = data.quote_recipent!.emails[0]
                            data.quote_recipent!.id = res.data?.id
                            data.quote_recipent!.name = res.data?.fullname
                            data.quote_recipent!.phoneNumber = res.data?.phone_default || res.data?.phone_number || ""
                            data.quote_recipent!.address = (res.data?.default_address?.address + " " || "") + " " + (res.data?.default_address?.ward || "") + " " + (res.data?.default_address?.district || "") + " " + (res.data?.default_address?.province || "")
                        }
                    })
                    let resApi = await CustomerAPI.listJob(resDetail.data?.customer_id)
                    if (resApi.Status) {
                        data.quote_recipent!.jobs = resApi.Data.data
                        if (data.quote_recipent?.jobs && data.quote_recipent?.jobs.length > 0) {
                            data.quote_recipent!.jobs.map(el => {
                                if (el.company_id == resDetail.data?.object_company_id) {
                                    el.is_default = 1
                                } else {
                                    el.is_default = 0
                                }
                            })
                        }
                    }
                }
                if (data.customer_type == PRODUCT_QUOTE_OBJECT_TYPE.LEAD) {
                    getDetailContact(resDetail.data?.customer_id).then(res => {
                        if (res.status) {
                            data.quote_recipent!.emails = res.data?.email_list ? res.data?.email_list : []
                            data.quote_recipent!.emmailSelected = data.quote_recipent!.emails[0]
                            data.quote_recipent!.id = res.data?.id
                            data.quote_recipent!.name = res.data?.fullname
                            data.quote_recipent!.phoneNumber = res.data?.phone_default || res.data?.phone_number || ""
                            data.quote_recipent!.address = (res.data?.default_address?.address + " " || "") + " " + (res.data?.default_address?.ward || "") + " " + (res.data?.default_address?.district || "") + " " + (res.data?.default_address?.province || "")
                        }
                    })
                    let resApi = await ContactAPI.listJob(resDetail.data?.customer_id)
                    if (resApi.Status) {
                        data.quote_recipent!.jobs = resApi.Data.data
                        if (data.quote_recipent?.jobs && data.quote_recipent?.jobs.length > 0) {
                            data.quote_recipent!.jobs.map(el => {
                                if (el.company_id == resDetail.data?.object_company_id) {
                                    el.is_default = 1
                                } else {
                                    el.is_default = 0
                                }
                            })
                        }
                    }
                }
                getListBankAccount(resDetail.data?.object_company_id, OBJECT_TYPE_BANK_ACCOUNT.COMPANY).then(res => {
                    if (res.status) {
                        data.enterpriseBankAccount = res.data.find((item) => item.is_default == 1)
                    }
                })
                getDetailCompany(resDetail.data?.object_company_id).then(res => {
                    if (res.status) {
                        data.default_enterprise = Object.assign(new CompanyModel(), res.data)
                        // data.quote_recipent!.emails = res.data.email ? [res.data.email] : []
                        // data.quote_recipent!.emmailSelected = res.data.email
                    }
                })
            }

            data.quote_recipent!.message = resDetail.data?.send_message ? resDetail.data?.send_message : ""
            data.quote_recipent!.sendVia = resDetail.data?.send_type ? resDetail.data?.send_type : SEND_CUSTOMER_VIA.EMAIL

            if (resDetail.data?.send_type && resDetail.data?.send_type == SEND_CUSTOMER_VIA.MANUAL) {
                data.quote_recipent!.isSendManual = true
            }
            if (resDetail.data?.products && resDetail.data?.products.length > 0) {
                data.customer_group_id = resDetail.data?.products[0].customer_group_id
                data.product_list = resDetail.data?.products?.map(el => {
                    let newProduct = new ProductInQuotationSheet()
                    newProduct.id = el.product_id
                    newProduct.name = el.name
                    newProduct.sku = el.sku
                    newProduct.barcode = el.barcode
                    newProduct.image_ids = el.image_ids
                    newProduct.counting_units = el.counting_units
                    newProduct.price_settings = el.price_settings
                    newProduct.customer_group_id = el.customer_group_id
                    newProduct.expected_quantity = el.expected_qty!.map(qty => {
                        let newQty = new IQuantityCompound()
                        newQty.quantity = qty.qty
                        newQty.unit = { id: qty.counting_unit_id, name: qty.counting_unit_name }
                        newQty.price = qty.price
                        newQty.value_total = qty.value_total
                        return newQty
                    })
                    newProduct.taxes = el.taxes!
                    return newProduct
                })
            }
        }
    }

    const createDraftQuote = async () => {
        let res: ResponseUseCase<any> = {
            status: false,
            data: ProductPriceQuoteModel,
            message: "",
        }
        let parrams = {
            status: PRODUCT_QUOTE_SHEET_TYPE.DRAFT,
        }
        let resApi = await ProductQuoteAPI.createProductQuote(parrams)
        if (resApi.Status) {
            res.status = true;
            res.message = resApi.Message
            data.id = resApi.Data.data.id
            data.status = resApi.Data.data.status
            data.name = generateProductQuotetNumber()
        }
        res.message = resApi.Message
        return res;
    }

    const approveProductQuote = async () => {
        let res: ResponseUseCase<any> = {
            status: false,
            data: ProductPriceQuoteModel,
            message: "",
        }
        let parrams = {
            ids: [data.id],
            approval_status: APPROVE_PRODUCT_QUOTE_SHEET_TYPE.WAIT_APPROVE
        }
        let resApi = await ProductQuoteAPI.approveProductQuote(parrams)
        if (resApi.Status) {
            inintData(data.id)
            res.status = true;
            res.message = resApi.Message
            data.id = resApi.Data.data.id
        }
        res.message = resApi.Message
        return res;
    }

    const onClear = () => {
        setData(new DataProductPriecParamModel())
        setItemUpdate(undefined)
        setCreateOrUpdate(undefined)
    }

    const fetchingPrimaryData = async (id) => {
        setLoading(true)
        try {
            await inintData(id)
        } catch (error) {
            console.error(error)
            setLoading(false)
        }

        setLoading(false)
    }

    useEffect(() => {
        if (isCreateOrUpdate) {
            if (itemUpdate) {
                fetchingPrimaryData(itemUpdate.id)
            }
            if (!itemUpdate) {
                createDraftQuote()
            }
        }
    }, [isCreateOrUpdate, itemUpdate])

    const validateFuntion = async () => {
        let res: ResponseUseCase<any> = {
            status: true,
            data: null,
            message: "",
        }
        data.error_customer = undefined;
        data.error_name = undefined;
        data.error_product = undefined;
        if (data.product_list.length == 0) {
            data.error_product = "error_product"
            res.status = false;
        }
        if (data.name == "" && isLatinWithoutSpaces(data.name)) {
            data.error_name = "error_name"
            res.status = false;
        }
        if (data.customer_type == undefined) {
            data.error_customer = "error_customer"
            res.status = false;
        }
        return res;
    }


    const createProductQuote = async (action: "save" | "next") => {
        let res: ResponseUseCase<any> = {
            status: false,
            data: ProductPriceQuoteModel,
            message: "",
        }

        let params: any = {
            "name": data.name,
            "status": action == "save" ? Number(data.step) : Number(data.step) + 1,

            "customer_id": data.quote_recipent?.id,
            "customer_type": data.customer_type, // 1: lead, 2: contact
            "subject_type": data.subject_type, // 1:cá nhân, 2: công ty

            "products": data.product_list.map((item) => {
                return {
                    // "price": "10000",
                    "name": item.name,
                    "product_id": item.id,
                    "sku": item.sku,
                    "image_ids": item.image_ids,
                    "counting_units": item.counting_units,
                    "price_settings": item.price_settings,
                    "expected_qty": item.expected_quantity.map(exp => {
                        return (
                            {
                                "qty": exp.quantity,
                                "counting_unit_id": exp.unit?.id,
                                "counting_unit_name": exp.unit?.name,
                                "customer": exp.unit?.name,
                                "price": exp.price,
                                "value_total": exp.totalAmount
                            }
                        )
                    }),
                    "taxes": item.taxes.map(tax => {
                        return (
                            {
                                "id": tax.id,
                                "name": tax.name,
                                "rate": tax.rate
                            }
                        )
                    })
                }
            }),
            "transport": {
                "is_transport": data.is_transport,      // 0: không cần vận chuyển, 1: có vận chuyển
                "price": Boolean(data.is_transport) ? data.shipping_fee : null
            },
            "total_amount_taxes": data.totalProductTax,      //  tổng tiền thuế
            "total_amount_money": data.totalProductAmount,     //  tổng tiền sản phầm
            "total_amount": data.totalProductPaymentWithShipping,           //  tổng tiền sau tính thuế + vận chuyển
            "start_date": moment(data.start_date).format('YYYY-MM-DD'),
            "end_date": moment(data.end_date).format('YYYY-MM-DD'),
            "pdf_id": data.pdf_id,
        }

        if (data.subject_type == CONTACT_JOB_TYPE.PERSONAL) {
            params.object_company_id = undefined
            params.object_company = undefined
            params.object_id = data.quote_recipent?.id
            params.object_type = data.subject_type
            params.object_name = data.quote_recipent?.name
            params.object_phone = data.quote_recipent?.phoneNumber
            params.object_address = data.quote_recipent?.address
        }
        if (data.subject_type == CONTACT_JOB_TYPE.COMPANY) {
            params.object_type = data.subject_type
            params.object_id = data.default_enterprise?.id
            params.object_name = data.default_enterprise?.name
            params.object_company_id = data.default_enterprise?.id
            params.object_company = data.default_enterprise?.name
            params.object_phone = data.default_enterprise?.phone_number
            params.object_address = data.default_enterprise ? data.default_enterprise?.address + " " + data.default_enterprise?.ward + " " + data.default_enterprise?.district + " " + data.default_enterprise?.province : undefined
        }

        let resApi = await ProductQuoteAPI.createProductQuote(params)
        if (resApi.Status) {
            res.status = true;
            res.message = resApi.Message
            if (action == "next") {
                inintData(resApi.Data.data.id)
            }
        }
        res.message = resApi.Message
        return res;
    }

    const onSaveData = async () => {
        if (data.id) {
            let resApi = await updateProductQuote("save");
            return resApi
        } else {
            let resApi = await createProductQuote("save");
            return resApi
        }
    }

    const onNextStep = async (): Promise<ResponseUseCase<any>> => {
        if (data.id) {
            let resApi = await updateProductQuote("next");
            return resApi
        } else {
            let resApi = await updateProductQuote("next");
            return resApi
        }
    }

    const updateProductQuote = async (action: "save" | "next") => {
        let res: ResponseUseCase<any> = {
            status: false,
            data: ProductPriceQuoteModel,
            message: "",
        }

        let params: any = {
            "name": data.name,
            "status": action == "save" ? Number(data.step) : Number(data.step) + 1,

            "customer_id": data.quote_recipent?.id,
            "customer_type": data.customer_type, // 1: lead, 2: contact
            "subject_type": data.subject_type, // 1:cá nhân, 2: công ty

            "products": data.product_list.map((item) => {
                return {
                    // "price": "10000",
                    "name": item.name,
                    "product_id": item.id,
                    "sku": item.sku,
                    "image_ids": item.image_ids,
                    "counting_units": item.counting_units,
                    "price_settings": item.price_settings,
                    "expected_qty": item.expected_quantity.map(exp => {
                        return (
                            {
                                "qty": exp.quantity,
                                "counting_unit_id": exp.unit?.id,
                                "counting_unit_name": exp.unit?.name,
                                "customer": exp.unit?.name,
                                "price": exp.price,
                                "value_total": exp.totalAmount
                            }
                        )
                    }),
                    "taxes": item.taxes.map(tax => {
                        return (
                            {
                                "id": tax.id,
                                "name": tax.name,
                                "rate": tax.rate
                            }
                        )
                    })
                }
            }),
            "transport": {
                "is_transport": data.is_transport,      // 0: không cần vận chuyển, 1: có vận chuyển
                "price": Boolean(data.is_transport) ? data.shipping_fee : null
            },
            "total_amount_taxes": data.totalProductTax,      //  tổng tiền thuế
            "total_amount_money": data.totalProductAmount,     //  tổng tiền sản phầm
            "total_amount": data.totalProductPaymentWithShipping,           //  tổng tiền sau tính thuế + vận chuyển
            "start_date": moment(data.start_date).format('YYYY-MM-DD'),
            "end_date": moment(data.end_date).format('YYYY-MM-DD'),
            "pdf_id": data.pdf_id,
        }

        if (data.subject_type == CONTACT_JOB_TYPE.PERSONAL) {
            params.object_company_id = null
            params.object_company = null
            params.object_id = data.quote_recipent?.id
            params.object_type = data.subject_type
            params.object_name = data.quote_recipent?.name
            params.object_phone = data.quote_recipent?.phoneNumber
            params.object_address = data.quote_recipent?.address
        }
        if (data.subject_type == CONTACT_JOB_TYPE.COMPANY) {
            params.object_id = data.default_enterprise?.id
            params.object_type = data.subject_type
            params.object_name = data.default_enterprise?.name
            params.object_company_id = data.default_enterprise?.id
            params.object_company = data.default_enterprise?.name
            params.object_phone = data.default_enterprise?.phone_number
            params.object_address = data.default_enterprise ? data.default_enterprise?.address + " " + data.default_enterprise?.ward + " " + data.default_enterprise?.district + " " + data.default_enterprise?.province : undefined
        }

        let resApi = await ProductQuoteAPI.updateProductQuote(data.id, params)
        if (resApi.Status) {
            res.status = true;
            res.message = resApi.Message
            if (action == "next") {
                inintData(resApi.Data.data.id)
            }
        }
        res.message = resApi.Message
        return res;
    }

    const onSendEmailContact = async () => {
        let res: ResponseUseCase<any> = {
            status: false,
            data: undefined,
            message: "",
        }

        let param = {
            receivers: [data.quote_recipent?.emmailSelected],
            email_content: data.quote_recipent?.message + " " + data.documents?.url,
            subject: "Báo giá sản phẩm",
            receiver_type: data.customer_type == PRODUCT_QUOTE_OBJECT_TYPE.CUSTOMER ? "customer" : "lead"
        }

        let resApi = await AddvanceSettingAPI.sendEmailContact(param);
        if (resApi.Status) {
            res.status = true;
            res.message = resApi.Data.message
            return res;
        }
        res.message = resApi.Data.message
        return res
    }


    const uploadDocuments = async (): Promise<ResponseUseCase<any>> => {
        let res: ResponseUseCase<any> = {
            status: false,
            data: undefined,
            message: "",
        }

        var formdata = new FormData();

        data.file_documents?.map(x => {
            let item = new File([x], x?.name!, {
                type: x!.type,
            });
            formdata.append("files[]", item);
        })

        let resApi = await ProductQuoteAPI.uploadAtachmentQuote(data.id, formdata);
        if (resApi.Status) {
            let detail = await detailProductQuote(data.id);
            if (detail) {
                data.attachments = detail?.data?.attachments || [];
            }
            data.file_documents = []
            res.status = true;
            res.message = resApi.Message
            return res;
        }
        res.message = resApi.Message
        return res;
    }
    const uploadDocumentsV2 = async (): Promise<ResponseUseCase<any>> => {
        let res: ResponseUseCase<any> = {
            status: false,
            data: undefined,
            message: "",
        }

        var formdata = new FormData();

        if (!data.file_send_auto) {
            res.message = "Vui lòng chọn file để upload"
            return res;
        }
        let item = new File([data.file_send_auto], data.file_send_auto?.name!, {
            type: data.file_send_auto!.type,
        });
        formdata.append("file", item);

        let resApi = await ProductQuoteAPI.uploadDocumentsQuote(data.id, formdata);
        if (resApi.Status) {
            data.file_send_auto = undefined;
            res.status = true;
            res.message = resApi.Message
            return res;
        }
        res.message = resApi.Message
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
        let resApi = await ProductQuoteAPI.updateNameDocumentsQuote(data.id, data!.edit_document!.id, param);
        if (resApi.Status) {
            let detail = await detailProductQuote(data.id);
            if (detail) {
                data.attachments = detail?.data?.attachments || [];
            }
            res.status = true;
            res.message = resApi.Message
            return res;
        }
        res.message = resApi.Message;
        return res;
    }

    const deleteFileDocument = async (): Promise<ResponseUseCase<any>> => {
        let res: ResponseUseCase<any> = {
            status: false,
            data: undefined,
            message: "",
        }
        let docId;
        data?.documents_selected?.map(x => {
            return docId = x.id;
        })

        let resApi = await ProductQuoteAPI.deleteAtachmentQuote(data.id, docId);
        if (resApi.Status) {
            let detail = await detailProductQuote(data.id);
            if (detail) {
                data.attachments = detail?.data?.attachments || [];
            }
            res.status = true;
            res.message = resApi.Message
            return res;
        }
        res.message = resApi.Message;
        return res;
    }

    const detailProductQuote = async (id) => {
        let res: ResponseUseCase<ProductPriceQuoteModel> = {
            status: false,
            data: new ProductPriceQuoteModel(),
            message: "",
        }

        let resApi = await ProductQuoteAPI.detailProductQuote(id);
        if (resApi.Status) {
            res.status = true;
            res.data = resApi.Data.data
            res.message = resApi.Message
        }
        res.message = resApi.Message
        return res;
    }

    const deleteProductQuote = async (): Promise<ResponseUseCase<any>> => {
        let res: ResponseUseCase<any> = {
            status: false,
            data: undefined,
            message: "",
        }
        let resApi = await ProductQuoteAPI.deleteProductQuote(data!.id,);
        if (resApi.Status) {
            res.status = true;
            res.message = resApi.Message
        }
        res.message = resApi.Message
        return res;
    }

    const duplicateProductQuote = async (): Promise<ResponseUseCase<any>> => {
        let res: ResponseUseCase<any> = {
            status: false,
            data: undefined,
            message: "",
        }
        let resApi = await ProductQuoteAPI.duplicateProductQuote(data!.id);
        if (resApi.Status) {
            res.status = true;
            res.message = resApi.Message
        }
        res.message = resApi.Message
        return res;
    }

    const getDetailContact = async (id) => {
        let res: ResponseUseCase<ContactModel> = {
            status: false,
            data: new ContactModel(),
            message: "",
        }

        let resApi = await ContactAPI.detailContact(id);
        if (resApi.Status) {
            res.status = true
            res.data = resApi.Data.data
        }
        return res
    }

    const getCustomerDetail = async (id) => {
        let res: ResponseUseCase<CustomerModel> = {
            status: false,
            data: new CustomerModel(),
            message: "",
        }

        let resApi = await CustomerAPI.detailCustomer(id);
        if (resApi.Status) {
            res.status = true
            res.data = resApi.Data.data
        }
        return res
    }

    const getDetailCompany = async (id) => {
        let res: ResponseUseCase<any> = {
            status: false,
            data: undefined,
            message: "",
        }

        let resApi = await CompanyAPI.detailCompany(id);
        if (resApi.Status) {
            res.status = true
            res.data = resApi.Data.data
        }
        return res
    }

    const getListBankAccount = async (id, type) => {
        let res: ResponseUseCase<any> = {
            status: false,
            data: undefined,
            message: "",
        }

        let param = {
            "object_id": id,
            "object_type": type
        }

        let resApi = await BankAccountAPI.listBankAccount(param);
        if (resApi.Status) {
            res.status = true
            res.data = resApi.Data.data
        }
        return res
    }


    const updateProductQuoteStatus = async (paramData): Promise<ResponseUseCase<any>> => {
        let res: ResponseUseCase<any> = {
            status: false,
            data: undefined,
            message: "",
        }
        let params = {
            ...paramData
        }

        let resApi = await ProductQuoteAPI.updateProductQuoteStatus(data!.id, params);
        if (resApi.Status) {
            inintData(data.id)
            res.status = true;
            res.message = resApi.Message
        }
        res.message = resApi.Message
        return res;
    }

    return {
        inintData,
        loading: loading,
        onSendEmailContact,
        changePriceDefault,
        validateFuntion,
        uploadDocuments,
        uploadDocumentsV2,
        editNameDocument,
        deleteFileDocument,
        getDetailCompany,
        getListBankAccount,
        onSaveData,
        onNextStep,
        duplicateProductQuote,
        updateProductQuoteStatus,
        createProductQuote,
        updateProductQuote,
        deleteProductQuote,
        onClear: onClear,
        approveProductQuote,
        data: data,
        addProductToQuote,
        setData: setData,
    }
}