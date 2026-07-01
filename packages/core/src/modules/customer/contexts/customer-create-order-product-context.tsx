import { observer } from "mobx-react";
import moment from "moment";
import React, { useContext, useEffect, useState } from "react";
import { AccountingAPI, ContactAPI, IOrderCreate, ISaleOrderItem, OPTION_BACKDEPOSIT, OPTION_PAYMENT_ONE_DEPOSIT_TYPE, OPTION_TIME_PAYMENT_DEPOSIT, ORDER_PAY_TYPE, OrderAPI, SHIPPING_FEE_PAY_TYPE, SHIPPING_TYPE, ShippingAPI, WarehouseAPI } from "../../../based/servers";
import { AddressModel, BillType, CreateOrderProductData, IWarehouseAddress, ORDER_TYPE, ProductOrderModel, ResponseUseCase, SetupShippingFeeModal, TaxAddressModel } from "../../../models";
import { useCoreStores } from "../../../stores";
import { useCustomerDetailContext } from "./CustomerDetailProvider";
import { useCustomerManagerStateOrderContext } from "./customer-manager-order-context";


export type CustomerCreateOrderProductContextType = {
    products: ProductOrderModel[];
    setProductsOrder: (value: ProductOrderModel[]) => void;
    step: 'order' | "shipping" | "create_order" | "payment",
    nextStep: (value?: 'order' | "shipping" | "create_order" | "payment") => ResponseUseCase<any>;
    data?: CreateOrderProductData;
    caculatorDiscount: () => void;
    shipping_address?: AddressModel[];
    warehouseAddress?: IWarehouseAddress[];
    shipping_policies: SetupShippingFeeModal[]
    tax_address?: TaxAddressModel[];
    onConfirmOrder: () => Promise<ResponseUseCase<any>>;
    paynow: () => Promise<ResponseUseCase<any>>;
    prevStep: () => void;
    onClear: () => void;
    createAddress: (data) => Promise<any>;
    createTaxAddress: (data) => Promise<any>;
    updateAddress: (data) => Promise<any>;
    updateTaxAddress: (data) => Promise<any>;
}

export const CustomerCreateOrderProductContext = React.createContext<CustomerCreateOrderProductContextType>({
    products: [],
    setProductsOrder: (value) => { },
    step: "order",
    data: undefined,
    caculatorDiscount: () => { },
    nextStep: (value) => new ResponseUseCase(),
    shipping_address: [],
    shipping_policies: [],
    tax_address: [],
    onConfirmOrder: () => new Promise(() => { }),
    paynow: () => new Promise(() => { }),
    prevStep: () => { },
    onClear: () => { },
    createAddress: (data) => new Promise(() => { }),
    updateAddress: (data) => new Promise(() => { }),
    createTaxAddress: (data) => new Promise(() => { }),
    updateTaxAddress: (data) => new Promise(() => { }),
});

export function useCustomerCretateOrderProductContext(): CustomerCreateOrderProductContextType {
    return useContext(CustomerCreateOrderProductContext)
}

interface IProps {
    children: React.ReactNode;
    type: ORDER_TYPE;
}
export const CustomerCreateOrderProductContextProvider = observer(({ children, type }: IProps) => {
    const value = useProviderContext(type)
    return <CustomerCreateOrderProductContext.Provider value={value}>{children}</CustomerCreateOrderProductContext.Provider>
})

