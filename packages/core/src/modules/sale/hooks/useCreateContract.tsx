import moment from "moment";
import { useState } from "react";
import { convertObjectToFile } from "../../../based/common";
import { BankAccountAPI, CompanyAPI, ContactAPI, ContractAPI, ContractDocumentSetRequiredModel, CreateContractsModel, CustomerAPI, IQuantityCompound, ProductInContractModel, TYPE_CONTENT_CONTRACT, VATExportTimesDetail } from "../../../based/servers";
import { CONTRACTS_TYPE, CONTRACT_DEPOSIT_REFUND_TYPE, CONTRACT_DEPOSIT_TYPE, CONTRACT_EXPORT_INVOICE_TIMES, CONTRACT_EXPORT_VAT_INVOICE_OPTION, CONTRACT_OBJECT_TYPE, CONTRACT_PAYMENT_METHOD, CONTRACT_PAYMENT_PERIOD_TYPE, CONTRACT_SUBJECT_TYPE, CompanyModel, ContactModel, ContractsModel, CustomerModel, IS_EXPORT_VAT_INVOICE, IS_GAURENTEE, IS_MAINTAINCE, IS_PROPOSE_PAYMENT, IS_SELLER_TRANSFER, ResponseUseCase } from "../../../models";
import { OBJECT_TYPE_BANK_ACCOUNT } from "../../../models/bank-account-model";

