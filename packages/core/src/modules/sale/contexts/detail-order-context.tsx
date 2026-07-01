import moment from 'moment';
import * as React from 'react';
import { v4 } from 'uuid';
import { AccountingAPI, AddvanceSettingAPI, ContactAPI, CreateInComePlanDataModel, DetailOrderModel, IOrderDetailV3, IQuantityCompound, OPTION_BACKDEPOSIT, OPTION_PAYMENT_ONE_DEPOSIT_TYPE, OPTION_TIME_PAYMENT_DEPOSIT, ORDER_PAY_TYPE, OrderAPI, OrderWithIcomePlanDetail, ProductInContractModel } from '../../../based/servers';
import { BillType } from '../../../models';
import { ResponseUseCase } from '../../../models/response-usecase-model';
import { useCoreStores } from '../../../stores';
import { OrdersUseCase } from '../usecase/orders-usecase';



export class DetailOrderContextType {
    data?: DetailOrderModel;
    dataV3?: IOrderDetailV3;
    loading?: boolean;
    onRefresh!: () => void;
    createAddress!: (data: any) => Promise<any>;
    updateAddress!: (data) => Promise<any>;
    createTaxAddress!: (data) => Promise<any>;
    updateTaxAddress!: (data) => Promise<any>;
    onUpdateTaxShippingAddress!: () => Promise<any>;
    onUpdateShippingAddress!: () => Promise<any>;
    onAddContractToOrder!: () => Promise<any>;
    updateProduct!: () => Promise<any>;
    onRequestApprove!: () => Promise<any>;
    onCancleApprove!: () => Promise<any>;
    onRejectApprove!: () => Promise<any>;
    onAcceptApprove!: () => Promise<any>;
    cancelOrder!: () => Promise<any>;
    addMutipleIncomePlan!: () => Promise<any>;
    addMutipleIncomePlanV3!: () => Promise<any>;
    getDataAddress!: () => void;
    getDataTaxAddress!: () => void;
    onRefreshPayment!: () => void;
    getApproversOrder!: () => Promise<any>;
};

export const DetailOrderContext = React.createContext<DetailOrderContextType>({
    data: new DetailOrderModel(),
    dataV3: new IOrderDetailV3(),
    loading: false,
    onRefresh: () => { },
    createAddress: (data) => new Promise(() => { }),
    updateAddress: (data) => new Promise(() => { }),
    createTaxAddress: (data) => new Promise(() => { }),
    updateTaxAddress: (data) => new Promise(() => { }),
    onUpdateTaxShippingAddress: () => new Promise(() => { }),
    onUpdateShippingAddress: () => new Promise(() => { }),
    onAddContractToOrder: () => new Promise(() => { }),
    updateProduct: () => new Promise(() => { }),
    onRequestApprove: () => new Promise(() => { }),
    onCancleApprove: () => new Promise(() => { }),
    onRejectApprove: () => new Promise(() => { }),
    onAcceptApprove: () => new Promise(() => { }),
    cancelOrder: () => new Promise(() => { }),
    addMutipleIncomePlan: () => new Promise(() => { }),
    addMutipleIncomePlanV3: () => new Promise(() => { }),
    getDataAddress: () => { },
    getDataTaxAddress: () => { },
    onRefreshPayment: () => { },
    getApproversOrder: () => new Promise(() => { }),
});

export function useDetailOrderContext(): DetailOrderContextType {
    return React.useContext(DetailOrderContext)
}

interface IProviderProps {
    children: React.ReactChild
    id: string;
    contextVersion?: "V3" | "V2";
}

