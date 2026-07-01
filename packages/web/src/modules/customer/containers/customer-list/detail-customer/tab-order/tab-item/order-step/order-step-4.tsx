import { mdiRadioboxBlank, mdiRadioboxMarked } from "@mdi/js";
import { Icon } from "@mdi/react";
import classNames from "classnames";
import { useCustomerCretateOrderProductContext } from "core-modules";
import { AccountingAPI, OPTION_BACKDEPOSIT, ORDER_PAY_TYPE } from "core-server";
import { useCoreStores } from "core-store";
import { observer } from "mobx-react";
import moment from "moment";
import { useEffect, useMemo } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { ItemBillInPayment } from "./step-4/item-bill-payment";

export const OrderStep4 = observer(() => {
    const { cacheStore } = useCoreStores();
    const [t, i18n, ready] = useTranslation("order", { keyPrefix: 'create_order' });
    const { data } = useCustomerCretateOrderProductContext();
    useEffect(() => {
        if (cacheStore.listPaymentMethods.length > 0) {
            data!.payment_method_id = cacheStore.listPaymentMethods[0].id;
            data!.paymentMethod = cacheStore.listPaymentMethods[0].name;
            if (cacheStore.listPaymentMethods[0].money_accounts.length > 0) {
                data!.money_account_id = cacheStore.listPaymentMethods[0].money_accounts[0].id
            }
        }
    }, [])

    useMemo(async () => {
        const res = await AccountingAPI.listIncomePlan({ order_id: data?.orderResponse.id })
        if (res.Status) {
            let dataNew = res.Data.data.sort((a, b) => { return moment(a.payment_duedate).valueOf() - moment(b.payment_duedate).valueOf() })
            data!.inComePlanes = dataNew;
        }

    }, [data?.orderResponse.id])
    const onSelectPaymentMethod = (item) => {
        if (data?.payment_method_id !== item.id) {
            data!.money_account_id = undefined
            if (item.money_accounts.length > 0) {
                data!.money_account_id = item.money_accounts[0].id;
            }
        }
        data!.payment_method_id = item.id;
        data!.paymentMethod = item.name;

    }

    // let hideSelectPayment = false;
    // if (data?.option_payment === ORDER_PAY_TYPE.NO_PAY) {
    //     hideSelectPayment = true;
    // }
    // if (data?.option_payment === ORDER_PAY_TYPE.MULTIPLE) {
    //     let listCheckShow = data?.option_deposit?.data_deposit.filter(x => moment(x.day).format('DDMMYYYY') === moment().format('DDMMYYYY'))
    //     if (data?.option_deposit?.is_deposit
    //         && moment(data?.option_deposit?.deposit_money_option.day).format('DDMMYYYY') !== moment().format('DDMMYYYY')
    //         && listCheckShow?.length === 0
    //     ) {
    //         hideSelectPayment = true;
    //     }
    //     if (!data?.option_deposit?.is_deposit && listCheckShow?.length === 0) {
    //         hideSelectPayment = true;
    //     }
    // }
    // if (data?.option_payment === ORDER_PAY_TYPE.PAYOFF) {
    //     let listCheckWithDeposit = data?.option_deposit?.data_deposit.filter(x => moment(x.day).format('DDMMYYYY') === moment(data?.option_deposit?.deposit_money_option.day).format('DDMMYYYY'))
    //     if (data?.option_deposit?.is_deposit && listCheckWithDeposit && listCheckWithDeposit?.length === 0 && moment(data?.option_deposit?.deposit_money_option.day).format('DDMMYYYY') !== moment().format('DDMMYYYY')) {
    //         hideSelectPayment = true;
    //     }
    // }
    // let listCheckShow = data?.option_deposit?.data_deposit.filter(x => moment(x.day).format('DDMMYYYY') === moment().format('DDMMYYYY'))
    // if (listCheckShow?.length === 0) {
    //     hideSelectPayment = true;
    // }

    return <div className="w-full min-h-[300px] h-full border-t ">
        <div className="px-3 py-2">
            <div className="flex flex-row">
                <span className="text-gray-700">{t("order_code")}: </span>
                <span className="text-lg font-medium">{data?.orderResponse?.code}</span>
            </div>
            <span className="text-green-400">{t("order_success")}</span>
        </div>
        <div className="px-3 py-2">
            <div>
                {data?.option_payment === ORDER_PAY_TYPE.NO_PAY ?
                    <span>{t("order_not_pay")}</span>
                    :
                    <span className="font-medium">{t("payments")}</span>
                }
                {data?.inComePlanes && data.inComePlanes.map((item, index) =>
                    <ItemBillInPayment item={item} key={index} is_select={true} />
                )}
                {data?.option_deposit?.is_deposit && data?.option_deposit.back_deposit.type === OPTION_BACKDEPOSIT.END &&
                    <span>{t('back_deposit_right_on_plan')}</span>
                }

                {data?.option_deposit?.is_deposit && data?.option_deposit.back_deposit.type === OPTION_BACKDEPOSIT.DAY &&
                    <span>{t("back_deposit_with_day")} {moment(data.option_deposit.back_deposit.day).format('DD/MM/YYYY')}</span>
                }

                {!data?.hideSelectPayment &&
                    <div>
                        <div className="flex flex-col">
                            <span className="font-medium">{t("payment_option")}:</span>
                            <span className="italic text-xs">({t("select_payment_option")})</span>
                        </div>
                        {cacheStore.listPaymentMethods.map((item, index) =>
                            <div key={index} className="flex flex-col">
                                <button
                                    className="flex flex-row items-center"
                                    onClick={(e) => {
                                        onSelectPaymentMethod(item)
                                        e.stopPropagation()
                                    }}>
                                    <Icon path={data?.payment_method_id === item.id ? mdiRadioboxMarked : mdiRadioboxBlank}
                                        size={"14px"}
                                        color={data?.payment_method_id === item.id ? Colors.blue[700] : Colors.gray[400]}
                                        style={{ marginRight: 8 }} />
                                    <span>{item.name}</span>
                                </button>
                                {data?.payment_method_id === item.id && item.money_accounts && item.money_accounts.length > 0 &&
                                    <div>
                                        {item.money_accounts.map((money, j) =>
                                            <button key={j}
                                                className={classNames("flex flex-row space-x-2 w-full p-2 items-center justify-start",
                                                    { "bg-blue-50": data?.money_account_id === money.id }
                                                )}
                                                onClick={(e) => {
                                                    data!.money_account_id = money.id;
                                                    e.stopPropagation();
                                                }}
                                            >
                                                <img className="w-[82px] h-[32px] object-contain"
                                                    src={money?.bank_logo ? money?.bank_logo : "/images/icons-new/icon-bank.png"} />
                                                <div className="flex flex-col items-start">
                                                    <span className="font-medium">{money.owner} <span className="text-xs">({money.account_type.text})</span></span>
                                                    <span>{money.number} - {money.bank_name}</span>
                                                </div>
                                            </button>
                                        )}
                                    </div>
                                }
                            </div>
                        )}
                    </div>
                }
            </div>
        </div>
    </div >
})