export const useCreateContractHook = (data: CreateContractsModel) => {
    const [dataDetail, setDataDetail] = useState<CreateContractsModel>()

    const convertArrayToFiles = async (fileObjects) => {
        const filePromises = fileObjects.map(fileObject => convertObjectToFile(fileObject));
        const files = await Promise.all(filePromises);
        return files;
    };

    const inintData = async (id) => {
        let res: ResponseUseCase<any> = {
            status: false,
            data: undefined,
            message: "",
        }
        try {
            let dataContracDetail: ContractsModel = await getContractDetail(id);
            if (dataContracDetail) {
                data.status = dataContracDetail.status
                data.id = dataContracDetail.id
                data.buyer_subject_type = dataContracDetail.object_type
                // convertArrayToFiles(dataContracDetail.documents).then(files => {
                //     data.file_documents = files
                //     // You can now use the array of file objects as needed
                // });
                data.contract_subject_type = Boolean(dataContracDetail.contract_customer_type) ? dataContracDetail.contract_customer_type : undefined
                if (dataContracDetail.contract_customer_type == CONTRACT_SUBJECT_TYPE.CONTACT) {
                    await getContactDetail(dataContracDetail.contract_customer_id).then(res => {
                        data.contact = res ? res : new ContactModel()
                    })
                }
                if (dataContracDetail.contract_customer_type == CONTRACT_SUBJECT_TYPE.CUSTOMER) {
                    await getCustomerDetail(dataContracDetail.contract_customer_id).then(res => {
                        data.customer = res ? res : new CustomerModel()
                    })
                }

                if (data.contract_subject_type == CONTRACT_SUBJECT_TYPE.CONTACT) {
                    let resApi = await ContactAPI.listJob(dataContracDetail.contract_customer_id)
                    if (resApi.Status) {
                        data.contact!.jobs = resApi.Data.data
                        let defaultJob = data.contact?.jobs?.find((item) => item.is_default == 1)
                        if (dataContracDetail.object_type == CONTRACT_OBJECT_TYPE.COMPANY) {
                            data.contact!.jobs = data.contact?.jobs?.map((el) => {
                                if (el.company_id == dataContracDetail.object_id) {
                                    el.is_default = 1
                                    defaultJob = el
                                } else {
                                    el.is_default = 0
                                }
                                return el
                            })
                        }
                        if (defaultJob) {
                            const [bankAccountRes, companyDetailRes] = await Promise.all([
                                getListBankAccount(defaultJob?.company_id, OBJECT_TYPE_BANK_ACCOUNT.COMPANY),
                                getDetailCompany(defaultJob?.company_id)
                            ]);

                            if (bankAccountRes.status) {
                                data.enterPriseDefaultBankAccount = bankAccountRes.data.find((item) => item.is_default == 1);
                            }

                            if (companyDetailRes.status) {
                                data.default_enterprise = Object.assign(new CompanyModel(), companyDetailRes.data);
                            }
                        }
                    }
                    getListBankAccount(data.contact?.id, OBJECT_TYPE_BANK_ACCOUNT.LEAD).then(res => {
                        if (res.status) {
                            data.default_bankAccount = res.data.find((item) => item.is_default == 1)
                        }
                    })
                }
                if (data.contract_subject_type == CONTRACT_SUBJECT_TYPE.CUSTOMER) {
                    let resApi = await CustomerAPI.listJob(dataContracDetail.contract_customer_id)
                    if (resApi.Status) {
                        data.customer!.jobs = resApi.Data.data
                        let defaultJob = data.customer?.jobs?.find((item) => item.is_default == 1)
                        if (dataContracDetail.object_type == CONTRACT_OBJECT_TYPE.COMPANY) {
                            data.customer!.jobs = data.customer?.jobs?.map((el) => {
                                if (el.company_id == dataContracDetail.object_id) {
                                    el.is_default = 1
                                    defaultJob = el
                                } else {
                                    el.is_default = 0
                                }
                                return el
                            })
                        }
                        if (defaultJob) {
                            const [bankAccountRes, companyDetailRes] = await Promise.all([
                                getListBankAccount(defaultJob?.company_id, OBJECT_TYPE_BANK_ACCOUNT.COMPANY),
                                getDetailCompany(defaultJob?.company_id)
                            ]);

                            if (bankAccountRes.status) {
                                data.enterPriseDefaultBankAccount = bankAccountRes.data.find((item) => item.is_default == 1);
                            }

                            if (companyDetailRes.status) {
                                data.default_enterprise = Object.assign(new CompanyModel(), companyDetailRes.data);
                            }
                        }
                    }
                    getListBankAccount(data.customer?.id, OBJECT_TYPE_BANK_ACCOUNT.CUSTOMER).then(res => {
                        if (res.status) {
                            data.default_bankAccount = res.data.find((item) => item.is_default == 1)
                        }
                    })
                }


                data.type = dataContracDetail.contract_type ? Number(dataContracDetail.contract_type) : CONTRACTS_TYPE.BUY
                data.contract_value = dataContracDetail.contract_value ? dataContracDetail.contract_value : 0
                data.contract_number = dataContracDetail.contract_number
                data.sign_date = dataContracDetail.signing_date ? moment(dataContracDetail.signing_date) : moment();
                data.effect_date_from = dataContracDetail.start_date ? moment(dataContracDetail.start_date) : moment()
                data.effect_date_to = dataContracDetail.end_date ? moment(dataContracDetail.end_date) : moment().add('day', 2);
                data.contract_template = dataContracDetail.contract_template
                // data.isCheckValidate = 1

                // data.radio_category = 1
                // data.radio_unit = 1
                // data.radio_price = 1
                // data.radio_total = 1
                // data.check_hidden_unit = 1
                // data.check_hidden_price = 1
                // data.check_hidden_total = 1

                //contracts content
                data.type_content_contract = dataContracDetail.contract_content ? Number(dataContracDetail.contract_content) : TYPE_CONTENT_CONTRACT.PRODUCT_NEED_BUY
                if (dataContracDetail.products && dataContracDetail.products.length > 0) {
                    data.type_content_contract = TYPE_CONTENT_CONTRACT.PRODUCT_NEED_BUY
                    data.customer_group_id = dataContracDetail.products[0].customer_group_id
                    data.product_list = dataContracDetail.products?.map(el => {
                        let newProduct = new ProductInContractModel()
                        newProduct.id = el.product_id
                        newProduct.name = el.name
                        newProduct.sku = el.sku
                        newProduct.barcode = el.barcode
                        newProduct.image_ids = el.image_ids
                        newProduct.customer_group_id = el.customer_group_id
                        newProduct.counting_units = el.counting_units
                        newProduct.expected_quantity = el.expected_qty?.map(qty => {
                            let newQty = new IQuantityCompound()
                            newQty.quantity = qty.qty
                            newQty.unit = { id: qty.counting_unit_id, name: qty.counting_unit_name }
                            newQty.price = qty.price
                            newQty.value_total = qty.value_total
                            return newQty
                        }) || []
                        newProduct.taxes = el.taxes || []
                        return newProduct
                    })
                }

                //payment method
                data.refund_deposit_options = {
                    type: dataContracDetail.payment_serialized_data?.deposits?.refund_deposit?.type || CONTRACT_DEPOSIT_REFUND_TYPE.DEPOSIT_REFUND_AT_LAST_PERIOD,
                    date: moment(dataContracDetail.payment_serialized_data?.deposits?.refund_deposit?.date)
                }
                data.deposit_options = {
                    type: dataContracDetail.payment_serialized_data?.deposits?.pay_deposit?.type || CONTRACT_DEPOSIT_TYPE.PAY_DEPOSIT_NOW,
                    date: moment(dataContracDetail.payment_serialized_data?.deposits?.pay_deposit?.date)
                }
                data.deposit = dataContracDetail.payment_serialized_data?.deposits?.down_payment
                data.payment_method = dataContracDetail.payment_serialized_data?.payment_method ? dataContracDetail.payment_serialized_data?.payment_method : CONTRACT_PAYMENT_METHOD.CASH
                data.is_deposit = dataContracDetail.payment_serialized_data?.is_deposit
                data.option_payment = dataContracDetail.payment_serialized_data?.payment_cycle?.payment_cycle_type || CONTRACT_PAYMENT_PERIOD_TYPE.ONE

                if (data.option_payment == CONTRACT_PAYMENT_PERIOD_TYPE.ONE) {
                    data.option_deposit = {
                        total_pay: 1,
                        is_deposit: !!dataContracDetail?.payment_serialized_data?.is_deposit,
                        deposit_money: Number(dataContracDetail?.payment_serialized_data?.deposits?.down_payment),
                        back_deposit: {
                            type: dataContracDetail?.payment_serialized_data?.deposits?.refund_deposit?.type,
                            day: moment(dataContracDetail?.payment_serialized_data?.deposits?.refund_deposit?.date).valueOf()
                        },
                        deposit_money_option: {
                            type: dataContracDetail?.payment_serialized_data?.deposits?.pay_deposit?.type,
                            day: moment(dataContracDetail?.payment_serialized_data?.deposits?.pay_deposit?.date).valueOf()
                        },
                        data_deposit: [{
                            day: moment().valueOf(),
                            price: 0,
                        }],
                        option_one_deposit: {
                            type: CONTRACT_DEPOSIT_TYPE.PAY_AT_FURUE_DATE,
                            day: moment(dataContracDetail?.payment_serialized_data?.payment_cycle?.payment_cycle_number[0]?.date).valueOf()
                            // type: OPTION_PAYMENT_ONE_DEPOSIT_TYPE.NOW
                        }
                    }
                }
                if (data.option_payment == CONTRACT_PAYMENT_PERIOD_TYPE.MULTIPLE) {
                    data.option_deposit = {
                        total_pay: dataContracDetail?.payment_serialized_data?.payment_cycle?.payment_cycle_number ? dataContracDetail?.payment_serialized_data?.payment_cycle?.payment_cycle_number.length : 2,
                        is_deposit: !!dataContracDetail?.payment_serialized_data?.is_deposit,
                        deposit_money: Number(dataContracDetail?.payment_serialized_data?.deposits?.down_payment),
                        back_deposit: {
                            type: dataContracDetail?.payment_serialized_data?.deposits?.refund_deposit?.type,
                            day: moment(dataContracDetail?.payment_serialized_data?.deposits?.refund_deposit?.date).valueOf()
                        },
                        deposit_money_option: {
                            type: dataContracDetail?.payment_serialized_data?.deposits?.pay_deposit?.type,
                            day: moment(dataContracDetail?.payment_serialized_data?.deposits?.pay_deposit?.date).valueOf()
                        },
                        data_deposit: dataContracDetail?.payment_serialized_data?.payment_cycle?.payment_cycle_number?.map(el => {
                            return {
                                day: moment(el.date).valueOf(),
                                price: el.paymet
                            }
                        }) || [],
                        option_one_deposit: {
                            type: undefined,
                            day: moment().valueOf()
                            // type: OPTION_PAYMENT_ONE_DEPOSIT_TYPE.NOW
                        }
                    }
                }

                // vat
                data.is_export_vat_invoince = dataContracDetail.invoice_vats?.is_vat ? dataContracDetail.invoice_vats?.is_vat : IS_EXPORT_VAT_INVOICE.NO
                data.export_vat_adress = dataContracDetail.invoice_vats?.vat_address ? dataContracDetail.invoice_vats?.vat_address : undefined
                data.vat_export_times_type = dataContracDetail.invoice_vats?.output_type ? dataContracDetail.invoice_vats?.output_type : CONTRACT_EXPORT_INVOICE_TIMES.ONE
                data.once_period_export_date = dataContracDetail.invoice_vats?.single_out ? moment(dataContracDetail.invoice_vats?.single_out) : moment()


                data.vat_mutiple_export_options = dataContracDetail?.invoice_vats?.multiple_outs?.paymet_cycle_befor ? CONTRACT_EXPORT_VAT_INVOICE_OPTION.BEFORE_PERIOD_CIRCLE : CONTRACT_EXPORT_VAT_INVOICE_OPTION.AT_SPECIAL_DATE
                if (dataContracDetail.invoice_vats?.multiple_outs?.at_specific_times && dataContracDetail.invoice_vats?.multiple_outs?.at_specific_times.length > 0) {
                    data.vat_export_times = dataContracDetail.invoice_vats?.multiple_outs?.at_specific_times.map(el => {
                        let newVat = new VATExportTimesDetail()
                        newVat.date = moment(el.date)
                        newVat.vat_total = String(el.price)
                        return newVat
                    })
                }
                data.number_days_before_pay = dataContracDetail?.invoice_vats?.multiple_outs?.paymet_cycle_befor

                // propose payment
                data.is_propose_payment = dataContracDetail?.payment_requests?.is_payment ? dataContracDetail?.payment_requests?.is_payment : IS_PROPOSE_PAYMENT.NO
                data.propose_payment_before = dataContracDetail?.payment_requests?.paymet_cycle_befor
                if (dataContracDetail?.payment_requests?.payment_document_required && dataContracDetail?.payment_requests?.payment_document_required.length > 0) {
                    data.required_document_set = dataContracDetail?.payment_requests?.payment_document_required.map(el => {
                        let newSet = new ContractDocumentSetRequiredModel()
                        newSet.document_name = el
                        return newSet
                    })
                }

                // shipping infor
                data.is_seller_transfer = dataContracDetail.shipping_vendors ? IS_SELLER_TRANSFER.YES : IS_SELLER_TRANSFER.NO

                data.ship_vendor_id = dataContracDetail.shipping_vendors?.ship_vendor_id
                data.shipping_partner_code = dataContracDetail.shipping_vendors?.ship_vendor_code
                data.shipping_address = dataContracDetail.shipping_vendors?.shipping_address
                data.shipping_fee = dataContracDetail.shipping_vendors?.shipping_fee ? dataContracDetail.shipping_vendors?.shipping_fee : 0
                data.shipping_fee_pay_type = dataContracDetail.shipping_vendors?.shipping_fee_pay_type
                data.shipping_fee_buyer_pay_type = dataContracDetail.shipping_vendors?.shipping_fee_buyer_pay_type
                data.shipping_fee_for_buyer = dataContracDetail.shipping_vendors?.shipping_fee_for_buyer ? dataContracDetail.shipping_vendors?.shipping_fee_for_buyer : 0
                data.shipping_fee_for_seller = dataContracDetail.shipping_vendors?.shipping_fee_for_seller ? dataContracDetail.shipping_vendors?.shipping_fee_for_seller : 0
                data.shipping_fee_in_separate_bill = dataContracDetail.shipping_vendors?.shipping_fee_in_separate_bill

                // gaurentee
                data.is_guarantee = dataContracDetail.maintenances?.is_warranty ? dataContracDetail.maintenances?.is_warranty : IS_GAURENTEE.NO
                data.is_maintainace = dataContracDetail.maintenances?.is_maintenance ? dataContracDetail.maintenances?.is_maintenance : IS_MAINTAINCE.NO
                data.is_active_write_gaurantee = Boolean(dataContracDetail.maintenances?.is_policy_warranty)
                data.is_active_write_maintain = Boolean(dataContracDetail.maintenances?.is_warranty)
                data.month_maintaince = dataContracDetail.maintenances?.policy_maintenance
                data.month_gaurantee = dataContracDetail.maintenances?.policy_warranty
                data.gaurantee_policy = dataContracDetail.maintenances?.policy_warranty_content
                data.maintaince_policy = dataContracDetail.maintenances?.policy_maintenance_content

                //upload file
                data.documents = dataContracDetail.documents
                res.status = true
                res.data = data
            }
        } catch (error) {
            console.error(error)
        }

        return res
    }

    const getCustomerDetail = async (id) => {
        let res: ResponseUseCase<any> = {
            status: false,
            data: CustomerModel,
            message: "",
        }

        let resApi = await CustomerAPI.detailCustomer(id);
        if (resApi.Status) {
            res.status = true
            res.data = resApi.Data.data
        }
        return res.data
    }

    const getContactDetail = async (id) => {
        let res: ResponseUseCase<any> = {
            status: false,
            data: ContactModel,
            message: "",
        }

        let resApi = await ContactAPI.detailContact(id);
        if (resApi.Status) {
            res.status = true
            res.data = resApi.Data.data
        }
        return res.data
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
    return {
        inintData,
        dataDetail,
        setDataDetail
    }
}