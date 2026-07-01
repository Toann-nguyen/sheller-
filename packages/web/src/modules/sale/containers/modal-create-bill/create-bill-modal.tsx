import { mdiRadioboxBlank, mdiRadioboxMarked } from "@mdi/js";
import { Icon } from "@mdi/react";
import { Modal } from "antd";
import classNames from "classnames";
import { CURRENCY_MONEY } from "core-assets";
import { currencyFormat } from "core-common";
import { useOrderCretateBillContext, useSaleOrderDetailContext } from "core-modules";
import { IOrder, ORDER_PAY_TYPE, dataPaymentType } from "core-server";
import { observer } from "mobx-react";
import moment from "moment";
import { forwardRef, useCallback, useImperativeHandle, useState } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { ButtonBase, IconBase, Toast } from "web-components";
import { CaculatorPaymentDeposit } from "../care-contact/payments/caculator-payment-deposit";
import { CaculatorPaymentOneDeposit } from "../care-contact/payments/caculator-payment-one-deposit";
import "./create-bill-modal.css";
interface IProps {
    order?: IOrder
    onRefreshLoading?: () => void
}

export const CreateBillModal = observer(forwardRef(({ order, onRefreshLoading }: IProps, ref) => {
    const [t] = useTranslation('payment', { keyPrefix: "create-bill" })
    const [tCreate, i18n, ready] = useTranslation("order", { keyPrefix: 'create_order' });
    const [isOpen, setOpen] = useState<boolean>(false);
    const { data, onConfirmOrder } = useOrderCretateBillContext()
    const { onRefresh } = useSaleOrderDetailContext();

    const close = useCallback(() => {
        setOpen(false)
    }, [])

    const open = useCallback(() => {
        setOpen(true)

    }, [])

    useImperativeHandle(ref, () => ({
        close,
        open
    }))

    const onSelectOptionPayment = (item: ORDER_PAY_TYPE) => {
        data!.option_deposit!.data_deposit = [];
        data!.option_payment = item;
    }

    const onSubmit = async () => {
        let res = await onConfirmOrder();
        if (res.status) {
            close();
            onRefresh();
            onRefreshLoading!()
            Toast(t("create_bill_success"), "success")
        } else {
            Toast(res.message!, "error")
        }
    }

    const onClose = () => {
        close();
    }

    return <Modal open={isOpen}
        footer={null}
        className="ant-create-bill"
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
                <span>{t("code")}: <span className="font-medium text-lg">{order?.code}</span></span>
                <span>{t("created_at")}: {moment(order?.created_at).format('HH:mm DD/MM/YYYY')}</span>
                <span>{t("total_amount")}: <span className="font-medium">{currencyFormat(order?.value_total)} {CURRENCY_MONEY.VND}</span></span>
                <div className="">
                    <div className="py-2">
                        <span className="font-medium">{tCreate('payment_plan')}</span>
                    </div>
                    <div className="">
                        {dataPaymentType.filter(x => x.type !== ORDER_PAY_TYPE.NO_PAY).map((item, index) =>
                            <div key={index} className={classNames("flex flex-col", { "bg-gray-50": data?.option_payment === item.type })}>
                                <button
                                    className="flex flex-row items-center h-8 px-2"
                                    disabled={data?.option_payment === item.type}
                                    onClick={() => { onSelectOptionPayment(item.type) }}
                                >
                                    <Icon path={data?.option_payment === item.type ? mdiRadioboxMarked : mdiRadioboxBlank}
                                        size={"14px"}
                                        color={data?.option_payment === item.type ? Colors.blue[700] : Colors.gray[400]}
                                        style={{ marginRight: 8 }} />
                                    <span className="font-medium">{tCreate(item.name)} {item.type === ORDER_PAY_TYPE.PAYOFF ? `(${currencyFormat(data?.total_payment_price)} ${CURRENCY_MONEY.VND})` : ""}</span>
                                </button>
                                {data?.option_payment === ORDER_PAY_TYPE.MULTIPLE && data?.option_payment === item.type &&
                                    <CaculatorPaymentDeposit />
                                }
                                {data?.option_payment === ORDER_PAY_TYPE.PAYOFF && data?.option_payment === item.type &&
                                    <CaculatorPaymentOneDeposit />
                                }
                            </div>
                        )}
                    </div>
                </div>
            </div>
            <div className="flex flex-row justify-between p-3 border-t">
                <div />
                <div className="flex flex-row space-x-3 items-center">
                    <ButtonBase label={t("cancel")!} onClick={onClose} size="xs" template="ActionBase" />
                    <ButtonBase label={t("create")!} size="xs" template="ActionBlue"
                        onClick={onSubmit}
                    />
                </div>

            </div>
        </div>
    </Modal>
}))

