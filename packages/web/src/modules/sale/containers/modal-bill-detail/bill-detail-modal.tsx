import { Modal } from "antd";
import { CURRENCY_MONEY } from "core-assets";
import { GroupCodeKey, PermissionShortKey, checkPermission, currencyFormat } from "core-common";
import { RejectBillUseCase, useSaleOrderDetailContext } from "core-modules";
import { IBill, IOrder, OrderAPI } from "core-server";
import { observer } from "mobx-react";
import moment from "moment";
import { forwardRef, useCallback, useImperativeHandle, useRef, useState } from "react";
import Barcode from "react-barcode";
import { useTranslation } from "react-i18next";
import ReactToPrint from "react-to-print";
import { hideLoading, showLoading } from "web-common";
import { ButtonBase, IconBase, Toast } from "web-components";
import { PaymentBillModal } from "../modal-payment-bill/payment-bill-modal";
import "./bill-detail-modal.css";
const { confirm } = Modal;
interface IProps {
    bill?: IBill,
    forceUpdate?: () => void
}

export const BillDetailModal = observer(forwardRef(({ bill, forceUpdate }: IProps, ref) => {
    const [t] = useTranslation('payment', { keyPrefix: "bill_detail" })
    const [isOpen, setOpen] = useState<boolean>(false);
    const { onRefresh } = useSaleOrderDetailContext();
    const [orderDetail, setOrderDetail] = useState<IOrder>();
    const paymentRef = useRef<any>();
    const componentRef = useRef<any>();
    // const [, forceUpdate] = useReducer(x => x + 1, 0);
    const close = useCallback(() => {
        setOpen(false)
    }, [])

    const open = useCallback(async () => {
        OrderAPI.detailOrders(bill?.order_id).then((res) => {
            setOrderDetail(res.Data.data)
        })
        setOpen(true)
    }, [])

    useImperativeHandle(ref, () => ({
        close,
        open
    }))


    const onSubmit = async () => {
        paymentRef.current.open()
    }

    const onReject = () => {
        confirm({
            title: t("reject"),
            content: t('confirm_reject_bill'),
            onOk() {
                onConfirmCancel();
            },
            onCancel() {
                console.log('Cancel');
            },
        });
    }

    const onConfirmCancel = async () => {
        try {
            showLoading();
            const uc = new RejectBillUseCase(bill?.id!);
            let res = await uc.process();
            hideLoading();
            if (res.Status) {
                Toast(t("reject_bill_success")!, "success")
                onRefresh();
                close();
            } else {
                Toast(res.Message, "error")
            }
        } catch (e) {
            hideLoading();
        }
    }

    const refreshItem = () => {
        forceUpdate && forceUpdate();
    }

    return <Modal open={isOpen}
        footer={null}
        className="ant-bill-detail"
        closable={false}
    >
        <div>
            <div className="flex h-full flex-row justify-between p-4 border-b">
                <span className="text-llg text-black font-medium">{t("title")}: #{bill?.code}</span>
                <div className="space-x-4">
                    <ReactToPrint
                        trigger={() => <button onClick={close} className="space-x-2 text-blue-400">
                            <IconBase icon="printer-outline" size={"16px"} color={"currentColor"} />
                            <span>{t("printer_bill")}</span>
                        </button>}
                        content={() => componentRef.current}
                    />
                    <button onClick={close}>
                        <IconBase icon="close-outline" size={"16px"} />
                    </button>
                </div>

            </div>
            <div className="flex flex-col overflow-y-auto h-full" ref={componentRef}>
                <div className="flex flex-row justify-between items-center h-32">
                    <div className="w-80">
                        <Barcode value={orderDetail?.code!} displayValue={true} height={42}
                            fontSize={12} textAlign="left"
                        />
                    </div>
                    <div className="flex flex-col justify-center items-center">
                        <span className="text-2xl font-semibold text-gray-900">{t("title")}</span>
                        <span className="text-xs text-gray-700">{bill?.status === 2 ? bill?.confirmation_status_title : bill?.status_title}</span>
                    </div>
                    <div className="w-80"></div>
                </div>
                <div className="p-4 flex flex-col border-t border-dashed">
                    <div className="flex flex-col text-gray-900 space-y-2">
                        <div className="space-x-1 flex flex-row">
                            <div className="w-[300px]">
                                <span className="">{t("order")}: </span>
                            </div>
                            <button onClick={() => window.open("/sale/orders/" + bill?.order_id, '_blank')}>
                                <span className="text-blue-400 underline">{orderDetail?.code}</span>
                            </button>
                        </div>
                        <div className="space-x-1 flex flex-row">
                            <div className="w-[300px]">
                                <span>{t("created_at")}: </span>
                            </div>
                            <span>{moment(bill?.created_at).format('DD/MM/YYYY')}</span>
                        </div>
                        <div className="space-x-1 flex flex-row">
                            <div className="w-[300px]">
                                <span>{t("created_by")}: </span>
                            </div>
                            <span>{bill?.created_by.text}</span>
                        </div>
                        <div className="space-x-1 flex flex-row">
                            <div className="w-[300px]">
                                <span>{t("customer")}: </span>
                            </div>
                            <div className="flex flex-col">
                                <span>{orderDetail?.buyer_name}</span>
                                <span>{orderDetail?.buyer_address}</span>
                            </div>

                        </div>
                        <div className="space-x-1 flex flex-row">
                            <div className="w-[300px]">
                                <span>{t("payment_amount")}: </span>
                            </div>
                            <div>
                                <span>{currencyFormat(bill?.amount)} {CURRENCY_MONEY.VND}</span>
                            </div>
                        </div>
                        <div className="space-x-1 flex flex-row">
                            <div className="w-[300px]">
                                <span>{t("real_amount")}: </span>
                            </div>
                            <div>
                                <span>{bill?.real_amount ? `${currencyFormat(Number(bill?.real_amount))} ${CURRENCY_MONEY.VND}` : t("not_found")}</span>
                            </div>
                        </div>
                        <div className="space-x-1 flex flex-row">
                            <div className="w-[300px]">
                                <span>{t("payment_date_by_sale")}: </span>
                            </div>
                            <div>
                                <span>{bill?.payment_date ? moment(bill?.payment_date).format('DD/MM/YYYY') : t("not_found")}</span>
                            </div>
                        </div>
                        <div className="space-x-1 flex flex-row">
                            <div className="w-[300px]">
                                <span>{t("real_amount_by_acc")}: </span>
                            </div>
                            <div>
                                <span>{bill?.real_amount_by_acc ? `${currencyFormat(bill?.real_amount_by_acc)} ${CURRENCY_MONEY.VND}` : t("not_found")}</span>
                            </div>
                        </div>
                        <div className="space-x-1 flex flex-row">
                            <div className="w-[300px]">
                                <span>{t("payment_date_by_acc")}: </span>
                            </div>
                            <div>
                                <span>{bill?.payment_date_by_acc ? moment(bill?.payment_date_by_acc).format('DD/MM/YYYY') : t("not_found")}</span>
                            </div>
                        </div>
                        <div className="space-x-1 flex flex-row">
                            <div className="w-[300px]">
                                <span>{t("pay_type")}: </span>
                            </div>
                            <div>
                                <span>{bill?.payment_method?.name}</span>
                            </div>
                        </div>
                        <div className="space-x-1 flex flex-row">
                            <div className="w-[300px]">
                                <span>{t("account_bank")}: </span>
                            </div>
                            <div>
                                <span>{bill?.money_account?.bank_name}</span>
                            </div>
                        </div>
                        <div className="space-x-1 flex flex-row">
                            <div className="w-[300px]">
                                <span>{t("content")}: </span>
                            </div>
                            <div>
                                <span>{bill?.title}</span>
                            </div>
                        </div>
                    </div>
                </div>
                <div>

                </div>
            </div>
            {bill?.status === 1 &&
                <div className="flex flex-row justify-between p-3 border-t">
                    <div />
                    <div className="flex flex-row space-x-3 items-center">
                        <ButtonBase label={t("cancel")!} onClick={() => close()} size="xs" template="ActionBase" />
                        {checkPermission(GroupCodeKey.bill)?.find(x => x === PermissionShortKey.update) &&
                            <ButtonBase label={t("reject")!} onClick={onReject} size="xs" template="ActionOrangeOutline" />
                        }
                        {checkPermission(GroupCodeKey.bill)?.find(x => x === PermissionShortKey.confirm || x === PermissionShortKey.update) &&
                            checkPermission(GroupCodeKey.order)?.find(x => x === PermissionShortKey.createBills) &&
                            <ButtonBase label={t("payment")!} size="xs" template="ActionBlue"
                                onClick={onSubmit}
                            />
                        }
                    </div>
                </div>
            }
            <PaymentBillModal ref={paymentRef} bill={bill} refresh={refreshItem} />
        </div>
    </Modal>
}))

