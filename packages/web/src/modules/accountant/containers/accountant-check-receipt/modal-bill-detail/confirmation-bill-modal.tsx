import { Modal, Tooltip } from "antd";
import { CURRENCY_MONEY } from "core-assets";
import { GroupCodeKey, PermissionShortKey, checkPermission, currencyFormat, currencyFormatToInt } from "core-common";
import { AccountantConfirmBillModel, CONFIRMATION_STATUS, IBill, IOrder, OrderAPI } from "core-server";
import { observer } from "mobx-react";
import { forwardRef, useCallback, useImperativeHandle, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { ButtonBase, CheckBox, DatePickerAnt, IconBase, RadioGroup, Toast } from "web-components";
// import { PaymentBillModal } from "../modal-payment-bill/payment-bill-modal";
import { useCoreStores } from "core-store";
import moment from "moment";
import { hideLoading, showLoading } from "web-common";
import "./confirmation-bill-modal.css";
const { confirm } = Modal;
interface IProps {
    bill?: IBill;
    update: () => void;
}

export const ConfirmationBillModal = observer(forwardRef(({ bill, update }: IProps, ref) => {
    const [t] = useTranslation('payment', { keyPrefix: "confirmation_bill" })
    const [isOpen, setOpen] = useState<boolean>(false);
    const { cacheStore } = useCoreStores()
    const [orderDetail, setOrderDetail] = useState<IOrder>();
    const [statusConfirm, setStatusConfirm] = useState<CONFIRMATION_STATUS>(CONFIRMATION_STATUS.CONFIRMATION_STATUS_DONE);
    const [amount, setAmount] = useState<number>(0);
    const [note, setNote] = useState<string>();
    const [check, setCheck] = useState(true);
    const [paymentDate, setPaymentDate] = useState<moment.Moment>(moment());
    const componentRef = useRef<any>();
    const close = useCallback(() => {
        setOpen(false)
    }, [])

    const open = useCallback(async () => {
        OrderAPI.detailOrders(bill?.order_id).then((res) => {
            setOrderDetail(res.Data.data)
        })
        setAmount(bill?.amount || 0)
        setOpen(true)
        setNote(undefined);
        setPaymentDate(moment());
        setStatusConfirm(CONFIRMATION_STATUS.CONFIRMATION_STATUS_DONE);
    }, [])

    useImperativeHandle(ref, () => ({
        close,
        open
    }))


    const onSubmit = async () => {
        confirm({
            title: t("confirm"),
            content: t('confirm_bill'),
            onOk() {
                onConfirm();
            },
            onCancel() {
                console.log('Cancel');
            },
        });
    }

    const onConfirm = async () => {
        try {
            if (!check && statusConfirm === CONFIRMATION_STATUS.CONFIRMATION_STATUS_DONE) {
                Toast(t("please_check"), "warning");
                return;
            }
            showLoading();
            let param: AccountantConfirmBillModel = {
                confirmation_status: statusConfirm,
                real_amount_by_acc: Number(amount),
                real_payment_date: paymentDate.format('YYYY/MM/DD'),
                payment_date_by_acc: moment().format('YYYY/MM/DD'),
                reason: note,
            }
            let res = await OrderAPI.accountantConfirmBill(bill?.id!, param);
            if (res.Status) {
                Toast(t("confirmation_success"), "success");
                close();
                bill!.real_amount_by_acc = res.Data.data.real_amount_by_acc;
                bill!.confirmation_status = res.Data.data.confirmation_status;
                bill!.confirmation_status_title = res.Data.data.confirmation_status_title;
                bill!.real_payment_date = res.Data.data.real_payment_date;
                bill!.reason = res.Data.data.reason;
                update();
            } else {
                Toast(res.Message, 'error');
            }
        } catch (e) {

        } finally {
            hideLoading();
        }

    }

    const onChangeAmount = (value) => {
        let newValue = value.length === 0 ? 0 : value;
        setAmount(currencyFormatToInt(newValue))
    }

    let paymentMethod = cacheStore.listPaymentMethods.find(x => x.id === bill?.payment_method?.id)
    let accountMoney: any = undefined;
    if (paymentMethod && paymentMethod?.money_accounts) {
        accountMoney = paymentMethod?.money_accounts.find(x => x.id === bill?.money_account?.id);
    }

    let dataConfirm = [
        { label: t("done"), value: CONFIRMATION_STATUS.CONFIRMATION_STATUS_DONE },
        { label: t("confirm_faild"), value: CONFIRMATION_STATUS.CONFIRMATION_STATUS_FAILED },
        { label: t("confirm_payment"), value: CONFIRMATION_STATUS.CONFIRMATION_STATUS_NEED_CHECK },
    ]

    return <Modal open={isOpen}
        footer={null}
        className="confirmation-bill-modal"
        closable={false}
    >
        <div className="">
            <div className="flex flex-row justify-between p-4 border-b">
                <span className="text-llg text-black font-medium">{t("title")} {bill?.code}</span>
                <div className="space-x-4">
                    <button onClick={close}>
                        <IconBase icon="close-outline" size={"16px"} />
                    </button>
                </div>
            </div>
            <div className="flex flex-col h-[400px] overflow-y-auto p-4" ref={componentRef}>
                <div className="w-full max-h-[94px] bg-blue-50 p-3 flex flex-row justify-between mb-4">
                    <div className="flex flex-col">
                        <span className="font-medium">{t("order")}: #{bill?.order?.code}</span>
                        {orderDetail?.buyer_name &&
                            <div className="flex flex-row space-x-1 items-center">
                                <IconBase icon="profile-outline" size={12} />
                                <span className="text-xs font-medium">{orderDetail?.buyer_name}</span>
                                <span>{orderDetail.buyer_phone_number}</span>
                                <span>{orderDetail.buyer_address}</span>
                            </div>
                        }
                    </div>
                    <Tooltip title={`${t("total_value_order")}: ${currencyFormat(orderDetail?.value_total)} ${CURRENCY_MONEY.VND}`}>
                        <span className="text-lg font-medium">{currencyFormat(orderDetail?.value_total)} {CURRENCY_MONEY.VND}</span>
                    </Tooltip>
                </div>
                <div className="flex flex-row h-full">
                    <div className="w-full space-y-2">
                        <div className="flex flex-row items-center space-x-2">
                            <span className="w-2/3 text-right">{t("amount_pay")}:</span>
                            <span>{currencyFormat(Number(bill?.amount))}</span>
                        </div>
                        <div className="flex flex-row items-center space-x-2">
                            <span className="w-2/3 text-right">{t("real_amount")}:</span>
                            <span>{currencyFormat(Number(bill?.real_amount))}</span>
                        </div>
                        <div className="flex flex-row items-center space-x-2">
                            <span className="w-2/3 text-right">{t("payment_date_by_sale")}:</span>
                            <span>{moment(bill?.payment_date, "YYYY-MM-DD").format("DD/MM/YYYY")}</span>
                        </div>
                        <div className="flex flex-row items-center space-x-2">
                            <span className="w-2/3 flex-none text-right">{t("real_amount_by_acc")}:</span>
                            {!(bill?.confirmation_status == 1 || bill?.confirmation_status == 3) ?
                                <span>{currencyFormat(Number(bill?.real_amount_by_acc))}</span>
                                :
                                <input
                                    autoFocus
                                    placeholder={t('enter_real_amount')!}
                                    onChange={(e) => onChangeAmount(e.target.value)}
                                    value={amount && !isNaN(amount) && String(amount) !== "0" ?
                                        currencyFormat(amount) : ""}
                                    className={`focus:outline-none w-28 bg-transparent focus:ring-2 focus:ring-transparent 
                                             hover:none border-b focus:border-blue-600`}
                                />
                            }
                        </div>
                        {bill?.real_amount_by_acc && bill?.amount && (Number(bill!.real_amount_by_acc) < Number(bill!.amount)) &&
                            <div className="flex flex-row items-center w-full justify-end space-x-2">
                                <span className="text-red-300">{t("money_not_correct")}</span>
                            </div>
                        }
                        {Number(amount) < Number(bill!.amount) &&
                            <div className="flex flex-row items-center w-full justify-end space-x-2">
                                <span className="text-red-300">{t("money_not_correct")}</span>
                            </div>
                        }

                        <div className="flex flex-row items-center space-x-2">
                            <span className="w-2/3 flex-none text-right">{t("payment_date_by_acc")}:</span>
                            <>
                                {!(bill?.confirmation_status == 1 || bill?.confirmation_status == 3) ?
                                    <>
                                        {bill?.real_payment_date &&
                                            <span>{moment(bill?.real_payment_date, "YYYY-MM-DD").format("DD/MM/YYYY")}</span>
                                        }
                                    </>
                                    :
                                    <div className="border-b w-28">
                                        <DatePickerAnt
                                            className="p-0"
                                            format="DD/MM/YYYY"
                                            clearIcon={false}
                                            placeholder={t("payment_enter_day")!}
                                            // minimumDate={moment().add('day', 1)}
                                            value={paymentDate ? moment(paymentDate) : undefined}
                                            onChange={(date) => {
                                                setPaymentDate(moment(date));
                                            }}
                                        />
                                    </div>
                                }
                            </>
                        </div>

                        {bill?.confirmation_status !== 1 &&
                            <div className="flex flex-row items-center space-x-2">
                                <span className="w-2/3 text-right">{t("status")}:</span>
                                <span className="font-medium">{dataConfirm.find(x => x.value === bill?.confirmation_status)?.label}</span>
                            </div>
                        }
                    </div>
                    <div className="w-full flex flex-col px-4">
                        <div className="flex flex-row items-center space-x-2">
                            <span>{t("pay_type")}:</span>
                            <span>{bill?.payment_method?.name}</span>
                        </div>
                        <div>
                            <span>{t("account_bank_customer")}:</span>
                        </div>
                        <div className="p-3 bg-gray-50">
                            <div className="flex flex-row ">
                                <div className="aspect-[16/9] h-7 flex-none">
                                    <img src={accountMoney?.logo || "/images/icons-new/icon-bank.png"}
                                        className="aspect-[16/9] h-7 flex-none object-contain"
                                    />
                                </div>
                                <div className="flex flex-col justify-start items-start">
                                    <span className="text-xs font-medium text-gray-700">{accountMoney?.bank_name} ({accountMoney?.account_type?.text})</span>
                                    <span className="text-xs text-gray-700">{accountMoney?.number}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                {(bill?.confirmation_status == 1 || bill?.confirmation_status == 3) &&
                    <div>
                        <span className="text-lg font-medium">{t("status")}</span>
                        <RadioGroup data={dataConfirm}
                            value={statusConfirm}
                            onChange={(value) => setStatusConfirm(value)}
                        />
                        {statusConfirm === CONFIRMATION_STATUS.CONFIRMATION_STATUS_DONE &&
                            <div className="flex flex-row items-center space-x-1">
                                <CheckBox size="xs"
                                    checked={check}
                                    onChange={() => { setCheck(!check) }}
                                />
                                <span>{t("confirm_amount")}</span>
                                <span className="font-medium">{currencyFormat(amount)} {CURRENCY_MONEY.VND}</span>
                                <span>{t("to_account_banking")}</span>
                                <span className="font-medium">{accountMoney?.number}</span>
                            </div>
                        }
                        {statusConfirm !== CONFIRMATION_STATUS.CONFIRMATION_STATUS_DONE &&
                            <div className="px-3 mt-2">
                                <input
                                    value={note}
                                    onChange={(e) => setNote(e.target.value)}
                                    placeholder={t("enter_note")!}
                                    className={`focus:outline-none w-full bg-transparent focus:ring-2 focus:ring-transparent 
                                             hover:none border-b`}
                                />
                            </div>
                        }
                    </div>
                }
            </div>
            <div className="flex flex-row justify-between p-3 border-t">
                <div />
                <div className="flex flex-row space-x-3 items-center">
                    <ButtonBase label={t("cancel")!} onClick={() => close()} size="xs" template="ActionBase" />
                    {(bill?.confirmation_status == 1 || bill?.confirmation_status == 3) &&
                        <>
                            {checkPermission(GroupCodeKey.bill)?.find(x => x === PermissionShortKey.confirm || x === PermissionShortKey.update) &&
                                checkPermission(GroupCodeKey.order)?.find(x => x === PermissionShortKey.createBills) &&
                                <ButtonBase label={t("confirm")!} size="xs" template="ActionBlue"
                                    onClick={onSubmit}
                                />
                            }
                        </>
                    }
                </div>
            </div>
        </div>
    </Modal>
}))

