import { observer } from "mobx-react";
import moment from "moment";
import React, { useContext, useEffect, useState } from "react";
import { AccountingAPI, CustomerAPI, IOrderCreate, ISaleOrderItem, OPTION_BACKDEPOSIT, OPTION_PAYMENT_ONE_DEPOSIT_TYPE, OPTION_TIME_PAYMENT_DEPOSIT, ORDER_PAY_TYPE, OrderAPI, SHIPPING_FEE_PAY_TYPE, SHIPPING_TYPE, ShippingAPI, WarehouseAPI } from "../../../based/servers";
import { AddressModel, BillType, CreateOrderProductInPosData, IWarehouseAddress, ORDER_TYPE, POSProductExtend, ResponseUseCase, TaxAddressModel } from "../../../models";
import { useCoreStores } from "../../../stores";
import { usePOSOrderContext } from "./pos-order-provider";


export type CreateOrderProductInPosContextType = {
    products: POSProductExtend[];
    setProductsOrder: (value: POSProductExtend[]) => void;
    step: 'order' | "shipping" | "create_order" | "payment",
    nextStep: (value?: 'order' | "shipping" | "create_order" | "payment") => ResponseUseCase<any>;
    data?: CreateOrderProductInPosData;
    caculatorDiscount: () => void;
    shipping_address?: AddressModel[];
    tax_address?: TaxAddressModel[];
    warehouseAddress?: IWarehouseAddress[];
    onConfirmOrder: () => Promise<ResponseUseCase<any>>;
    paynow: () => Promise<ResponseUseCase<any>>;
    prevStep: () => void;
    onClear: () => void;
    createAddress: (data) => Promise<any>;
    createTaxAddress: (data) => Promise<any>;
    updateAddress: (data) => Promise<any>;
    updateTaxAddress: (data) => Promise<any>;
    getDataTaxAddress: () => void;
    getDataAddress: () => void;
}

export const CreateOrderProductInPosContext = React.createContext<CreateOrderProductInPosContextType>({
    products: [],
    setProductsOrder: (value) => { },
    step: "order",
    data: undefined,
    caculatorDiscount: () => { },
    nextStep: (value) => new ResponseUseCase(),
    shipping_address: [],
    tax_address: [],
    onClear: () => { },
    onConfirmOrder: () => new Promise(() => { }),
    paynow: () => new Promise(() => { }),
    prevStep: () => { },
    createAddress: (data) => new Promise(() => { }),
    updateAddress: (data) => new Promise(() => { }),
    createTaxAddress: (data) => new Promise(() => { }),
    getDataTaxAddress: () => { },
    getDataAddress: () => { },
    updateTaxAddress: (data) => new Promise(() => { }),
});

export function useCretateOrderProductInPosContext(): CreateOrderProductInPosContextType {
    return useContext(CreateOrderProductInPosContext)
}

interface IProps {
    children: React.ReactNode;
    type: ORDER_TYPE;
}
export const CreateOrderProductInPosContextProvider = observer(({ children, type }: IProps) => {
    const value = useProviderContext(type)
    return <CreateOrderProductInPosContext.Provider value={value}>{children}</CreateOrderProductInPosContext.Provider>
})

