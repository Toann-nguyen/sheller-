import { observer } from "mobx-react";
import moment from "moment";
import React, { useContext, useEffect, useState } from "react";
import { ContactAPI, IOrder, OPTION_BACKDEPOSIT, OPTION_PAYMENT_ONE_DEPOSIT_TYPE, OPTION_TIME_PAYMENT_DEPOSIT, ORDER_PAY_TYPE, OrderAPI } from "../../../based/servers";
import { AddressModel, OrderCreateBillData, ProductOrderModel, ResponseUseCase, TaxAddressModel } from "../../../models";
import { useContactDetailContext } from "./ContactDetailProvider";


export type OrderCreaetBillContextType = {
    products: ProductOrderModel[];
    setProductsOrder: (value: ProductOrderModel[]) => void;
    data?: OrderCreateBillData;
    caculatorDiscount: () => void;
    shipping_address?: AddressModel[];
    tax_address?: TaxAddressModel[];
    onConfirmOrder: () => Promise<ResponseUseCase<any>>;
}

export const OrderCreateBillContext = React.createContext<OrderCreaetBillContextType>({
    products: [],
    setProductsOrder: (value) => { },
    data: undefined,
    caculatorDiscount: () => { },
    shipping_address: [],
    tax_address: [],
    onConfirmOrder: () => new Promise(() => { }),
});

export function useOrderCretateBillContext(): OrderCreaetBillContextType {
    return useContext(OrderCreateBillContext)
}

interface IProps {
    children: React.ReactNode;
    order?: IOrder;
}
export const OrderCreateBillProvider = observer(({ children, order }: IProps) => {
    const value = useProviderContext(order)
    return <OrderCreateBillContext.Provider value={value}>{children}</OrderCreateBillContext.Provider>
})

function useProviderContext(order?: IOrder): OrderCreaetBillContextType {
    const { detail } = useContactDetailContext();
    let [stateAction, setStateAction] = useState<OrderCreateBillData>(new OrderCreateBillData())
    const [shipping_address, setAddress] = useState<AddressModel[]>([]);
    const [tax_address, setTaxAddress] = useState<TaxAddressModel[]>([]);

    useEffect(() => {
        if (detail) {
            getDataTaxAddress();
        }
    }, [detail?.id])

    useEffect(() => {
        stateAction.orderDetail = order;
    }, [order])

    const getDataTaxAddress = () => {
        ContactAPI.listTaxAddress({ lead_id: detail?.id }).then(resAddress => {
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

    const onSubmit = async () => {
        let params: any = {
            order: {
                pay_type: stateAction.option_payment,
                tax_address_id: stateAction.tax_address?.id
            },
        }

        let deposit: any = undefined;
        if (stateAction.option_deposit?.is_deposit) {
            deposit = {
                amount: stateAction.option_deposit.deposit_money,
                pay_date: moment(stateAction.option_deposit.deposit_money_option.day).format('YYYY-MM-DD'),
                return_type: stateAction.option_deposit.back_deposit.type,
                pay_type: stateAction.option_deposit.deposit_money_option.type,
                return_date: moment(stateAction.option_deposit.back_deposit.day).format('YYYY-MM-DD'),
            }
        }

        let times = stateAction.option_deposit?.data_deposit.map((item) => {
            return {
                amount: item.price,
                pay_date: moment(item.day).format('YYYY-MM-DD'),
            }
        })

        if (ORDER_PAY_TYPE.PAYOFF === stateAction.option_payment) {
            times = [{
                amount: stateAction.total_payment_price || 0,
                pay_date: moment(stateAction.option_deposit?.option_one_deposit.day).format('YYYY-MM-DD'),
            }]
        }


        params.payment_plans = {
            deposit: deposit,
            times: times
        }
        let uc: ResponseUseCase<any> = {
            status: false,
            message: "",
            data: null,
        }

        const res = await OrderAPI.updateOrderCreateBills(stateAction?.orderDetail?.id, params)
        if (res.Status) {
            uc.status = true;
            return uc;
        } else {
            uc.message = res.Message;
            return uc
        }
    }

    const onConfirmOrder = async (): Promise<ResponseUseCase<any>> => {
        let ucValid = validateStep3();
        if (!ucValid.status) return ucValid;
        let res = await onSubmit()
        return res;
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
        setProductsOrder,
        data: stateAction,
        caculatorDiscount,
        shipping_address,
        tax_address,
        onConfirmOrder,
    };
}