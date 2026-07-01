import { mdiRadioboxBlank, mdiRadioboxMarked } from "@mdi/js";
import { Icon } from "@mdi/react";
import { Modal } from "antd";
import classNames from "classnames";
import { CURRENCY_MONEY } from "core-assets";
import { currencyFormat } from "core-common";
import { PaymentMultiBillsUseCase, useSaleOrderDetailContext } from "core-modules";
import { IBill } from "core-server";
import { useCoreStores } from "core-store";
import { observer } from "mobx-react";
import { forwardRef, useCallback, useEffect, useImperativeHandle, useState } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { ButtonBase, IconBase, Toast } from "web-components";
import { ItemBillInPayment } from "../care-contact/create-orders/order-step/step-4/item-bill-payment";
import "./payment-bills-modal.css";
interface IProps {
}

export const PaymentBillsModal = observer(forwardRef(({ }: IProps, ref) => {
    const [t] = useTranslation('payment', { keyPrefix: "bill_detail" })
    const [isOpen, setOpen] = useState<boolean>(false);
    const { detail, onRefresh } = useSaleOrderDetailContext();
    const [bills, setBills] = useState<IBill[]>([]);
    let [paymentMethod, setPaymentMethod] = useState<any>();
    let [money_account_id, setAccountMoneyId] = useState<any>();
    const { cacheStore } = useCoreStores();
    useEffect(() => {
        if (cacheStore.listPaymentMethods.length > 0) {
            setPaymentMethod(cacheStore.listPaymentMethods[0])
            if (cacheStore.listPaymentMethods[0].money_accounts.length > 0) {
                setAccountMoneyId(cacheStore.listPaymentMethods[0].money_accounts[0].id)
            }
        }
    }, [cacheStore.listPaymentMethods])

    const onSelectPaymentMethod = (item) => {

        setPaymentMethod(item);
        if (item.id !== paymentMethod?.id) {
            setAccountMoneyId(undefined);
            if (item.money_accounts.length > 0) {
                setAccountMoneyId(item.money_accounts[0].id)
            }
        }


    }

    const close = useCallback(() => {
        setOpen(false)
    }, [])

    const open = useCallback((data) => {
        setOpen(true)
        setBills(data);
    }, [])

    useImperativeHandle(ref, () => ({
        close,
        open
    }))


    const onSubmit = async () => {
        let uc = new PaymentMultiBillsUseCase(bills, paymentMethod, money_account_id);
        await uc.process();
        Toast(t("payment_success"), "success")
        close();
        onRefresh();
    }

    const onClose = () => {
        close();
    }

    return <Modal open={isOpen}
        footer={null}
        className="ant-bill-detail"
        closable={false}
    >

        <div>
            <div className="flex flex-row justify-between p-4 border-b">
                <span className="text-llg text-black font-medium">{t("title")}</span>
                <button onClick={close}>
                    <IconBase icon="close-outline" size={"16px"} />
                </button>
            </div>
            <div className="p-4 flex flex-col">
                <div className="flex flex-col">
                    <div className="space-x-1">
                        <span>{t("order")}: </span>
                        <button>
                            <span className="font-medium">#{detail?.code}</span>
                        </button>
                        <span className="text-blue-600">({detail?.payment_status_title})</span>
                    </div>
                    <span>{t("total_order")}: <span className="font-medium">{currencyFormat(detail?.value_total)} {CURRENCY_MONEY.VND}</span></span>
                </div>
                <div className="mt-4 space-x-2">
                    <span className="font-medium">{t("bills")}</span>
                    <div className="flex flex-col overflow-y-auto">
                        {bills?.map((item) =>
                            <ItemBillInPayment item={item} is_not_opacity />
                        )}
                    </div>
                </div>
            </div>
            <div className="p-3">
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
            <div className="flex flex-row justify-between p-3 border-t">
                <div />
                <div className="flex flex-row space-x-3 items-center">
                    <ButtonBase label={t("cancel")!} onClick={onClose} size="xs" template="ActionBase" />
                    <ButtonBase label={t("payment")!} size="xs" template="ActionBlue"
                        onClick={onSubmit}
                    />
                </div>
            </div>
        </div>
    </Modal>
}))

