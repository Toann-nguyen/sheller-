import { observer } from "mobx-react";
import moment from "moment";
import React, { useContext, useEffect, useState } from "react";
import { CURRENCY_MONEY } from "../../../based/assets";
import { generateContractNumber } from "../../../based/common";
import { BankAccountAPI, CompanyAPI, ContactAPI, ContractAPI, CreateContractsModel, IProduct, ProductInContractModel } from "../../../based/servers";
import { AddressModel, CONTRACT_EXPORT_INVOICE_TIMES, CONTRACT_EXPORT_VAT_INVOICE_OPTION, CONTRACT_OBJECT_TYPE, CONTRACT_PAYMENT_PERIOD_TYPE, CONTRACT_SUBJECT_TYPE, CONTRACTS_STATUS, ContractsModel, ResponseUseCase, TaxAddressModel } from "../../../models";
import { OBJECT_TYPE_BANK_ACCOUNT } from "../../../models/bank-account-model";
import { useCreateContractHook } from "../hooks";
import { useManagementContractsContext } from "./management-contracts-context";

export type CreateContractsContextType = {
    data: CreateContractsModel;
    tax_address: TaxAddressModel[],
    shipping_address: AddressModel[],
    addProductToContract: (items: IProduct[]) => void;
    changePriceDefault: (items: number) => void;
    setData: (value: CreateContractsModel) => void;
    onClear: () => void
    loading: boolean
    updateTaxAddress: (data: TaxAddressModel) => Promise<any>
    createTaxAddress: (data: TaxAddressModel) => Promise<any>
    createAddress: (data) => Promise<any>;
    updateAddress: (data) => Promise<any>;
    getDetailCompany: (id) => Promise<any>;
    getListBankAccount: (id, type: OBJECT_TYPE_BANK_ACCOUNT) => Promise<any>;
    uploadDocuments: () => Promise<ResponseUseCase<any>>;
    onCancelContract: () => Promise<ResponseUseCase<any>>;
    editNameDocument: () => Promise<ResponseUseCase<any>>;
    deleteFileDocument: () => Promise<ResponseUseCase<any>>;
    rejectContract: () => Promise<ResponseUseCase<any>>;
    updateContract: (type?: "draft" | undefined) => Promise<ResponseUseCase<any>>;

}
export const CreateContractssContext = React.createContext<CreateContractsContextType>({
    data: new CreateContractsModel(),
    changePriceDefault: (items: number) => { throw "" },
    setData: (value: CreateContractsModel) => { throw "" },
    addProductToContract: (items: IProduct[]) => { throw "" },
    onClear: () => { },
    tax_address: [],
    shipping_address: [],
    loading: false,
    createAddress: (data) => new Promise(() => { }),
    updateAddress: (data) => new Promise(() => { }),
    updateTaxAddress: (data) => new Promise(() => { }),
    createTaxAddress: (data) => new Promise(() => { }),
    getDetailCompany: (id) => new Promise(() => { }),
    getListBankAccount: (id, type: OBJECT_TYPE_BANK_ACCOUNT) => new Promise(() => { }),
    uploadDocuments: () => new Promise(() => { }),
    onCancelContract: () => new Promise(() => { }),
    editNameDocument: () => new Promise(() => { }),
    deleteFileDocument: () => new Promise(() => { }),
    rejectContract: () => new Promise(() => { }),
    updateContract: (type) => new Promise(() => { }),
});
export function useCreateContractssContext(): CreateContractsContextType {
    return useContext(CreateContractssContext)
}

interface IProps {
    children: React.ReactNode;
}

export const CreateContractsProvider = observer(({ children }: IProps) => {
    const zoomUsValue = useProviderCreateContractsContext()

    return <CreateContractssContext.Provider value={zoomUsValue}>{children}</CreateContractssContext.Provider>
})

