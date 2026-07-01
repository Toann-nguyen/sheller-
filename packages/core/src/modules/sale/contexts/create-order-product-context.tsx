import { observer } from "mobx-react";
import moment from "moment";
import React, { useContext, useEffect, useState } from "react";
import { AccountingAPI, ContactAPI, IOrderCreateV3, ISaleOrderItem, IShippingOrder, OPTION_BACKDEPOSIT, OPTION_PAYMENT_ONE_DEPOSIT_TYPE, OPTION_TIME_PAYMENT_DEPOSIT, ORDER_PAY_TYPE, ORDER_SHIPPING_TYPE, OrderAPI, SHIPPING_FEE_PAY_TYPE, SHIPPING_TYPE, ShippingAPI, WarehouseAPI } from "../../../based/servers";
import { AddressModel, BillType, BUYER_FOR, CreateOrderProductData, IWarehouseAddress, ORDER_TYPE, ProductOrderModel, ResponseUseCase, SetupShippingFeeModal, SHIPPING_TO_TYPE, TaxAddressModel } from "../../../models";
import { useCoreStores } from "../../../stores";
import { useContactDetailContext } from "./ContactDetailProvider";
import { useManagerStateOrderContext } from "./manager-state-order-context";


export type CreateOrderProductContextType = {
    products: ProductOrderModel[];
    setProductsOrder: (value: ProductOrderModel[]) => void;
    step: 'order' | "shipping" | "create_order" | "payment",
    nextStep: (value?: 'order' | "shipping" | "create_order" | "payment") => ResponseUseCase<any>;
    data?: CreateOrderProductData;
    caculatorDiscount: () => void;
    shipping_address?: AddressModel[];
    warehouseAddress?: IWarehouseAddress[];
    tax_address?: TaxAddressModel[];
    shipping_policies: SetupShippingFeeModal[]
    onConfirmOrder: () => Promise<ResponseUseCase<any>>;
    paynow: () => Promise<ResponseUseCase<any>>;
    prevStep: () => void;
    onClear: () => void;
    createAddress: (data) => Promise<any>;
    createTaxAddress: (data) => Promise<any>;
    updateAddress: (data) => Promise<any>;
    updateTaxAddress: (data) => Promise<any>;
}

export const CreateOrderProductContext = React.createContext<CreateOrderProductContextType>({
    products: [],
    setProductsOrder: (value) => { },
    step: "order",
    data: new CreateOrderProductData(),
    caculatorDiscount: () => { },
    nextStep: (value) => new ResponseUseCase(),
    shipping_address: [],
    tax_address: [],
    shipping_policies: [],
    onConfirmOrder: () => new Promise(() => { }),
    paynow: () => new Promise(() => { }),
    prevStep: () => { },
    onClear: () => { },
    createAddress: (data) => new Promise(() => { }),
    updateAddress: (data) => new Promise(() => { }),
    createTaxAddress: (data) => new Promise(() => { }),
    updateTaxAddress: (data) => new Promise(() => { }),
});

export function useCretateOrderProductContext(): CreateOrderProductContextType {
    return useContext(CreateOrderProductContext)
}

interface IProps {
    children: React.ReactNode;
    type: ORDER_TYPE;
}
export const CreateOrderProductContextProvider = observer(({ children, type }: IProps) => {
    const value = useProviderContext(type)
    return <CreateOrderProductContext.Provider value={value}>{children}</CreateOrderProductContext.Provider>
})