function useProviderContext(type): CreateOrderProductInPosContextType {
    const { cacheStore, sessionStore } = useCoreStores();
    const { data } = usePOSOrderContext();
    let [stateAction, setStateAction] = useState<CreateOrderProductInPosData>(new CreateOrderProductInPosData())
    const [shipping_address, setAddress] = useState<AddressModel[]>([]);
    const [tax_address, setTaxAddress] = useState<TaxAddressModel[]>([]);
    const [warehouseAddress, setWarehouseAddress] = useState<IWarehouseAddress[]>([]);


    useEffect(() => {
        if (stateAction.customer_id) {
            getDataAddress();
            getDataTaxAddress();
            getWarehouseAddress()
            getShippingPolicy()
        }
    }, [stateAction.customer_id])

    const onClear = () => {
        setStateAction(new CreateOrderProductInPosData())
        setAddress([])
        setTaxAddress([])
    }

    const createAddress = async (dataArg) => {
        let param = {
            ...dataArg,
            customer_id: stateAction?.customer_id
        }
        let res = await CustomerAPI.createAddress(param);
        if (res.Status) {
            getDataAddress()
        }
        return res;
    }

    const updateAddress = async (data) => {
        let param = {
            ...data,
            customer_id: stateAction?.customer_id
        }
        let res = await CustomerAPI.updateAddress(param);
        if (res.Status) {
            getDataAddress()
        }
        return res;
    }

    const updateTaxAddress = async (data) => {
        let param = {
            ...data,
            customer_id: stateAction?.customer_id
        }
        let res = await CustomerAPI.updateTaxAddress(param);
        if (res.Status) {
            getDataTaxAddress()
        }
        return res;
    }

    const createTaxAddress = async (data) => {
        let param = {
            ...data,
            customer_id: stateAction?.customer_id
        }
        let res = await CustomerAPI.createTaxAddress(param);
        if (res.Status) {
            getDataTaxAddress()
        }
        return res;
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
            stateAction.shipping_policies = resApi.Data.data;
        }
    }

    const getDataAddress = () => {
        CustomerAPI.listAddress({ customer_id: stateAction?.customer_id }).then(resAddress => {
            if (resAddress.Status) {
                setAddress(resAddress.Data.data)
            }
        })
    }

    const getDataTaxAddress = () => {
        CustomerAPI.listTaxAddress({ customer_id: stateAction?.customer_id }).then(resAddress => {
            if (resAddress.Status) {
                setTaxAddress(resAddress.Data.data)
            }
        })
    }



    const setProductsOrder = (products: POSProductExtend[]) => {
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
            stateAction.seller_location = sessionStore.posAddress
            let resValidate = validateStep1();
            if (!resValidate.status) {
                return resValidate;
            }
            if (stateAction.shipping_type) {
                next_step = "shipping";
            }
            if (!stateAction.shipping_type || stateAction.shipping_type === SHIPPING_TYPE.BY_VENDOR) {
                stateAction.shipping_type = SHIPPING_TYPE.BY_VENDOR;
                if (stateAction.is_buyer) {
                    stateAction.address_shipping = stateAction.receiver_address;
                } else {
                    stateAction.address_shipping = stateAction.receiver_address;
                }
                next_step = "shipping";
            }
        }
        if (stateAction.step === "shipping") {
            next_step = "create_order";
        }
        if (stateAction.step === "create_order") {
            next_step = "payment";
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
            let params: IOrderCreate = new IOrderCreate();
            stateAction?.products.forEach(element => {
                let product = element
                let item = new ISaleOrderItem();
                item.characteristics = element.characteristics
                item.counting_units = element.counting_units;
                item.image_ids = element.image_ids;
                item.product_id = product?.id;
                item.name = product?.name;
                item.sku = product?.sku;
                item.barcode = product?.barcode;
                item.name = product.name,
                    item.parent_id = undefined,
                    item.super_attributes = product.options,
                    item.quantity = element.posQuantity?.map((obj) => {
                        return {
                            qty_ordered: obj.qty,
                            counting_unit_id: obj.counting_unit_id,
                            counting_unit_name: obj.counting_unit_name,
                            price: obj.price,
                            real_price: obj.price,
                        }
                    });
                item.discount = element.discount;
                item.taxes = element?.taxes || [];
                params.sale_order_items.push(item);
            });

            let grand_total = 0;
            params.sale_order_items.forEach((saleItem) => {
                saleItem.quantity?.forEach((quantityItem) => {
                    grand_total += Number(quantityItem.real_price) * Number(quantityItem.qty_ordered)
                })
            })

            params.order = {
                shipping_fee_pay_type: stateAction?.people_payment_shipping,
                shipping_type: stateAction?.shipping_type,
                ship_vendor_id: stateAction?.ship_vendor_id,
                receive_at_pos_id: stateAction?.receive_at_pos_id,
                // lead_id: stateAction?.lead_id,
                customer_id: stateAction?.customer_id,
                grand_total: grand_total,
                discount_amount: stateAction?.discount ? Number(stateAction?.discount) : 0,
                tax_address_id: stateAction?.tax_address?.id,
                shipping_fee: stateAction?.shipping_fee || 0,
                paynow: paynow,
                payment_method: stateAction?.paymentMethod,
                payment_method_id: stateAction?.payment_method_id,
                money_account_id: stateAction?.money_account_id,
                pay_type: stateAction?.option_payment,
                shipping_fee_buyer_pay_type: stateAction?.shipping_fee_buyer_pay_type,
                shipping_fee_for_buyer: stateAction?.shipping_fee_for_buyer,
                shipping_fee_for_seller: stateAction?.shipping_fee_for_seller,
                shipping_fee_in_separate_bill: stateAction?.shipping_fee_in_separate_bill,
                type: [type],
                receive_at_warehouse_info: stateAction.warehouse,

                buyer_name: stateAction?.buyer_infor.firstname + " " + stateAction?.buyer_infor.middlename + " " + stateAction?.buyer_infor.lastname,
                buyer_email: stateAction?.buyer_infor.email,
                buyer_phone_number: stateAction?.buyer_infor?.phone_number,
                buyer_province_gso_id: stateAction?.buyer_infor?.default_address?.province_gso_id,
                buyer_district_gso_id: stateAction?.buyer_infor?.default_address?.district_gso_id,
                buyer_ward_gso_id: stateAction?.buyer_infor?.default_address?.ward_gso_id,

            }
            if (stateAction.shipping_type == SHIPPING_TYPE.BY_VENDOR) {
                params.order.shipping_to_name = stateAction?.address_shipping?.name
                params.order.shipping_to_phone_number = stateAction?.address_shipping?.phone_number
                params.order.shipping_to_province_gso_id = stateAction?.address_shipping?.province_gso_id
                params.order.shipping_to_district_gso_id = stateAction?.address_shipping?.district_gso_id
                params.order.shipping_to_ward_gso_id = stateAction?.address_shipping?.ward_gso_id
                params.order.shipping_to_address = stateAction?.address_shipping?.address
            }

            if (stateAction?.buyer_infor.default_address) {
                params.order.buyer_address = stateAction?.buyer_infor.default_address?.address + ", " + stateAction?.buyer_infor.default_address?.ward + ", " + stateAction?.buyer_infor.default_address?.district + ", " + stateAction?.buyer_infor.default_address?.province;

            }
            if (stateAction?.address_shipping) {
                params.order.shipping_to_address = stateAction?.address_shipping?.address + ", " + stateAction?.address_shipping?.ward + ", " + stateAction?.address_shipping?.district + ", " + stateAction?.address_shipping?.province;
            }

            params.buyer_address_info = stateAction?.buyer_infor.default_address;
            if (stateAction.shipping_type === SHIPPING_TYPE.BY_VENDOR) {
                params.shipping_address = stateAction?.address_shipping;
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
                params.payment_plans = {
                    deposit: deposit,
                    times: times
                }

            const res = await OrderAPI.createOrder(params);
            if (res.Status) {
                stateAction.orderResponse = res.Data.data;
                uc.status = true;
                if (stateAction.option_payment === ORDER_PAY_TYPE.NO_PAY) {
                } else {
                    stateAction.step = 'payment';
                }
                setProductsOrder([]);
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

    const validateStep1 = (): ResponseUseCase<any> => {
        let uc: ResponseUseCase<any> = {
            status: false,
            message: "",
            data: null,
        }
        if (!stateAction.buyer_infor.name) {
            uc.message = "error_buyer_name"
            return uc;
        }
        if (stateAction.is_buyer) {
            if (!stateAction.receiver_address?.name) {
                uc.message = "error_receiver_name"
                return uc;
            }
            if (!stateAction.receiver_address?.phone_number) {
                uc.message = "error_receiver_phone"
                return uc;
            }
            if (!stateAction.receiver_address?.address) {
                uc.message = "error_receiver_address"
                return uc;
            }
            if (!stateAction.receiver_address?.province) {
                uc.message = "error_receiver_address"
                return uc;
            }
            if (!stateAction.receiver_address?.district) {
                uc.message = "error_receiver_address"
                return uc;
            }
            if (!stateAction.receiver_address?.ward) {
                uc.message = "error_receiver_address"
                return uc;
            }

        }
        uc.status = true;
        return uc;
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


    const validateStep2 = (): ResponseUseCase<any> => {
        let uc: ResponseUseCase<any> = {
            status: false,
            message: "",
            data: null,
        }
        if (!stateAction.seller_location) {
            uc.message = "error_seller_location"
            return uc;
        }

        if (!stateAction.address_shipping && !stateAction.warehouse && !stateAction.pos) {
            uc.message = "error_address_receive"
            return uc;
        }

        if (!stateAction?.shipping_type) {
            uc.message = "error_shipping_type"
            return uc;
        }
        if (stateAction?.shipping_type === SHIPPING_TYPE.BY_VENDOR) {
            if (!stateAction.require_shipping_policy) {
                return validaeSelectPolicy()
            }

            if (stateAction.require_shipping_policy) {
                return validaeSelectShippingPartner()
            }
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
        getDataTaxAddress: getDataTaxAddress,
        getDataAddress,
        products: stateAction.products,
        step: stateAction.step,
        warehouseAddress,
        onClear,
        setProductsOrder,
        data: stateAction,
        caculatorDiscount,
        nextStep,
        shipping_address,
        tax_address,
        onConfirmOrder,
        paynow,
        prevStep,
        createAddress,
        updateAddress,
        createTaxAddress,
        updateTaxAddress,
    };
}