const useProviderCreateContractsContext = (): CreateContractsContextType => {
    const { filter, itemUpdate, setItemUpdate, setCreateOrUpdate, isCreateOrUpdate } = useManagementContractsContext()
    const [data, setData] = useState<CreateContractsModel>(new CreateContractsModel())
    const [tax_address, setTaxAddress] = useState<TaxAddressModel[]>([]);
    const [shipping_address, setShippingAddress] = useState<AddressModel[]>([]);
    const [calling, setCalling] = useState(false)
    const { inintData, dataDetail, setDataDetail } = useCreateContractHook(data)

    const onClear = () => {
        setData(new CreateContractsModel())
        setItemUpdate(undefined)
        setCalling(false)
        setCreateOrUpdate(undefined)
    }
    useEffect(() => {
        getTaxAddress()
        getDataAddress()
    }, [data.contact?.id, data.customer?.id])


    const fechingDatinit = async (id) => {
        try {
            setCalling(true)
            await inintData(id)
            setCalling(false)
        } catch (error) {
            console.log(error)
        }
    }

    useEffect(() => {
        if (isCreateOrUpdate) {
            if (itemUpdate) {
                fechingDatinit(itemUpdate.id)
            }
            if (!itemUpdate) {
                createNewContractDraft()
            }
        }
    }, [isCreateOrUpdate, itemUpdate])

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

    const addProductToContract = (products: IProduct[]) => {
        products.forEach((pro) => {
            let newProduct = Object.assign(new ProductInContractModel(), pro)
            if (pro.counting_units) {
                newProduct.expected_quantity[0].quantity = 1;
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


    const createNewContractDraft = async () => {
        let params = {
            status: CONTRACTS_STATUS.TYPING,
            contract_number: generateContractNumber(),
            contract_value: 0,
            contract_type: data.type,
        }

        let resApi = await ContractAPI.createContractDraft(params)
        if (resApi.Status) {
            data.id = resApi.Data.data.id
            data.status = resApi.Data.data.status
            inintData(data.id)
        }
    }



    const rejectContract = async (): Promise<ResponseUseCase<any>> => {
        let res: ResponseUseCase<any> = {
            status: false,
            data: undefined,
            message: "",
        }
        let resApi = await ContractAPI.onCancelContract(data!.id,);
        if (resApi.Status) {
            res.status = true;
            res.message = resApi.Message
            return res;
        }
        res.message = resApi.Message;
        return res;
    }

    const updateContract = async (type) => {
        let res: ResponseUseCase<any> = {
            status: false,
            data: undefined,
            message: "",
        }

        let param: any = {
            "status": type == "draft" ? CONTRACTS_STATUS.TYPING : CONTRACTS_STATUS.NEW,
            'contract_number': data.contract_number,
            'contract_value': data.contract_value,
            'contract_customer_type': data.contract_subject_type,
            'contract_customer_id': undefined as any,
            "currency_code": CURRENCY_MONEY.VND,
            "signing_date": data.sign_date?.format('YYYY-MM-DD'),
            "start_date": data.effect_date_from?.format('YYYY-MM-DD'),
            "end_date": data.effect_date_to?.format('YYYY-MM-DD'),
            "contract_template_id": data.contract_template?.id,
            "contract_type": data.type,
            "payment_cycle_type": data.option_payment == CONTRACT_PAYMENT_PERIOD_TYPE.ONE ? "Một kỳ" : "Nhiều kỳ",
            "payment_method": data.payment_method,
            "contract_options": "",
            "description": "",
            "contract_content": data.type_content_contract,
            "sign_by_id": "",
            "sign_by_entity_type_id": "",
            "sign_by_name": "",
            "object_type": data.buyer_subject_type, // loại khách hàng: 1: cá nhân; 2 : công ty
            // mua cho cá nhân thì object_id chính là id của khách hàng

            "contract_customer_serialized_data": undefined as any,
            "invoice_vats": Boolean(data.is_export_vat_invoince) ? {
                "is_vat": data.is_export_vat_invoince,
                "output_type": data.vat_export_times_type,
                "single_out": data.vat_export_times_type == CONTRACT_EXPORT_INVOICE_TIMES.ONE ? data.once_period_export_date : undefined,
                "multiple_outs": data.vat_export_times_type == CONTRACT_EXPORT_INVOICE_TIMES.MULTIPLE ? {
                    "paymet_cycle_befor": data.vat_mutiple_export_options != CONTRACT_EXPORT_VAT_INVOICE_OPTION.AT_SPECIAL_DATE ? data.number_days_before_pay : undefined,
                    "at_specific_times": data.vat_mutiple_export_options == CONTRACT_EXPORT_VAT_INVOICE_OPTION.AT_SPECIAL_DATE ?
                        data.vat_export_times.map(el => {
                            return {
                                "date": el.date?.format('YYYY-MM-DD'),
                                "price": el.vat_total
                            }
                        })
                        : []
                } : null,
                "vat_address": data.export_vat_adress ? {
                    "tax_code": data.export_vat_adress?.tax_code,
                    "business_name": data.export_vat_adress?.business_name,
                    "phone_number": data.export_vat_adress?.phone_number,
                    "province": data.export_vat_adress?.province,
                    "province_gso_id": data.export_vat_adress?.province_gso_id,
                    "district": data.export_vat_adress?.district,
                    "district_gso_id": data.export_vat_adress?.district_gso_id,
                    "ward": data.export_vat_adress?.ward,
                    "ward_gso_id": data.export_vat_adress?.ward_gso_id,
                    "address": data.export_vat_adress?.address
                } : null
            } : {
                "is_vat": data.is_export_vat_invoince,
            },
            "payment_requests": {
                "is_payment": data.is_propose_payment,
                "paymet_cycle_befor": data.propose_payment_before,
                "payment_document_required": Boolean(data.is_propose_payment) ? data.required_document_set.map(el => el.document_name) : []
            },
            "shipping_vendors": Boolean(data.is_seller_transfer) ? {
                "ship_vendor_code": data.shipping_partner_code,
                "shipping_fee": data.shipping_fee,
                "ship_vendor_id": data.ship_vendor_id,
                "shipping_fee_pay_type": data.shipping_fee_pay_type,
                "shipping_fee_buyer_pay_type": data.shipping_fee_buyer_pay_type,
                "shipping_fee_for_buyer": data.shipping_fee_for_buyer,
                "shipping_fee_for_seller": data.shipping_fee_for_seller,
                "shipping_fee_in_separate_bill": data.shipping_fee_in_separate_bill,
                "shipping_address": data.shipping_address ? {
                    "ref_address_id": data.shipping_address?.id,
                    "id": data.shipping_address?.id,
                    "name": data.shipping_address?.name,
                    "phone_number": data.shipping_address?.phone_number,
                    "province": data.shipping_address?.province,
                    "province_gso_id": data.shipping_address?.province_gso_id,
                    "district": data.shipping_address?.district,
                    "district_gso_id": data.shipping_address?.district_gso_id,
                    "ward": data.shipping_address?.ward,
                    "ward_gso_id": data.shipping_address?.ward_gso_id,
                    "address": data.shipping_address?.address,
                    "type": data.shipping_address?.type
                } : undefined
            } : null,
            "products": data.product_list.map(el => {
                return {
                    "quality": undefined,
                    "note": undefined,
                    "product_id": el.id,
                    "name": el.name,
                    "sku": el.sku,
                    "barcode": el.barcode,
                    "image_ids": el.image_ids,
                    "counting_units": el.counting_units,
                    "customer_group_id": data.customer_group_id,
                    "price_settings": el.price_settings,
                    "expected_qty": el.expected_quantity.map(exp => {
                        return {
                            "qty": exp.quantity,
                            "counting_unit_id": exp.unit?.id,
                            "counting_unit_name": exp.unit?.name,
                            "price": exp.price,
                            "value_total": exp.totalAmount
                        }
                    }),
                    "taxes": el.taxes.map(tax => {
                        return {
                            "id": tax.id,
                            "name": tax.name,
                            "rate": tax.rate
                        }
                    })
                }
            }),
            "maintenances": {
                "is_warranty": data.is_guarantee,
                "is_policy_warranty": data.is_active_write_gaurantee ? 1 : 0,
                "policy_warranty": data.month_gaurantee,
                "policy_warranty_content": data.gaurantee_policy,
                "is_maintenance": data.is_maintainace,
                "is_policy_maintenance": data.is_active_write_maintain ? 1 : 0,
                "policy_maintenance": data.month_maintaince,
                "policy_maintenance_content": data.maintaince_policy
            }
        }
        if (data.contract_subject_type == CONTRACT_SUBJECT_TYPE.CONTACT) {
            if (data.buyer_subject_type == CONTRACT_OBJECT_TYPE.PERSONAL) {
                param.object_id = data.contact?.id
                param.contract_customer_serialized_data = {
                    "code": undefined,
                    "MST": undefined,
                    "email": data.contact?.email,
                    "address": data.contact?.default_address ? (data.contact?.default_address?.address + " " + data.contact?.default_address?.ward + " " + data.contact?.default_address?.district + " " + data.contact?.default_address?.province) : null,
                    "bank_branch": data.default_bankAccount?.bank_name,
                    "bank_account": data.default_bankAccount?.account_number,
                    "phone_number": data.contact?.phone_number,
                    "object_name": data.contact?.fullname,
                    "position": data.contact?.position,
                    "legal_representative": data.contact?.fullname,
                    "clue": {
                        id: data.contact?.id,
                        fullName: data.contact?.fullname,
                        position: data.contact?.position,
                        phone_number: data.contact?.phone_number,
                    }
                }
            }
            if (data.buyer_subject_type == CONTRACT_OBJECT_TYPE.COMPANY) {
                param.object_id = data.default_enterprise?.id
                param.contract_customer_serialized_data = {
                    "code": data.default_enterprise?.short_name,
                    "MST": data.default_enterprise?.tax_code,
                    "email": data.default_enterprise?.email,
                    "address": data.default_enterprise?.address ? (data.default_enterprise?.address + " " + data.default_enterprise?.ward + " " + data.default_enterprise?.district + " " + data.default_enterprise?.province) : null,
                    "bank_branch": data.enterPriseDefaultBankAccount?.bank_name,
                    "bank_account": data.enterPriseDefaultBankAccount?.account_number,
                    "phone_number": data.default_enterprise?.phone_number,
                    "object_name": data.default_enterprise?.name,
                    "position": data.default_enterprise?.position,
                    "legal_representative": data.default_enterprise?.representative,
                    "clue": {
                        id: data.contact?.id,
                        fullName: data.contact?.fullname,
                        position: data.contact?.position,
                        phone_number: data.contact?.phone_number,
                    }
                }
            }
            param.contract_customer_id = data.contact?.id
        }
        if (data.contract_subject_type == CONTRACT_SUBJECT_TYPE.CUSTOMER) {
            if (data.buyer_subject_type == CONTRACT_OBJECT_TYPE.PERSONAL) {
                param.object_id = data.customer?.id
                param.contract_customer_serialized_data = {
                    "code": undefined,
                    "MST": undefined,
                    "email": data.customer?.email,
                    "address": data.customer?.default_address ? (data.customer?.default_address?.address + " " + data.customer?.default_address?.ward + " " + data.customer?.default_address?.district + " " + data.customer?.default_address?.province) : null,
                    "bank_branch": data.default_bankAccount?.bank_name,
                    "bank_account": data.default_bankAccount?.account_number,
                    "phone_number": data.customer?.phone_number,
                    "object_name": data.customer?.fullname,
                    "position": data.customer?.position,
                    "legal_representative": data.customer?.fullname,
                    "clue": {
                        id: data.customer?.id,
                        fullName: data.customer?.fullname,
                        position: data.customer?.position,
                        phone_number: data.customer?.phone_number,
                    }
                }
            }
            if (data.buyer_subject_type == CONTRACT_OBJECT_TYPE.COMPANY) {
                param.object_id = data.default_enterprise?.id
                param.contract_customer_serialized_data = {
                    "code": data.default_enterprise?.short_name,
                    "MST": data.default_enterprise?.tax_code,
                    "email": data.default_enterprise?.email,
                    "address": data.default_enterprise?.address ? (data.default_enterprise?.address + " " + data.default_enterprise?.ward + " " + data.default_enterprise?.district + " " + data.default_enterprise?.province) : null,
                    "bank_branch": data.enterPriseDefaultBankAccount?.bank_name,
                    "bank_account": data.enterPriseDefaultBankAccount?.account_number,
                    "phone_number": data.default_enterprise?.phone_number,
                    "object_name": data.default_enterprise?.name,
                    "position": data.default_enterprise?.position,
                    "legal_representative": data.default_enterprise?.representative,
                    "clue": {
                        id: data.customer?.id,
                        fullName: data.customer?.fullname,
                        position: data.customer?.position,
                        phone_number: data.customer?.phone_number,
                    }
                }
            }
            param.contract_customer_id = data.contact?.id
        }
        if (data.option_payment == CONTRACT_PAYMENT_PERIOD_TYPE.ONE) {
            param.payment_serialized_data = {
                "payment_method": data.payment_method,
                "is_deposit": data.is_deposit,
                "deposits": {
                    "down_payment": data.option_deposit?.deposit_money,
                    "pay_deposit": {
                        "type": data?.option_deposit?.deposit_money_option.type, // 1: nộp cọc ngay, 2: nộp cọc cùng kỳ thanh toán đầu, 3: thời gian
                        "date": moment(data?.option_deposit?.deposit_money_option.day)?.format('YYYY-MM-DD')
                    },
                    "refund_deposit": {
                        "type": data?.option_deposit?.back_deposit.type, // 1: nộp cọc ngay, 2: nộp cọc cùng kỳ thanh toán đầu, 3: thời gian
                        "date": moment(data?.option_deposit?.back_deposit.day)?.format('YYYY-MM-DD')
                    }
                },
                "payment_cycle": {
                    "payment_cycle_type": data.option_payment,// 1: Thanh toán 1 kỳ, 2: Thanh toán nhiều kỳ
                    "payment_cycle_number": [{
                        "date": moment(data.option_deposit?.option_one_deposit.day)?.format('YYYY-MM-DD'),
                        "paymet": data.contract_value
                    }]
                }
            }
        }
        if (data.option_payment == CONTRACT_PAYMENT_PERIOD_TYPE.MULTIPLE) {
            param.payment_serialized_data = {
                "payment_method": data.payment_method,
                "is_deposit": data.is_deposit,
                "deposits": {
                    "down_payment": data.option_deposit?.deposit_money,
                    "pay_deposit": {
                        "type": data?.option_deposit?.deposit_money_option.type, // 1: nộp cọc ngay, 2: nộp cọc cùng kỳ thanh toán đầu, 3: thời gian
                        "date": moment(data?.option_deposit?.deposit_money_option.day)?.format('YYYY-MM-DD')
                    },
                    "refund_deposit": {
                        "type": data?.option_deposit?.back_deposit.type, // 1: nộp cọc ngay, 2: nộp cọc cùng kỳ thanh toán đầu, 3: thời gian
                        "date": moment(data?.option_deposit?.back_deposit.day)?.format('YYYY-MM-DD')
                    }
                },
                "payment_cycle": {
                    "payment_cycle_type": data.option_payment,// 1: Thanh toán 1 kỳ, 2: Thanh toán nhiều kỳ
                    "payment_cycle_number": data.option_deposit?.data_deposit?.map(el => {
                        return {
                            "date": moment(el.day).format('YYYY-MM-DD'),
                            "paymet": el.price
                        }
                    })
                }
            }
        }
        let resApi = await ContractAPI.updateContract(data.id, param);
        if (resApi.Status) {
            res.status = true;
            res.message = resApi.Message
            return res;
        }
        res.message = resApi.Message;
        return res;
    }

    const getDataAddress = () => {
        let filter: any = {}
        if (data.contract_subject_type == CONTRACT_SUBJECT_TYPE.CONTACT) {
            filter.lead_id = data.contact?.id
        }
        if (data.contract_subject_type == CONTRACT_SUBJECT_TYPE.CUSTOMER) {
            filter.customer_id = data.customer?.id
        }
        ContactAPI.listAddress(filter).then(resAddress => {
            if (resAddress.Status) {
                setShippingAddress(resAddress.Data.data)
            }
        })
    }

    const getContractDetail = async (id) => {
        let res: ResponseUseCase<any> = {
            status: false,
            data: ContractsModel,
            message: "",
        }

        let resApi = await ContractAPI.getContractDetail(id);
        if (resApi.Status) {
            res.status = true
            res.data = resApi.Data.data
        }
        return res.data
    }

    const getTaxAddress = () => {
        let filter: any = {}
        if (data.contract_subject_type == CONTRACT_SUBJECT_TYPE.CONTACT) {
            filter.lead_id = data.contact?.id
        }
        if (data.contract_subject_type == CONTRACT_SUBJECT_TYPE.CUSTOMER) {
            filter.customer_id = data.customer?.id
        }
        ContactAPI.listTaxAddress(filter).then(resAddress => {
            if (resAddress.Status) {
                setTaxAddress(resAddress.Data.data)
            }
        })
    }
    const updateTaxAddress = async (taxAdd: TaxAddressModel) => {
        if (data.contract_subject_type == CONTRACT_SUBJECT_TYPE.CONTACT) {
            taxAdd.lead_id = data.contact?.id
        }
        if (data.contract_subject_type == CONTRACT_SUBJECT_TYPE.CUSTOMER) {
            taxAdd.customer_id = data.customer?.id
        }
        let res = await ContactAPI.updateTaxAddress(taxAdd);
        if (res.Status) {
            getTaxAddress()
        }
        return res;
    }

    const createTaxAddress = async (taxAdd) => {
        if (data.contract_subject_type == CONTRACT_SUBJECT_TYPE.CONTACT) {
            taxAdd.lead_id = data.contact?.id
        }
        if (data.contract_subject_type == CONTRACT_SUBJECT_TYPE.CUSTOMER) {
            taxAdd.customer_id = data.customer?.id
        }
        let res = await ContactAPI.createTaxAddress(taxAdd);
        if (res.Status) {
            getTaxAddress()
        }
        return res;
    }

    const createAddress = async (address) => {
        if (data.contract_subject_type == CONTRACT_SUBJECT_TYPE.CONTACT) {
            address.lead_id = data.contact?.id
        }
        if (data.contract_subject_type == CONTRACT_SUBJECT_TYPE.CUSTOMER) {
            address.customer_id = data.customer?.id
        }
        let res = await ContactAPI.createAddress(address);
        if (res.Status) {
            getDataAddress()
        }
        return res;
    }

    const updateAddress = async (address) => {
        if (data.contract_subject_type == CONTRACT_SUBJECT_TYPE.CONTACT) {
            address.lead_id = data.contact?.id
        }
        if (data.contract_subject_type == CONTRACT_SUBJECT_TYPE.CUSTOMER) {
            address.customer_id = data.customer?.id
        }
        let res = await ContactAPI.updateAddress(address);
        if (res.Status) {
            getDataAddress()
        }
        return res;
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
            formdata.append("type", "1");
        })

        let resApi = await ContractAPI.uploadDocumentsContract(data.id, formdata);
        if (resApi.Status) {
            let detail = await getContractDetail(data.id);
            if (detail) {
                data.documents = detail.documents;
            }
            data.file_documents = [];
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
            filename: data!.edit_document?.filename,
            type: 1
        }
        let resApi = await ContractAPI.updateNameDocumentsContract(data.id, data!.edit_document!.id, param);
        if (resApi.Status) {
            let detail = await getContractDetail(data.id);
            if (detail) {
                data.documents = detail?.documents || [];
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
        let param = {
            ids: data.documents_selected?.map(el => el.id).join(","),
            type: 1
        }

        let resApi = await ContractAPI.deleteFileDocumentsContract(data.id, param);
        if (resApi.Status) {
            let detail = await getContractDetail(data.id);
            if (detail) {
                data.documents = detail?.documents || [];
            }
            res.status = true;
            res.message = resApi.Message
            return res;
        }
        res.message = resApi.Message;
        return res;
    }

    const onCancelContract = async (): Promise<ResponseUseCase<any>> => {
        let res: ResponseUseCase<any> = {
            status: false,
            data: undefined,
            message: "",
        }
        let resApi = await ContractAPI.onCancelContract(data!.id,);
        if (resApi.Status) {
            res.status = true;
            res.message = resApi.Message
        }
        res.message = resApi.Message
        return res;
    }

    return {
        addProductToContract: addProductToContract,
        changePriceDefault: changePriceDefault,
        onCancelContract,
        updateContract: updateContract,
        rejectContract: rejectContract,
        getDetailCompany: getDetailCompany,
        getListBankAccount,
        shipping_address: shipping_address,
        tax_address: tax_address,
        data: data,
        loading: calling,
        updateTaxAddress: updateTaxAddress,
        createTaxAddress: createTaxAddress,
        createAddress: createAddress,
        updateAddress: updateAddress,
        uploadDocuments: uploadDocuments,
        editNameDocument: editNameDocument,
        deleteFileDocument: deleteFileDocument,
        setData: setData,
        onClear: onClear
    }
}