function useProviderContext(type): CreateOrderProductContextType {
    const { cacheStore, sessionStore } = useCoreStores();
    const { detail, type: typeObject } = useContactDetailContext();
    const [stateAction, setStateAction] = useState<CreateOrderProductData>(new CreateOrderProductData())
    const [shipping_address, setAddress] = useState<AddressModel[]>([]);
    const [tax_address, setTaxAddress] = useState<TaxAddressModel[]>([]);
    const [warehouseAddress, setWarehouseAddress] = useState<IWarehouseAddress[]>([]);
    const [shipping_policies, setShippingPolicies] = useState<SetupShippingFeeModal[]>([]);
    const { setProductItems, removeItemInCart, productOrders, setType } = useManagerStateOrderContext();

    useEffect(() => {
        if (detail) {
            getDataAddress();
            getDataTaxAddress();
            getWarehouseAddress()
            getShippingPolicy()
        }
    }, [detail?.id])

    const initPrimariesData = () => {
        getDataAddress();
        getDataTaxAddress();
        getWarehouseAddress()
        getShippingPolicy()
    }

    const onClear = () => {
        setStateAction(new CreateOrderProductData());
        initPrimariesData()
    }

    const createAddress = async (data) => {
        data.lead_id = detail?.id;
        let res = await ContactAPI.createAddress(data);
        if (res.Status) {
            getDataAddress()
        }
        return res;
    }

    const updateAddress = async (data) => {
        let res = await ContactAPI.updateAddress(data);
        if (res.Status) {
            getDataAddress()
        }
        return res;
    }

    const updateTaxAddress = async (data) => {
        let res = await ContactAPI.updateTaxAddress(data);
        if (res.Status) {
            getDataTaxAddress()
        }
        return res;
    }

    const createTaxAddress = async (data) => {
        data.lead_id = detail?.id;
        let res = await ContactAPI.createTaxAddress(data);
        if (res.Status) {
            getDataTaxAddress()
        }
        return res;
    }

    const getDataAddress = () => {
        ContactAPI.listAddress({ lead_id: detail?.id }).then(resAddress => {
            if (resAddress.Status) {
                setAddress(resAddress.Data.data)
                if (!stateAction.address_shipping)
                    stateAction.address_shipping = resAddress.Data.data.find(x => x.is_default === 1)
            }
        })
    }

    const getDataTaxAddress = () => {
        ContactAPI.listTaxAddress({ lead_id: detail?.id }).then(resAddress => {
            if (resAddress.Status) {
                setTaxAddress(resAddress.Data.data)
                if (!stateAction.tax_address)
                    stateAction.tax_address = resAddress.Data.data.find(x => x.is_default === 1)
            }
        })
    }
    const getWarehouseAddress = () => {
        WarehouseAPI.getWarehouses({
            page: 1, page_size: 100,
            is_not_pos: 1

        }).then(resAddress => {
            if (resAddress.Status) {
                setWarehouseAddress(resAddress.Data.data)
            }
        })
    }

    const getShippingPolicy = async () => {
        let resApi = await ShippingAPI.listShippingFee({ page: 1, page_size: 100 })
        if (resApi.Status) {
            setShippingPolicies(resApi.Data.data)
        }
    }

    const setProductsOrder = (products: ProductOrderModel[]) => {
        stateAction.products = products;
    }

    const caculatorDiscount = () => {
        if (stateAction.total_discount > Number(stateAction.total_amount))
            stateAction.discount = 0;
    }

    const prevStep = () => {
        let next_step = stateAction.step;
        if (stateAction.step === "shipping") {
            next_step = "order";
        }
        if (stateAction.step === "create_order") {
            next_step = "shipping";
        }
        stateAction.step = next_step;
    }

    const nextStep = (value?: 'order' | "shipping" | "create_order" | "payment"): ResponseUseCase<any> => {
        let next_step = stateAction.step;
        if (stateAction.step === "order") {
            if (!stateAction.seller_location) {
                stateAction.seller_location = sessionStore.warehouse_working
            }
            if (!stateAction.address_shipping) {
                stateAction.address_shipping = detail?.default_address
            }
            next_step = "shipping";
        }
        if (stateAction.step === "shipping") {
            next_step = "create_order";
        }
        if (stateAction.step === "create_order") {
            next_step = "payment";
        }
        if (value === "order" || stateAction.step === "order") {
            let resValidate = validateStep1();
            if (!resValidate.status) {
                return resValidate;
            }
        }

        if (value === "shipping" || stateAction.step === "shipping") {
            let resValidate = validateStep2();
            if (!resValidate.status) {
                return resValidate;
            }
        }
        stateAction.step = value || next_step;
        let uc: ResponseUseCase<any> = {
            status: true,
            message: "",
            data: null,
        }
        return uc;
    }

    const onConfirmOrder = async (): Promise<ResponseUseCase<any>> => {
        let ucValid = validateStep3();
        if (!ucValid.status) return ucValid;
        let res = await createOrder()
        return res;
    }

    const isValidateStep4 = (): ResponseUseCase<any> => {
        let uc: ResponseUseCase<any> = {
            status: false,
            message: "",
            data: null,
        }
        if (!stateAction.payment_method_id) {
            uc.message = "error_select_payment_option"
            return uc;
        }

        if (!stateAction.inComePlanes?.some(el => el.isSelect == true)) {
            uc.message = "error_select_income_plan"
            return uc;
        }

        let result = cacheStore.listPaymentMethods.find(x => x.id === stateAction.payment_method_id)
        if (result && result.money_accounts && result.money_accounts.length > 0 && !stateAction.money_account_id) {
            uc.message = "select_bank_account"
            return uc;
        }
        if (!stateAction.payment_method_id) {
            uc.message = "error_select_payment_option"
            return uc;
        }
        uc.status = true;
        return uc;
    }

    const paynow = async (): Promise<ResponseUseCase<any>> => {
        let ucValid = isValidateStep4();
        if (!ucValid.status) return ucValid;

        let uc: ResponseUseCase<any> = {
            status: false,
            message: "",
            data: null,
        }

        let billToday = stateAction.inComePlanes?.filter(el => el.isSelect == true)
        if (billToday && billToday.length > 0) {
            let promises = billToday?.map(async (bill) => {
                let param = {
                    "order_id": bill?.order_id ? bill?.order_id : null,
                    "contract_id": bill?.contract_id ? bill?.contract_id : null,
                    "payment_method_id": stateAction.payment_method_id,
                    "money_account_id": stateAction.money_account_id,
                    "sales_receipt_at": moment().format("YYYY-MM-DD"),
                    "sales_receipt": bill.amount,
                    "json_detail": [
                        {
                            "order_id": bill?.order_id ? bill?.order_id : null,
                            "contract_id": null
                        }
                    ],
                    "payer_information": {
                        "collecter_id": sessionStore.profile?.id,
                        "collecter_name": sessionStore.profile?.fullname
                    },
                    "reason": bill.descriptions,
                    "status": BillType.RECONCILIATION,
                    "income_type": bill?.income_type,
                    "payer_name": bill.payer_name,
                    "payer_address": stateAction.address_shipping?.address ? stateAction.address_shipping?.address : undefined,
                    "province": stateAction.address_shipping?.province ? stateAction.address_shipping?.province : undefined,
                    "province_gso_id": stateAction.address_shipping?.province_gso_id ? stateAction.address_shipping?.province_gso_id : undefined,
                    "district": stateAction.address_shipping?.district ? stateAction.address_shipping?.district : undefined,
                    "district_gso_id": stateAction.address_shipping?.district_gso_id ? stateAction.address_shipping?.district_gso_id : undefined,
                    "ward": stateAction.address_shipping?.ward ? stateAction.address_shipping?.ward : undefined,
                    "ward_gso_id": stateAction.address_shipping?.ward_gso_id ? stateAction.address_shipping?.ward_gso_id : undefined,
                    "allocation": null as any
                }
                return await AccountingAPI.updateIncomePlan(bill.id, param);
            });

            let results = await Promise.all(promises);
            if (results.some(el => el.Status)) {
                uc.status = true;
                uc.message = results.find(el => el.Status == true)?.Message
                return uc;
            } else {
                return uc;
            }
        }
        return uc
    }

    const createOrder = async (paynow: boolean = false) => {
        let uc: ResponseUseCase<any> = {
            status: false,
            message: "",
            data: null,
        }
        try {
            let params: IOrderCreateV3 = new IOrderCreateV3();
            //thông tin sản phẩm trong order
            stateAction?.products.forEach(element => {
                let product = element.product
                let item = new ISaleOrderItem();
                item.characteristics = element.product?.characteristics
                item.counting_units = element.product?.counting_units;
                item.image_ids = element.product?.image_ids;
                item.product_id = product?.id;
                item.name = product?.name;
                item.sku = product?.sku;
                item.barcode = product?.barcode;
                if (product?.children && product.children.length > 0) {
                    let resultProduct = product.children.find(x => x.id === element.config?.child_id);
                    item.product_id = resultProduct?.id;
                    item.name = resultProduct?.name;
                    item.parent_id = product?.id;
                    item.sku = resultProduct?.sku;
                    item.barcode = resultProduct?.barcode;
                    if (resultProduct?.options && resultProduct?.options?.length > 0)
                        item.super_attributes = resultProduct?.options;
                }
                item.quantity = element.config?.quantity?.map((obj) => {
                    return {
                        qty_ordered: obj.quantity,
                        counting_unit_id: obj.counting_unit_id,
                        counting_unit_name: obj.counting_unit_name,
                        price: obj.price,
                        real_price: obj.price,
                    }
                });
                item.discount = element.config?.discount;
                item.taxes = element.product?.taxes || [];
                params.sale_order_items.push(item);
            });
            let grand_total = 0;
            params.sale_order_items.forEach((saleItem) => {
                saleItem.quantity?.forEach((quantityItem) => {
                    grand_total += Number(quantityItem.real_price) * Number(quantityItem.qty_ordered)
                })
            })
            //

            //thông tin trong order
            params.order = {
                lead_id: typeObject === "CONTACT" ? detail?.id : undefined,
                customer_id: typeObject === "CUSTOMER" ? detail?.id : undefined,
                grand_total: grand_total,
                is_pos_order: 0,
                discount_amount: stateAction?.discount ? Number(stateAction?.discount) : 0,
                type: [type],
            }
            //

            //thông tin địa điểm nhận hàng
            let shipping_address: IShippingOrder = {
                type: undefined,
                address_infor: undefined
            };
            if (stateAction.shipping_to_option === "ONLINE") {
                shipping_address.type = ORDER_SHIPPING_TYPE.ONLINE;
            } else {
                shipping_address.type = stateAction.shipping_to_type as number;
                if (stateAction.shipping_to_type === SHIPPING_TO_TYPE.ADDRESS) {
                    shipping_address.address_infor = {
                        id: stateAction.shipping_to_address?.id,
                        name: stateAction.shipping_to_address?.name,
                        phone_number: stateAction.shipping_to_address?.phone_number,
                        address: stateAction.shipping_to_address?.address,
                        province: stateAction.shipping_to_address?.province,
                        district: stateAction.shipping_to_address?.district,
                        ward: stateAction.shipping_to_address?.ward,
                        province_gso_id: String(stateAction.shipping_to_address?.province_gso_id),
                        district_gso_id: String(stateAction.shipping_to_address?.district_gso_id),
                        ward_gso_id: String(stateAction.shipping_to_address?.ward_gso_id),
                        lead_id: typeObject === "CONTACT" ? detail?.id : undefined,
                        customer_id: typeObject === "CUSTOMER" ? detail?.id : undefined,
                        type: stateAction.shipping_to_type as any
                    };
                }
                if (stateAction.shipping_to_type === SHIPPING_TO_TYPE.WAREHOUSE) {
                    shipping_address.address_infor = {
                        id: stateAction.shipping_to_warehouse?.id,
                        name: stateAction.shipping_to_warehouse?.name,
                        phone_number: stateAction.shipping_to_warehouse?.phone_number,
                        address: stateAction.shipping_to_warehouse?.address,
                        province: stateAction.shipping_to_warehouse?.province?.name,
                        district: stateAction.shipping_to_warehouse?.district?.name,
                        ward: stateAction.shipping_to_warehouse?.ward?.name,
                        province_gso_id: String(stateAction.shipping_to_warehouse?.province?.id),
                        district_gso_id: String(stateAction.shipping_to_warehouse?.district?.id),
                        ward_gso_id: String(stateAction.shipping_to_warehouse?.ward?.id),
                        lead_id: typeObject === "CONTACT" ? detail?.id : undefined,
                        customer_id: typeObject === "CUSTOMER" ? detail?.id : undefined,
                        type: stateAction.shipping_to_type as any
                    };
                }
                if (stateAction.shipping_to_type === SHIPPING_TO_TYPE.POS) {
                    shipping_address.address_infor = {
                        id: stateAction.shipping_to_pos?.id,
                        name: stateAction.shipping_to_pos?.name,
                        phone_number: stateAction.shipping_to_pos?.phone_number,
                        address: stateAction.shipping_to_pos?.address,
                        province: stateAction.shipping_to_pos?.province,
                        district: stateAction.shipping_to_pos?.district,
                        ward: stateAction.shipping_to_pos?.ward,
                        province_gso_id: String(stateAction.shipping_to_pos?.province_gso_id),
                        district_gso_id: String(stateAction.shipping_to_pos?.district_gso_id),
                        ward_gso_id: String(stateAction.shipping_to_pos?.ward_gso_id),
                        lead_id: typeObject === "CONTACT" ? detail?.id : undefined,
                        customer_id: typeObject === "CUSTOMER" ? detail?.id : undefined,
                        type: stateAction.shipping_to_type as any
                    };
                }
                if (stateAction.shipping_to_type === SHIPPING_TO_TYPE.RELATIONSHIP) {
                    shipping_address.address_infor = {
                        id: stateAction.shipping_to_relationship?.id,
                        name: stateAction.shipping_to_relationship?.name,
                        phone_number: stateAction.shipping_to_relationship?.phone_number,
                        address: stateAction.shipping_to_relationship?.address,
                        province: stateAction.shipping_to_relationship?.province,
                        district: stateAction.shipping_to_relationship?.district,
                        ward: stateAction.shipping_to_relationship?.ward,
                        province_gso_id: String(stateAction.shipping_to_relationship?.province_gso_id),
                        district_gso_id: String(stateAction.shipping_to_relationship?.district_gso_id),
                        ward_gso_id: String(stateAction.shipping_to_relationship?.ward_gso_id),
                        lead_id: typeObject === "CONTACT" ? detail?.id : undefined,
                        customer_id: typeObject === "CUSTOMER" ? detail?.id : undefined,
                        type: stateAction.shipping_to_type as any
                    };
                }
                if (stateAction.shipping_to_type === SHIPPING_TO_TYPE.COMPANY) {
                    shipping_address.address_infor = {
                        id: stateAction.shipping_to_company?.id,
                        name: stateAction.shipping_to_company?.company_name,
                        phone_number: stateAction.shipping_to_company?.phone_number,
                        address: stateAction.shipping_to_company?.address,
                        province: stateAction.shipping_to_company?.province,
                        district: stateAction.shipping_to_company?.district,
                        ward: stateAction.shipping_to_company?.ward,
                        province_gso_id: String(stateAction.shipping_to_company?.province_gso_id),
                        district_gso_id: String(stateAction.shipping_to_company?.district_gso_id),
                        ward_gso_id: String(stateAction.shipping_to_company?.ward_gso_id),
                        lead_id: typeObject === "CONTACT" ? detail?.id : undefined,
                        customer_id: typeObject === "CUSTOMER" ? detail?.id : undefined,
                        type: stateAction.shipping_to_type as any
                    };
                }
            }
            params.shipping_address = shipping_address;
            //

            //thông tin người mua
            params.buyer_info = {
                name: stateAction.buyer?.name,
                phone_number: stateAction.buyer?.phone,
                province: stateAction.buyer?.address?.province,
                province_gso_id: stateAction.buyer?.address?.province_gso_id,
                district: stateAction.buyer?.address?.district,
                district_gso_id: stateAction.buyer?.address?.district_gso_id,
                ward: stateAction.buyer?.address?.ward,
                ward_gso_id: stateAction.buyer?.address?.ward_gso_id,
                address: stateAction.buyer?.address?.address,
            }
            //

            //thông tin người mua cho
            if (stateAction.buyer_for === BUYER_FOR.ME) {
                params.buyer_for_info = {
                    id: stateAction.buyer_for_me?.id,
                    name: stateAction.buyer_for_me?.name,
                    phone_number: stateAction.buyer_for_me?.phone,
                    province: stateAction.buyer_for_me?.address?.province,
                    province_gso_id: stateAction.buyer_for_me?.address?.province_gso_id,
                    district: stateAction.buyer_for_me?.address?.district,
                    district_gso_id: stateAction.buyer_for_me?.address?.district_gso_id,
                    ward: stateAction.buyer_for_me?.address?.ward,
                    ward_gso_id: stateAction.buyer_for_me?.address?.ward_gso_id,
                    address: stateAction.buyer_for_me?.address?.address,
                    type: BUYER_FOR.ME as any,
                }
            }
            if (stateAction.buyer_for === BUYER_FOR.OTHER) {
                params.buyer_for_info = {
                    id: stateAction.buyer_for_other?.id,
                    name: stateAction.buyer_for_other?.name,
                    phone_number: stateAction.buyer_for_other?.phone_number,
                    province: stateAction.buyer_for_other?.province,
                    province_gso_id: stateAction.buyer_for_other?.province_gso_id,
                    district: stateAction.buyer_for_other?.district,
                    district_gso_id: stateAction.buyer_for_other?.district_gso_id,
                    ward: stateAction.buyer_for_other?.ward,
                    ward_gso_id: stateAction.buyer_for_other?.ward_gso_id,
                    address: stateAction.buyer_for_other?.address,
                    type: BUYER_FOR.OTHER as any,
                }
            }
            if (stateAction.buyer_for === BUYER_FOR.BUSINESS) {
                params.buyer_for_info = {
                    id: stateAction.buyer_for_business?.company_id,
                    name: stateAction.buyer_for_business?.company_name,
                    phone_number: stateAction.buyer_for_business?.phone_number,
                    province: stateAction.buyer_for_business?.province,
                    province_gso_id: String(stateAction.buyer_for_business?.province_gso_id),
                    district: stateAction.buyer_for_business?.district,
                    district_gso_id: String(stateAction.buyer_for_business?.district_gso_id),
                    ward: stateAction.buyer_for_business?.ward,
                    ward_gso_id: String(stateAction.buyer_for_business?.ward_gso_id),
                    address: stateAction.buyer_for_business?.address,
                    //@ts-ignore
                    tax_code: stateAction.buyer_for_business?.tax_code,
                    type: BUYER_FOR.BUSINESS as any,
                }
            }
            //

            //thông tin kho xuất/cửa hàng xuất
            if (stateAction.seller_location) {
                if (stateAction.location_type === "WAREHOUSE") {
                    params.object_export_info = {
                        id: stateAction.seller_location?.id,
                        name: stateAction.seller_location?.name,
                        phone_number: stateAction.seller_location?.phone_number,
                        province: stateAction.seller_location?.province?.name,
                        province_gso_id: String(stateAction.seller_location?.province?.id),
                        district: stateAction.seller_location?.district?.name,
                        district_gso_id: String(stateAction.seller_location?.district?.id),
                        ward: stateAction.seller_location?.ward?.name,
                        ward_gso_id: String(stateAction.seller_location?.ward?.id),
                        address: stateAction.seller_location?.address,
                        type: 2 as any, // kho xuất
                    }
                }
                if (stateAction.location_type === "POS") {
                    params.object_export_info = {
                        id: stateAction.seller_location?.id,
                        name: stateAction.seller_location?.name,
                        phone_number: stateAction.seller_location?.phone_number,
                        province: stateAction.seller_location?.province,
                        province_gso_id: String(stateAction.seller_location?.province_gso_id),
                        district: stateAction.seller_location?.district,
                        district_gso_id: String(stateAction.seller_location?.district_gso_id),
                        ward: stateAction.seller_location?.ward,
                        ward_gso_id: String(stateAction.seller_location?.ward_gso_id),
                        address: stateAction.seller_location?.address,
                        type: 1 as any, // cửa hàng = điểm bán

                    }
                }
            }

            //

            //thông tin VAT
            if (stateAction.export_vat) {
                params.invoice_vat = {
                    id: stateAction.tax_address?.id,
                    name: stateAction.tax_address?.buyer_name,
                    tax_code: stateAction.tax_address?.tax_code,
                    company_name: stateAction.tax_address?.business_name,
                    phone_number: stateAction.tax_address?.phone_number,
                    email: stateAction.tax_address?.email,
                    province: stateAction.tax_address?.province,
                    province_gso_id: stateAction.tax_address?.province_gso_id,
                    district: stateAction.tax_address?.district,
                    district_gso_id: stateAction.tax_address?.district_gso_id,
                    ward: stateAction.tax_address?.ward,
                    ward_gso_id: stateAction.tax_address?.ward_gso_id,
                    address: stateAction.tax_address?.address,
                }
            }
            //

            //thông tin phí vận chuyển
            params.shipping_fee = {
                shipping_type: stateAction.location_type == "WAREHOUSE" ? SHIPPING_TYPE.AT_WAREHOUSE : SHIPPING_TYPE.AT_STORE,
                shipping_fee_total: stateAction.shipping_fee,
                ship_vendor_rule: stateAction?.shipping_policy_selected?.id,
                ship_vendor_id: stateAction.ship_vendor_id, //id đối tác vận chuyển
                pay_type: stateAction.shipping_fee_pay_type, //BUYER: Người mua trả, SELLER: Người bán trả, BOTH: Chia phí
                pay_info: {
                    shipping_fee_for_buyer: stateAction.shipping_fee_for_buyer,
                    shipping_fee_for_seller: stateAction.shipping_fee_for_seller,
                    // shipping_fee_for_buyer_type: stateAction.shipping_fee_buyer_pay_type === SHIPPING_FEE_BUYER_PAY_FOR_TYPE.SELLER ? 2 : 1, //1: trả trực tiếp cho đối tác vận chuyển, 2: Trả cho người bán
                    shipping_fee_for_buyer_type: stateAction.shipping_fee_buyer_pay_type, //1: trả trực tiếp cho đối tác vận chuyển, 2: Trả cho người bán
                    shipping_fee_in_separate_bill: stateAction.shipping_fee_in_separate_bill ? 1 : 0, //0: ko tách phiếu thu, 1: tách phiếu thu
                }
            }
            if (stateAction.require_shipping) {
                params.shipping_fee.shipping_type = SHIPPING_TYPE.BY_VENDOR
            }

            let deposit: any = undefined;
            if (stateAction?.option_deposit?.is_deposit) {
                deposit = {
                    amount: stateAction?.option_deposit.deposit_money,
                    pay_date: moment(stateAction?.option_deposit.deposit_money_option.day).format('YYYY-MM-DD'),
                    return_type: stateAction?.option_deposit.back_deposit.type,
                    pay_type: stateAction?.option_deposit.deposit_money_option.type,
                    return_date: moment(stateAction?.option_deposit.back_deposit.day).format('YYYY-MM-DD'),
                }
            }

            let times = stateAction?.option_deposit?.data_deposit.map((item) => {
                return {
                    amount: item.price,
                    pay_date: moment(item.day).format('YYYY-MM-DD'),
                }
            })
            if (ORDER_PAY_TYPE.PAYOFF === stateAction?.option_payment) {
                times = [{
                    amount: stateAction?.total_payment_price,
                    pay_date: moment(stateAction?.option_deposit?.option_one_deposit.day).format('YYYY-MM-DD'),
                }]
            }

            if (stateAction?.option_payment !== ORDER_PAY_TYPE.NO_PAY)
                params.payment = {
                    type: stateAction.option_payment,//thanh toán nhiều kỳ hay 1 lần
                    paynow: paynow,
                    deposit: deposit,
                    times: times
                }

            const res = await OrderAPI.createOrderV3(params);
            if (res.Status) {
                stateAction.orderResponse = res.Data.data;
                uc.status = true;
                if (stateAction.option_payment === ORDER_PAY_TYPE.NO_PAY) {
                    setType('create_order_success')
                } else {
                    stateAction.step = 'payment';
                }

                let ids = productOrders.map(x => x.id);
                removeItemInCart(ids)
                setProductsOrder([]);
                setProductItems([])
                return uc;
            } else {
                uc.message = res.Message;
                return uc;
            }
        } catch (e) {
            uc.message = "error_not_found";
            return uc;
        }
    }

    const validaeSelectPolicy = () => {
        let uc: ResponseUseCase<any> = {
            status: false,
            message: "",
            data: null,
        }

        if (!stateAction.shipping_policy_selected) {
            uc.message = "error_select_shipping_policy"
            return uc;
        }
        uc.status = true;
        return uc
    }

    const validaeSelectShippingPartner = () => {
        let uc: ResponseUseCase<any> = {
            status: false,
            message: "",
            data: null,
        }
        if (stateAction?.require_shipping) {
            if (!stateAction?.ship_vendor_id) {
                uc.message = "error_shipping_vendor_id"
                return uc;
            }
        }
        if (!stateAction.address_shipping) {
            uc.message = "error_shipping_address"
            return uc;
        }
        if (stateAction?.shipping_fee > 0) {
            if (!stateAction?.people_payment_shipping) {
                uc.message = "error_shipping_select_fee_pay"
                return uc;
            }
            if (stateAction?.people_payment_shipping === SHIPPING_FEE_PAY_TYPE.BUYER && !stateAction.shipping_fee_buyer_pay_type) {
                uc.message = "error_shipping_fee_pay_for"
                return uc;
            }
            if (stateAction?.people_payment_shipping === SHIPPING_FEE_PAY_TYPE.BOTH && !stateAction.shipping_fee_buyer_pay_type) {
                uc.message = "error_shipping_fee_pay_for"
                return uc;
            }
        }

        uc.status = true;
        return uc;
    }

    const validateStep1 = (): ResponseUseCase<any> => {
        let uc: ResponseUseCase<any> = {
            status: false,
            message: "",
            data: null,
        }
        if (!stateAction.buyer?.phone) {
            uc.message = "error_phone"
            return uc;
        }
        if (!stateAction.buyer?.address) {
            uc.message = "error_address_buyer"
            return uc;
        }

        if (stateAction.buyer_for === BUYER_FOR.OTHER && !stateAction.buyer_for_other) {
            uc.message = "error_select_other_people"
            return uc;
        }
        if (stateAction.buyer_for === BUYER_FOR.BUSINESS && !stateAction.buyer_for_business) {
            uc.message = "error_select_other_people"
            return uc;
        }

        uc.status = true;
        return uc;
    }

    const validateStep2 = (): ResponseUseCase<any> => {
        let uc: ResponseUseCase<any> = {
            status: false,
            message: "",
            data: null,
        }
        if (stateAction.shipping_to_option == "ONLINE") {
            uc.status = true;
            return uc;
        }
        if (!stateAction.seller_location) {
            uc.message = "error_seller_location"
            return uc;
        }

        if (!stateAction.shipping_to_warehouse && !stateAction.shipping_to_relationship && !stateAction.shipping_to_pos && !stateAction.shipping_to_address && !stateAction.shipping_to_company) {
            uc.message = "error_address_receive"
            return uc;
        }

        if (stateAction.require_shipping_policy) {
            return validaeSelectPolicy()
        }

        if (stateAction.require_shipping_policy) {
            return validaeSelectShippingPartner()
        }

        if (stateAction.shipping_fee > 0 && !stateAction.shipping_fee_pay_type) {
            uc.message = "error_shipping_fee_pay"
            return uc;
        }

        if (stateAction.shipping_fee_pay_type === SHIPPING_FEE_PAY_TYPE.BUYER && !stateAction.shipping_fee_buyer_pay_type) {
            uc.message = "error_shipping_fee_pay_for";
            return uc;
        }

        if (stateAction.shipping_fee_pay_type === SHIPPING_FEE_PAY_TYPE.BOTH && !stateAction.shipping_fee_buyer_pay_type) {
            uc.message = "error_shipping_fee_pay_for";
            return uc;
        }

        uc.status = true;
        return uc;
    }

    const validateStep3 = (): ResponseUseCase<any> => {
        let uc: ResponseUseCase<any> = {
            status: false,
            message: "",
            data: null,
        }
        if (stateAction?.export_vat && !stateAction?.tax_address) {
            uc.message = "error_select_vat";
            return uc
        }
        if (stateAction?.option_payment === undefined) {
            uc.message = "error_select_plan";
            return uc;
        }
        if (stateAction?.option_payment === ORDER_PAY_TYPE.PAYOFF && !stateAction?.option_payoff?.type) {
            uc.message = "error_select_day_payment";
            return uc;
        }
        if (stateAction?.option_payment !== ORDER_PAY_TYPE.NO_PAY && stateAction?.option_deposit?.is_deposit && stateAction?.option_deposit?.deposit_money_option.type === OPTION_TIME_PAYMENT_DEPOSIT.DAY && !stateAction?.option_deposit?.deposit_money_option.day) {
            uc.message = "error_select_day_deposit";
            return uc;
        }

        if (stateAction?.option_payment !== ORDER_PAY_TYPE.NO_PAY && stateAction?.option_deposit?.is_deposit && stateAction?.option_deposit?.back_deposit.type === OPTION_BACKDEPOSIT.DAY && !stateAction?.option_deposit?.back_deposit.day) {
            uc.message = "error_select_day_back_deposit";
            return uc;
        }

        if (stateAction?.option_payment === ORDER_PAY_TYPE.PAYOFF && !stateAction?.option_deposit?.option_one_deposit.type) {
            uc.message = "error_time_payment_plan";
            return uc;
        }

        if (stateAction?.option_payment !== ORDER_PAY_TYPE.NO_PAY && stateAction?.option_deposit?.option_one_deposit.type === OPTION_PAYMENT_ONE_DEPOSIT_TYPE.DAY && !stateAction?.option_deposit?.option_one_deposit.day) {
            uc.message = "error_day_payment_plan";
            return uc;
        }

        if (stateAction?.option_deposit?.is_deposit) {
            if (!stateAction?.option_deposit.deposit_money_option.type) {
                uc.message = "error_deposit_pay";
                return uc;
            }
            if (!stateAction?.option_deposit.back_deposit.type) {
                uc.message = "error_select_day_back_deposit";
                return uc;
            }
        }

        if (stateAction?.option_payment === ORDER_PAY_TYPE.MULTIPLE) {
            if (stateAction?.option_deposit?.is_deposit && (!stateAction?.option_deposit.deposit_money || stateAction?.option_deposit.deposit_money === 0)) {
                uc.message = "error_deposit_money";
                return uc;
            }
        }
        let totalAmountDeposit = 0;
        if (stateAction?.option_payment === ORDER_PAY_TYPE.MULTIPLE) {
            if (stateAction?.option_deposit!.data_deposit.find(x => x.price === 0)) {
                uc.message = "error_money_paymen_plan";
                return uc;

            }
            if (stateAction?.option_deposit?.is_deposit && stateAction?.option_deposit.back_deposit.type === OPTION_BACKDEPOSIT.END) {
                // totalAmountDeposit = Number(stateAction?.option_deposit.deposit_money);
                stateAction?.option_deposit!.data_deposit.forEach((element, i) => {
                    totalAmountDeposit += Number(element.price)
                });
            } else {
                stateAction?.option_deposit!.data_deposit.forEach((element, i) => {
                    totalAmountDeposit += Number(element.price)
                });
            }
            if (stateAction.shipping_fee_in_separate_bill) {
                totalAmountDeposit = totalAmountDeposit + Number(stateAction.shipping_fee_for_buyer);
            }
            if (stateAction?.total_payment_price !== totalAmountDeposit) {
                uc.message = "error_total_payment_money";
                return uc;
            }

        }
        if (stateAction?.option_deposit?.is_deposit &&
            stateAction?.option_payment === ORDER_PAY_TYPE.PAYOFF &&
            stateAction?.option_deposit?.option_one_deposit.type === OPTION_PAYMENT_ONE_DEPOSIT_TYPE.NOW &&
            stateAction?.option_deposit?.deposit_money_option.type === OPTION_TIME_PAYMENT_DEPOSIT.NOW &&
            stateAction?.option_deposit?.back_deposit.type === OPTION_BACKDEPOSIT.END) {
            uc.message = "error_pay_back_deposit";
            return uc;
        }
        uc.status = true;
        return uc;
    }


    return {
        products: stateAction.products,
        step: stateAction.step,
        setProductsOrder,
        onClear,
        data: stateAction,
        caculatorDiscount,
        nextStep,
        shipping_address,
        tax_address,
        shipping_policies,
        warehouseAddress,
        onConfirmOrder,
        paynow,
        prevStep,
        createAddress,
        updateAddress,
        createTaxAddress,
        updateTaxAddress,
    };
}