export const DetailOrderProvider = ({ children, id, contextVersion }: IProviderProps) => {
    const context = useDetailOrderContext()
    const [data, setData] = React.useState<DetailOrderModel>(new DetailOrderModel());
    const [dataV3, setDataV3] = React.useState<IOrderDetailV3>(new IOrderDetailV3());
    const [loading, setLoading] = React.useState<boolean>(false);
    const { sessionStore } = useCoreStores()

    const onRefreshPayment = async () => {
        await getDataInComePlan()
        await getDataBill()
    }

    React.useEffect(() => {
        if (id) {
            if (contextVersion == "V3") {
                initDataV3()
            }

            if (contextVersion == "V2") {
            }

            if (!contextVersion) {
                initData()
            }
        }
    }, [id, contextVersion]);

    const initDataV3 = async () => {
        getDetailV3()
    }

    const initData = async () => {
        getDetail()
        getDataBill();
        getDataInComePlan();
        getContract()
    }

    const getContract = async () => {
        let res = await OrderAPI.getListContractReference(+id);
        if (res.Status) {
            data.data_contracts = res.Data.data
        }
    }

    const addMutipleIncomePlan = async () => {
        let res: ResponseUseCase<any> = {
            status: false,
            data: undefined,
            message: "",
        }

        let param = {
            "order_id": data.OrderReferenceInComePlan?.id,
            "income_plan": data.OrderReferenceInComePlan?.income_plan?.filter(el => el.idUpdate).map(el => {
                return {
                    "amount": el.expect_bill_amount,
                    "payment_duedate": el.payement_due_date,
                    "reason": el.reason
                }
            }),
            "payer_name": data.OrderReferenceInComePlan?.buyer_name, // Người nộp
            "payer_address": data.OrderReferenceInComePlan?.buyer_address_info?.address,
            "province": data.OrderReferenceInComePlan?.buyer_address_info?.province,
            "province_gso_id": data.OrderReferenceInComePlan?.buyer_address_info?.province_gso_id,
            "district": data.OrderReferenceInComePlan?.buyer_address_info?.district,
            "district_gso_id": data.OrderReferenceInComePlan?.buyer_address_info?.district_gso_id,
            "ward": data.OrderReferenceInComePlan?.buyer_address_info?.ward,
            "ward_gso_id": data.OrderReferenceInComePlan?.buyer_address_info?.ward_gso_id,
            "payer_information": {
                "collecter_id": sessionStore.profile?.id,
                "collecter_name": sessionStore.profile?.fullname
            }
        }

        let resApi = await AccountingAPI.addMutipleInomeplan(param)
        if (resApi.Status) {
            res.status = true;
            res.message = resApi.Message
        }
        resApi.Message
        return res
    }

    const addMutipleIncomePlanV3 = async () => {
        let res: ResponseUseCase<any> = {
            status: false,
            data: undefined,
            message: "",
        }

        let param = {
            "order_id": dataV3?.id,
            "income_plan": dataV3?.income_plan?.filter(el => el.idUpdate).map(el => {
                return {
                    "amount": el.expect_bill_amount,
                    "payment_duedate": moment(el.payement_due_date).format("YYYY-MM-DD"),
                    "reason": el.reason
                }
            }),
            "payer_name": dataV3?.buyer_info?.name, // Người nộp
            "payer_address": dataV3?.buyer_info?.address,
            "province": dataV3?.buyer_info?.province,
            "province_gso_id": dataV3?.buyer_info?.province_gso_id,
            "district": dataV3?.buyer_info?.district,
            "district_gso_id": dataV3?.buyer_info?.district_gso_id,
            "ward": dataV3?.buyer_info?.ward,
            "ward_gso_id": dataV3?.buyer_info?.ward_gso_id,
            "payer_information": {
                "collecter_id": sessionStore.profile?.id,
                "collecter_name": sessionStore.profile?.fullname
            }
        }

        let resApi = await AccountingAPI.addMutipleInomeplan(param)
        if (resApi.Status) {
            res.status = true;
            res.message = resApi.Message
        }
        resApi.Message
        return res
    }

    const getDetail = async () => {
        try {
            let uc = new OrdersUseCase();
            let res = await uc.fetchDetailInternal2(id);
            if (res.status) {
                data.order = res.data;
                data.approval_configs = res.data?.approval_configs;
                data.sale_approval_state = res.data?.sale_approval_state;
                data.OrderReferenceInComePlan = Object.assign(new OrderWithIcomePlanDetail(), res.data)
                if (data.OrderReferenceInComePlan?.income_plan && data.OrderReferenceInComePlan?.income_plan.length > 0) {
                    data.OrderReferenceInComePlan!.income_plan = data.OrderReferenceInComePlan?.income_plan.map(el => {
                        let newIncomePlan: CreateInComePlanDataModel = Object.assign(new CreateInComePlanDataModel(), el)
                        newIncomePlan!.expect_bill_amount = el.expected_amount as string
                        return newIncomePlan
                    })
                    data.OrderReferenceInComePlan!.total_money_in_plan_unCancel = data.OrderReferenceInComePlan.income_plan.filter(el => el.status != BillType.CANCEL).reduce((total, item) => total + Number(item.expected_amount), 0)
                }
                if (!data.OrderReferenceInComePlan?.income_plan) {
                    let newIncomePlan = new CreateInComePlanDataModel()
                    newIncomePlan.idUpdate = v4()
                    data.OrderReferenceInComePlan!.income_plan = [newIncomePlan]
                }
            }
        } catch (error) {
            console.log(error)
        }
    }


    const getDetailV3 = async () => {
        try {
            let uc = new OrdersUseCase();
            let res = await uc.fetchDetailInternal3(Number(id));
            if (res.status) {
                let newObejct = Object.assign(new IOrderDetailV3(), res?.data)
                if (newObejct?.income_plan && newObejct?.income_plan.length > 0) {
                    newObejct!.income_plan = newObejct?.income_plan.map(el => {
                        let newIncomePlan: CreateInComePlanDataModel = Object.assign(new CreateInComePlanDataModel(), el)
                        newIncomePlan!.expect_bill_amount = el.expected_amount as string
                        return newIncomePlan
                    })
                    newObejct!.total_money_in_plan_unCancel = newObejct.income_plan.filter(el => el.status != BillType.CANCEL).reduce((total, item) => total + Number(item.expected_amount), 0)
                } else {
                    newObejct.income_plan = []
                }
                setDataV3(newObejct);
            }
        } catch (error) {
            console.log(error)
        }
    }

    const getDataBill = async () => {
        let resBill = await OrderAPI.listBills({ order_id: +id })
        if (resBill.Status) {
            data!.bills = (resBill.Data.data.sort((a, b) => { return moment(a.payment_date).valueOf() - moment(b.payment_date).valueOf() }))
        }
    }

    const getDataInComePlan = async () => {
        let resBill = await AccountingAPI.listIncomePlan({ order_id: +id })
        if (resBill.Status) {
            data!.income_plans = (resBill.Data.data.sort((a, b) => { return moment(a.payment_duedate).valueOf() - moment(b.payment_duedate).valueOf() }))
        }
    }

    const createAddress = async (create) => {
        create.lead_id = data?.order!.lead_id
        create.customer_id = data?.order!.customer_id
        let res = await ContactAPI.createAddress(create);
        if (res.Status) {
            getDetail()
        }
        return res;
    }

    const updateAddress = async (data) => {
        let res = await ContactAPI.updateAddress(data);
        if (res.Status) {
            getDetail()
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

    const createTaxAddress = async (create) => {
        create.lead_id = data?.order!.lead_id
        create.customer_id = data?.order!.customer_id
        let res = await ContactAPI.createTaxAddress(create);
        if (res.Status) {
            getDataTaxAddress()
        }
        return res;
    }

    const getDataTaxAddress = () => {
        let filter = {
            lead_id: data?.order!.lead_id ? data?.order!.lead_id : undefined,
            customer_id: data?.order!.customer_id ? data?.order!.customer_id : undefined
        }
        ContactAPI.listTaxAddress(filter).then(resAddress => {
            if (resAddress.Status) {
                data!.tax_address = (resAddress.Data.data)
            }
        })
    }

    const getDataAddress = () => {
        let filter = {
            lead_id: data?.order!.lead_id ? data?.order!.lead_id : undefined,
            customer_id: data?.order!.customer_id ? data?.order!.customer_id : undefined
        }
        ContactAPI.listAddress(filter).then(resAddress => {
            if (resAddress.Status) {
                data!.shipping_address = resAddress.Data.data
            }
        })
    }

    React.useEffect(() => {
        if (data.order?.sales_order_items) {
            data.product_list = data.order.sales_order_items.map((item, index) => {
                let x = new ProductInContractModel();
                x.id = item.id;
                x.name = item.name;
                x.image_ids = item.image_ids;
                x.barcode = item.barcode;
                x.sku = item.sku;
                x.counting_units = item.counting_units;
                x.taxes = [];

                if (item.taxes && item.taxes.length > 0) {
                    x.taxes = item.taxes.map(tax => ({
                        name: tax.name,
                        id: tax.id,
                        rate: tax.rate
                    }));
                }
                x.discount = +item.discount!;

                x.expected_quantity = item.quantity!.map(q => {
                    let qty = new IQuantityCompound();
                    qty.price = q.price;
                    qty.quantity = q.qty_ordered;
                    qty.value_total = q.price! * q.qty_ordered!;
                    qty.unit = {
                        name: q.counting_unit_name,
                        id: q.counting_unit_id
                    };
                    return qty;
                });

                return x;
            });
            data.discount_order = +data.order.discount_amount!;
        }

    }, [data.order?.sales_order_items])

    const onCheck = () => {
        let isCheck = true
        data.product_list?.forEach(product => {
            product.errorMinLength = undefined
            if (product.expected_quantity.length == 0) {
                isCheck = false
                product.errorMinLength = "error_unit_compound"
            }
            product.expected_quantity.forEach(item => {
                item.error_price_min = undefined
                item.error_qty_min = undefined
                if (item.price == 0) {
                    isCheck = false
                    item.error_price_min = "error_price_min"
                }
                if (item.quantity == 0) {
                    isCheck = false
                    item.error_qty_min = "error_qty_min"
                }
            })
        })

        return isCheck;
    }

    const onRefresh = () => {
        getDetail()
        getContract()
    }

    const onUpdateTaxShippingAddress = async () => {
        let params: any = {
            tax_address_id: data?.order!.tax_address?.id,
        }

        let res = await OrderAPI.updateOrder(data.order!.id, params);
        if (res.Status) {
            getDetail();
        };
        return res;
    }

    const onUpdateShippingAddress = async () => {
        let params: any = {
            shipping_address: {
                id: data?.order!.shipping_address!.id,
                name: data?.order!.shipping_address!.name,
                phone_number: data?.order!.shipping_address!.phone_number,
                province: data?.order!.shipping_address!.province,
                province_gso_id: data?.order!.shipping_address!.province_gso_id,
                district: data?.order!.shipping_address!.district,
                district_gso_id: data?.order!.shipping_address!.district_gso_id,
                ward: data?.order!.shipping_address!.ward,
                ward_gso_id: data?.order!.shipping_address!.ward_gso_id,
                address: data?.order!.shipping_address!.address,
            }
        }

        let res = await OrderAPI.updateOrder(data.order!.id, params);
        if (res.Status) {
            getDetail();
        };
        return res;
    }

    const onAddContractToOrder = async () => {
        let params = {
            contract_ids: [] as any
        }
        if (data.data_contracts && data.data_contracts?.length > 0) {
            params.contract_ids = data!.data_contracts!.map(x => x.id)
        } else {
            params.contract_ids = []
        }
        let res = await OrderAPI.updateOrder(data.order!.id, params);
        if (res.Status) {
            getContract()
        };
        return res;
    }

    const updateProduct = async (): Promise<ResponseUseCase<any>> => {
        if (!onCheck()) return { status: false };
        let ucValid = validatePayment();
        if (!ucValid.status) return ucValid;

        let uc: ResponseUseCase<any> = {
            status: false,
            message: "",
            data: null,
        }

        try {
            let params = {
                sales_order_items: data.product_list!.map(product => {
                    return {
                        id: product.id,
                        quantity: product.expected_quantity.map(q => {
                            return {
                                counting_unit_id: q.unit!.id,
                                counting_unit_name: q.unit!.name,
                                price: q.price,
                                qty_ordered: q.quantity,
                                real_price: q.price,
                            }
                        }),
                        taxes: product.taxes.map(x => {
                            let p = {
                                id: x.id,
                                name: x.name,
                                rate: x.rate
                            }
                            return p
                        }),
                        discount: product.discount
                    }
                }),
                payment_plans: {},
                discount_amount: data.discount_order,
            }
            let deposit: any = undefined;
            if (data!.option_deposit?.is_deposit) {
                deposit = {
                    amount: data.option_deposit.deposit_money,
                    pay_date: moment(data.option_deposit.deposit_money_option.day).format('YYYY-MM-DD'),
                    return_type: data!.option_deposit.back_deposit.type,
                    pay_type: data!.option_deposit.deposit_money_option.type,
                    return_date: moment(data!.option_deposit.back_deposit.day).format('YYYY-MM-DD'),
                }
            }

            let times = data!.option_deposit?.data_deposit.map((item) => {
                return {
                    amount: item.price,
                    pay_date: moment(item.day).format('YYYY-MM-DD'),
                }
            })

            if (ORDER_PAY_TYPE.PAYOFF === data!.option_payment) {
                times = [{
                    amount: data?.totalProductPayment || 0,
                    pay_date: moment(data!.option_deposit?.option_one_deposit.day).format('YYYY-MM-DD'),
                }]
            }

            // if (data.stateAction!.option_payment !== ORDER_PAY_TYPE.NO_PAY)
            params.payment_plans = {
                deposit: deposit,
                times: times
            }

            let res = await OrderAPI.updateOrder(data.order!.id, params);
            if (res.Status) {
                uc.status = true;
                getDetail()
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

    const validatePayment = (): ResponseUseCase<any> => {
        let uc: ResponseUseCase<any> = {
            status: false,
            message: "",
            data: null,
        }

        if (data!.option_payment === ORDER_PAY_TYPE.PAYOFF && !data.option_payoff?.type) {
            uc.message = "error_select_day_payment";
            return uc;
        }
        if (data!.option_payment !== ORDER_PAY_TYPE.NO_PAY && data!.option_deposit?.is_deposit && data!.option_deposit?.deposit_money_option.type === OPTION_TIME_PAYMENT_DEPOSIT.DAY && !data!.option_deposit?.deposit_money_option.day) {
            uc.message = "error_select_day_deposit";
            return uc;
        }

        if (data!.option_payment !== ORDER_PAY_TYPE.NO_PAY && data!.option_deposit?.is_deposit && data!.option_deposit?.back_deposit.type === OPTION_BACKDEPOSIT.DAY && !data!.option_deposit?.back_deposit.day) {
            uc.message = "error_select_day_back_deposit";
            return uc;
        }

        if (data!.option_payment === ORDER_PAY_TYPE.PAYOFF && !data!.option_deposit?.option_one_deposit.type) {
            uc.message = "error_time_payment_plan";
            return uc;
        }

        if (data!.option_payment !== ORDER_PAY_TYPE.NO_PAY && data!.option_deposit?.option_one_deposit.type === OPTION_PAYMENT_ONE_DEPOSIT_TYPE.DAY && !data!.option_deposit?.option_one_deposit.day) {
            uc.message = "error_day_payment_plan";
            return uc;
        }

        if (data!.option_deposit?.is_deposit) {
            if (!data!.option_deposit.deposit_money_option.type) {
                uc.message = "error_deposit_pay";
                return uc;
            }
            if (!data!.option_deposit.back_deposit.type) {
                uc.message = "error_select_day_back_deposit";
                return uc;
            }
        }

        if (data!.option_payment === ORDER_PAY_TYPE.MULTIPLE) {
            if (data!.option_deposit?.is_deposit && (!data!.option_deposit!.deposit_money || data!.option_deposit!.deposit_money === 0)) {
                uc.message = "error_deposit_money";
                return uc;
            }
        }
        let totalAmountDeposit = 0;
        if (data!.option_payment === ORDER_PAY_TYPE.MULTIPLE) {
            if (data!.option_deposit!.data_deposit.find(x => x.price === 0)) {
                uc.message = "error_money_paymen_plan";
                return uc;

            }
            if (data!.option_deposit?.is_deposit && data!.option_deposit.back_deposit.type === OPTION_BACKDEPOSIT.END) {
                data!.option_deposit!.data_deposit.forEach((element, i) => {
                    totalAmountDeposit += Number(element.price)
                });
            } else {
                data!.option_deposit!.data_deposit.forEach((element, i) => {
                    totalAmountDeposit += Number(element.price)
                });
            }

            if (data.totalProductPayment !== totalAmountDeposit) {
                uc.message = "error_total_payment_money";
                return uc;
            }
        }
        if (data!.option_deposit?.is_deposit &&
            data!.option_payment === ORDER_PAY_TYPE.PAYOFF &&
            data!.option_deposit?.option_one_deposit.type === OPTION_PAYMENT_ONE_DEPOSIT_TYPE.NOW &&
            data!.option_deposit?.deposit_money_option.type === OPTION_TIME_PAYMENT_DEPOSIT.NOW &&
            data!.option_deposit?.back_deposit.type === OPTION_BACKDEPOSIT.END) {
            uc.message = "error_pay_back_deposit";
            return uc;
        }
        uc.status = true;
        console.log(uc, "uc.");

        return uc;
    }
    const onRequestApprove = async () => {
        let res = await OrderAPI.requestApproveOrder({ order_id: data.order!.id });
        if (res.Status) {
            onRefresh()
        }
        return res;
    }
    const onCancleApprove = async () => {
        let res = await OrderAPI.cancleApproveOrder({ order_id: data.order!.id });
        if (res.Status) {
            onRefresh()
        }
        return res;
    }
    const onRejectApprove = async () => {
        let res = await OrderAPI.rejectApproveOrder({ order_id: data.order!.id });
        if (res.Status) {
            onRefresh()
        }
        return res;
    }
    const onAcceptApprove = async () => {
        let res = await OrderAPI.acceptApproveOrder({ order_id: data.order!.id });
        if (res.Status) {
            onRefresh()
        }
        return res;
    }

    const cancelOrder = async (): Promise<ResponseUseCase<any>> => {
        let uc: ResponseUseCase<any> = {
            status: false,
            message: '',
        }
        let res = await OrderAPI.cancelOrder(id);
        if (res.Status) {
            uc.status = true;
            uc.message = "cancel_order_success";
            onRefresh();
            return uc;
        } else {
            uc.message = res.Message;
            return uc;
        }
    }

    const getApproversOrder = async (): Promise<ResponseUseCase<any>> => {
        let uc: ResponseUseCase<any> = {
            status: false,
            message: '',
            data: []
        }
        let res = await AddvanceSettingAPI.getApproveRole();
        if (res.Status) {
            uc.status = true;
            uc.message = res.Message;
            uc.data = res.Data.data;
            return uc;
        } else {
            uc.message = res.Message;
            return uc;
        }
    }

    return <DetailOrderContext.Provider value={{
        ...context,
        data,
        dataV3,
        onRefresh,
        createAddress,
        addMutipleIncomePlan,
        updateAddress,
        createTaxAddress,
        updateTaxAddress,
        onUpdateTaxShippingAddress,
        onUpdateShippingAddress,
        onAddContractToOrder,
        addMutipleIncomePlanV3,
        updateProduct,
        onRequestApprove,
        onCancleApprove,
        onRejectApprove,
        onAcceptApprove,
        onRefreshPayment,
        getDataTaxAddress,
        cancelOrder,
        getDataAddress,
        getApproversOrder

    }}>

        {children}
    </DetailOrderContext.Provider>
}



