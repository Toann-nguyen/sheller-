import moment from "moment";
import { useState } from "react";
import { CompanyAPI, DataProductPriecParamModel, IQuantityCompound, ProductInQuotationSheet, ProductQuoteAPI } from "../../../based/servers";
import { ProductPriceQuoteModel, ResponseUseCase } from "../../../models";

export const useCreateProductQuote = (data: DataProductPriecParamModel, itemMapping?: ProductPriceQuoteModel) => {
    const [dataDetail, setDataDetail] = useState<DataProductPriecParamModel>()

    const inintData = async (id) => {
        let res: ResponseUseCase<any> = {
            status: false,
            data: undefined,
            message: "",
        }

        let resDetail: ResponseUseCase<any> = {
            status: false,
            data: undefined,
            message: "",
        }
        if (itemMapping) {
            resDetail.status = true
            resDetail.data = itemMapping
        } else {
            let reApi = await detailProductQuote(id);
            resDetail.status = reApi.status
            resDetail.data = reApi.data
        }
        if (resDetail.status) {
            data.step = resDetail.data?.status
            data.name = resDetail.data?.name
            data.id = resDetail.data?.id
            data.is_transport = resDetail.data?.transport?.is_transport
            data.shipping_fee = resDetail.data?.transport?.price
            data.start_date = moment(resDetail.data?.start_date)
            data.end_date = moment(resDetail.data?.end_date)
            data.pdf_id = resDetail.data?.pdf_id
            data.customer_type = resDetail.data?.customer_type
            data.quote_recipent!.name = resDetail.data?.object_name
            data.quote_recipent!.id = resDetail.data?.object_id
            data.quote_recipent!.phoneNumber = resDetail.data?.object_phone
            data.quote_recipent!.companyName = resDetail.data?.object_company
            data.quote_recipent!.address = resDetail.data?.object_address
            data.subject_type = resDetail.data?.subject_type
            data.created_at = resDetail.data?.start_date ? moment(resDetail.data?.start_date).format("DD/MM/YYYY") : moment().format("DD/MM/YYYY")
            if (resDetail.data.object_company_id) {
                const resDetailCompany = await getDetailCompany(resDetail.data.object_company_id);
                if (resDetailCompany.status) {
                    data.default_enterprise = resDetailCompany.data
                }
            }

            if (resDetail.data?.products && resDetail.data?.products.length > 0) {
                data.product_list = resDetail.data?.products?.map(el => {
                    let newProduct = new ProductInQuotationSheet()
                    newProduct.id = el.product_id
                    newProduct.name = el.name
                    newProduct.sku = el.sku
                    newProduct.barcode = el.barcode
                    newProduct.image_ids = el.image_ids
                    newProduct.counting_units = el.counting_units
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
            res.status = true
            res.data = data
        }
        return res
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

    return {
        inintData,
        dataDetail,
        setDataDetail
    }
}