function useProviderContext(type): CustomerCreateOrderProductContextType {
    const { cacheStore, sessionStore } = useCoreStores();
    const { detail } = useCustomerDetailContext();
    let [stateAction, setStateAction] = useState<CreateOrderProductData>(new CreateOrderProductData())
    const [shipping_address, setAddress] = useState<AddressModel[]>([]);
    const [tax_address, setTaxAddress] = useState<TaxAddressModel[]>([]);
    const [warehouseAddress, setWarehouseAddress] = useState<IWarehouseAddress[]>([]);
    const [shipping_policies, setShippingPolicies] = useState<SetupShippingFeeModal[]>([]);
    const { setProductItems, removeItemInCart, productOrders, setType } = useCustomerManagerStateOrderContext();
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

    const getShippingPolicy = async () => {
        let resApi = await ShippingAPI.listShippingFee({ page: 1, page_size: 100 })
        if (resApi.Status) {
            setShippingPolicies(resApi.Data.data);
        }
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

    const createAddress = async (data) => {
        data.customer_id = detail?.id;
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
        data.customer_id = detail?.id;
        let res = await ContactAPI.createTaxAddress(data);
        if (res.Status) {
            getDataTaxAddress()
        }
        return res;
    }

    const getDataAddress = () => {
        ContactAPI.listAddress({ customer_id: detail?.id }).then(resAddress => {
            if (resAddress.Status) {
                setAddress(resAddress.Data.data)
                if (!stateAction.address_shipping)
                    stateAction.address_shipping = resAddress.Data.data.find(x => x.is_default === 1)
            }
        })
    }

    const getDataTaxAddress = () => {
        ContactAPI.listTaxAddress({ customer_id: detail?.id }).then(resAddress => {
            if (resAddress.Status) {
                setTaxAddress(resAddress.Data.data)
                if (!stateAction.tax_address)
                    stateAction.tax_address = resAddress.Data.data.find(x => x.is_default === 1)
            }
        })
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
                let product = element.product
                let item = new ISaleOrderItem();
                item.counting_units = element.product?.counting_units;
                item.image_ids = element.product?.image_ids;
                item.product_id = product?.id;
                item.name = product?.name;
                item.sku = product?.sku;
                item.barcode = product?.barcode;
                if (product?.children && product.children.length > 0) {
                    let resultProduct = product.children.find(x => x.id === element.config?.child_id);
                    if (resultProduct) {
                        item.product_id = resultProduct?.id;
                        item.parent_id = product?.id;
                        item.sku = resultProduct?.sku;
                        item.barcode = resultProduct?.barcode;
                        item.name = resultProduct?.name;
                        if (resultProduct?.options && resultProduct?.options?.length > 0)
                            item.super_attributes = resultProduct?.options;
                    }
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

            params.order = {
                shipping_fee_pay_type: stateAction?.people_payment_shipping,
                shipping_type: stateAction?.shipping_type,
                ship_vendor_id: stateAction?.ship_vendor_id,
                receive_at_pos_id: stateAction?.receive_at_pos_id,
                customer_id: detail?.id,
                grand_total: grand_total,
                discount_amount: stateAction?.discount ? Number(stateAction?.discount) : 0,
                tax_address_id: stateAction?.tax_address?.id,
                paynow: paynow,
                payment_method: stateAction?.paymentMethod,
                payment_method_id: stateAction?.payment_method_id,
                money_account_id: stateAction?.money_account_id,
                pay_type: stateAction?.option_payment,
                shipping_fee: stateAction?.shipping_fee || 0,
                shipping_fee_buyer_pay_type: stateAction?.shipping_fee_buyer_pay_type,
                shipping_fee_for_buyer: stateAction?.shipping_fee_for_buyer,
                shipping_fee_for_seller: stateAction?.shipping_fee_for_seller,
                shipping_fee_in_separate_bill: stateAction?.shipping_fee_in_separate_bill,
                type: [type],
                receive_at_warehouse_info: stateAction.warehouse,

                buyer_name: detail?.firstname ? detail?.firstname + " " + detail?.middlename + " " + detail?.lastname : detail?.name,
                buyer_email: detail?.email,
                buyer_phone_number: detail?.phone_number,
                buyer_province_gso_id: detail?.default_address?.province_gso_id,
                buyer_district_gso_id: detail?.default_address?.district_gso_id,
                buyer_ward_gso_id: detail?.default_address?.ward_gso_id,
                shipping_to_name: stateAction?.address_shipping?.name,
                shipping_to_phone_number: stateAction?.address_shipping?.phone_number,
                shipping_to_province_gso_id: stateAction?.address_shipping?.province_gso_id,
                shipping_to_district_gso_id: stateAction?.address_shipping?.district_gso_id,
                shipping_to_ward_gso_id: stateAction?.address_shipping?.ward_gso_id,
                shipping_to_address: stateAction?.address_shipping?.address,
            }
            params.buyer_address_info = detail?.default_address

            if (detail?.default_address) {
                params.order.buyer_address = detail?.default_address?.address + ", " + detail?.default_address?.ward + ", " + detail?.default_address?.district + ", " + detail?.default_address?.province;
            }

            if (stateAction?.address_shipping) {
                params.order.shipping_to_address = stateAction?.address_shipping?.address + ", " + stateAction?.address_shipping?.ward + ", " + stateAction?.address_shipping?.district + ", " + stateAction?.address_shipping?.province;
            }

            params.shipping_address = stateAction?.address_shipping;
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
        products: stateAction.products,
        step: stateAction.step,
        onClear,
        setProductsOrder,
        data: stateAction,
        caculatorDiscount,
        shipping_policies,
        nextStep,
        shipping_address,
        tax_address,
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