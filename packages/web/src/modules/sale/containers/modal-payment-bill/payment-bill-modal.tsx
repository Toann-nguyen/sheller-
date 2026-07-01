import { mdiRadioboxBlank, mdiRadioboxMarked } from "@mdi/js";
import { Icon } from "@mdi/react";
import { Modal } from "antd";
import classNames from "classnames";
import { CURRENCY_MONEY } from "core-assets";
import { currencyFormat, currencyFormatToInt } from "core-common";
import { TypeCreateBill } from "core-model";
import { CreateBillProvider, PaymentSingleBillUseCase, useSaleOrderDetailContext } from "core-modules";
import { IBill, IOrder, OrderAPI } from "core-server";
import { useCoreStores } from "core-store";
import { observer } from "mobx-react";
import moment from "moment";
import { forwardRef, useCallback, useEffect, useImperativeHandle, useState } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { hideLoading, showLoading } from "web-common";
import { ButtonBase, DatePickerAnt, IconBase, RadioGroup, Toast } from "web-components";
import { ItemBillInPayment } from "../care-contact/create-orders/order-step/step-4/item-bill-payment";
import "./payment-bill-modal.css";
interface IProps {
    bill?: IBill
    refresh?: () => void
}

export const PaymentBillModal = observer(forwardRef(({ bill, refresh }: IProps, ref) => {
    const [t] = useTranslation('payment', { keyPrefix: "bill_detail" })
    const [isOpen, setOpen] = useState<boolean>(false);
    const { onRefresh } = useSaleOrderDetailContext();
    const [orderDetail, setOrderDetail] = useState<IOrder>();
    const [paymentAmount, setPaymentAmount] = useState(0);
    let [paymentMethod, setPaymentMethod] = useState<any>();
    let [money_account_id, setAccountMoneyId] = useState<any>();
    let [optionProcessDue, setOptionProcess] = useState<"create_bill" | "process_last">();
    let [errorAmount, setErrorAmount] = useState<string>();
    let [errorOption, setErrorOption] = useState<string>();
    const [provider] = useState<CreateBillProvider>(new CreateBillProvider())
    const { cacheStore } = useCoreStores();
    const close = useCallback(() => {
        setOpen(false)
    }, [])

    const open = useCallback(() => {
        if (cacheStore.listPaymentMethods.length > 0) {
            setPaymentMethod(cacheStore.listPaymentMethods[0])
            if (cacheStore.listPaymentMethods[0].money_accounts.length > 0) {
                setAccountMoneyId(cacheStore.listPaymentMethods[0].money_accounts[0].id)
            }
        }
        OrderAPI.detailOrders(bill?.order_id).then((res) => {
            setOrderDetail(res.Data.data)
        })
        setOptionProcess(undefined)
        setOpen(true)
    }, [])

    useImperativeHandle(ref, () => ({
        close,
        open
    }))

    const onValidate = () => {
        setErrorAmount(undefined);
        if (paymentAmount === 0) {
            setErrorAmount("error_payment_amount");
            return false;
        }
        if (!optionProcessDue && bill?.amount! - paymentAmount > 0) {
            setErrorOption("error_option_process");
            return false;
        }
        return true;
    }

    const onSubmit = async () => {
        try {
            if (!onValidate()) {
                return;
            }
            showLoading();
            let uc = new PaymentSingleBillUseCase(bill!, paymentMethod, money_account_id, paymentAmount);
            let resPayment = await uc.process();
            if (resPayment.Status) {
                let item = resPayment.Data.data;
                bill!.status = item.status;
                bill!.payment_date = item.payment_date;
                bill!.payment_date_by_acc = item.payment_date_by_acc;
                bill!.real_amount = item.real_amount;
                bill!.status_title = item.status_title;
                bill!.confirmation_status_title = item.confirmation_status_title;
                bill!.amount = item.amount;
                refresh && refresh();
            }
            hideLoading();
            if (optionProcessDue === "create_bill" && bill?.amount! - paymentAmount > 0) {
                provider.type = TypeCreateBill.SINGLE;
                let res = await provider.onSubmit();
            }
            Toast(t("payment_success"), "success")
            close();
            onRefresh();
        } catch (e) {
            hideLoading();
        }
    }

    const onSelectPaymentMethod = (item) => {
        setPaymentMethod(item);
        if (item.id !== paymentMethod?.id) {
            setAccountMoneyId(undefined);
            if (item.money_accounts.length > 0) {
                setAccountMoneyId(item.money_accounts[0].id)
            }
        }
    }

    const onChangeAmount = (value) => {
        if (isNaN(currencyFormatToInt(value))) {
            setPaymentAmount(0)
            return;
        }
        if (currencyFormatToInt(value) <= bill!.amount)
            setPaymentAmount(currencyFormatToInt(value))
        else {
            setPaymentAmount(bill!.amount)
        }

    }

    const onSelectOptionProcess = (type) => {
        setOptionProcess(type);
        if (type === "create_bill") {
            provider.orderDetail = orderDetail;
            buildBill();
        }
    }

    useEffect(() => {
        buildBill();
    }, [paymentAmount])

    const buildBill = () => {
        provider.bill = {
            amount: bill?.amount! - paymentAmount,
            payment_date: moment().valueOf(),
            note: `${t('content_bill')} ${bill?.code}`
        }
    }

    const renderCreateNewBill = () => {
        return <div className="flex flex-col w-full bg-blue-50 p-3">
            <span>{t("amount_pay")}: {currencyFormat(provider.bill.amount)} {CURRENCY_MONEY.VND}</span>
            <div className="flex flex-row space-x-2">
                <span>{t("payment_date")}: </span>
                <DatePickerAnt format={"DD/MM/YYYY"}
                    onChange={(value) => provider.bill.payment_date = value?.valueOf()}
                    value={moment(provider.bill.payment_date)}
                />
            </div>
            <span>{t("content")}: </span>
            <textarea
                className="border p-2 focus:outline-none focus:ring-2 
            focus:ring-transparent "
                placeholder=""
                value={provider.bill.note}
                onChange={(e) => provider.bill.note = e.target.value}
            />
        </div>
    }

    return <Modal open={isOpen}
        footer={null}
        className="ant-bill-detail"
        closable={false}
    >

        <div>
            <div className="flex flex-row justify-between p-4 border-b">
                <span className="text-llg text-black font-medium">{t("title")}: #{bill?.code}</span>
                <button onClick={close}>
                    <IconBase icon="close-outline" size={"16px"} />
                </button>
            </div>
            <div className="p-4 flex flex-col max-h-[500px] overflow-y-auto">
                <div className="flex flex-col">
                    <div className="space-x-1">
                        <span>{t("order")}: </span>
                        <button>
                            <span className="font-medium">{orderDetail?.code}</span>
                        </button>
                        <span className="text-blue-600">({orderDetail?.payment_status_title})</span>
                    </div>
                    <span>{t("total_order")}: <span className="font-medium">{currencyFormat(orderDetail?.value_total)} {CURRENCY_MONEY.VND}</span></span>
                </div>
                <div className="mt-4 space-x-2">
                    <span className="font-medium">{t("bills")}</span>
                    <ItemBillInPayment item={bill} is_not_opacity />
                </div>
                <div className="flex flex-row justify-end py-2">
                    <div className="flex flex-col">
                        <div className="flex flex-row justify-between w-[300px]">
                            <span>{t('payment_mount')}</span>
                            <div className="flex flex-row space-x-1">
                                <input
                                    value={currencyFormat(paymentAmount)}
                                    onChange={(e) => onChangeAmount(e.target.value)}
                                    className={`focus:outline-none bg-transparent focus:ring-2 focus:ring-transparent w-28 hover:none border-b text-right`}
                                />
                                <span>{CURRENCY_MONEY.VND}</span>
                            </div>
                        </div>
                        {errorAmount &&
                            <div className="text-right">
                                <span className="text-red-400">{errorAmount}</span>
                            </div>
                        }
                        <div className="flex flex-row justify-between w-[300px]">
                            <span>{t('amount_due')}</span>
                            <div className="flex flex-row space-x-1">
                                <span>{currencyFormat(bill?.amount! - paymentAmount)}</span>
                                <span>{CURRENCY_MONEY.VND}</span>
                            </div>
                        </div>
                    </div>
                </div>
                {bill?.amount! - paymentAmount > 0 &&
                    <div>
                        <span className="font-medium">{t('process_debit')}</span>
                        <RadioGroup
                            vertical
                            value={optionProcessDue}
                            data={[
                                {
                                    value: "create_bill",
                                    label: t("create_bill"),
                                    children: renderCreateNewBill()
                                },
                                {
                                    value: "process_last",
                                    label: t("process_last")
                                }
                            ]}
                            onChange={onSelectOptionProcess}
                        />
                        {errorOption &&
                            <div>
                                <span className="text-red-400">{t(errorOption)}</span>
                            </div>
                        }
                    </div>
                }
                <div>
                    <span className="font-medium">{t('payment_option')}</span>

                    {cacheStore.listPaymentMethods.map((item, index) =>
                        <div key={index} className="flex flex-col">
                            <button
                                className="flex flex-row items-center"
                                onClick={(e) => {
                                    onSelectPaymentMethod(item)
                                    e.stopPropagation()
                                }}>
                                <Icon path={paymentMethod?.id === item.id ? mdiRadioboxMarked : mdiRadioboxBlank}
                                    size={"14px"}
                                    color={paymentMethod?.id === item.id ? Colors.blue[700] : Colors.gray[400]}
                                    style={{ marginRight: 8 }} />
                                <span>{item.name}</span>
                            </button>
                            {paymentMethod?.id === item.id && item.money_accounts && item.money_accounts.length > 0 &&
                                <div>
                                    {item.money_accounts.map((money, j) =>
                                        <button key={j}
                                            className={classNames("flex flex-row space-x-2 w-full p-2 items-center justify-start",
                                                { "bg-blue-50": money_account_id === money.id }
                                            )}
                                            onClick={(e) => {
                                                setAccountMoneyId(money.id)
                                                e.stopPropagation();
                                            }}
                                        >
                                            <img className="w-8 h-8"
                                                src={"/images/icons-new/icon-bank.png"} />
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
            </div>

            <div className="flex flex-row justify-between p-3 border-t">
                <div />
                <div className="flex flex-row space-x-3 items-center">
                    <ButtonBase label={t("cancel")!} onClick={() => close()} size="xs" template="ActionBase" />
                    {/* <ButtonBase label={t("reject")!} onClick={onReject} size="xs" template="ActionOrangeOutline" /> */}
                    <ButtonBase label={t("payment")!} size="xs" template="ActionBlue"
                        onClick={onSubmit}
                    />
                </div>
            </div>
        </div>
    </Modal >
}))

