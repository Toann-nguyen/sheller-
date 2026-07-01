import { Modal } from "antd";
import classNames from "classnames";
import { CURRENCY_MONEY } from "core-assets";
import { currencyFormat, currencyFormatToInt } from "core-common";
import { TypeCreateBill } from "core-model";
import { CreateBillProvider, useDetailOrderContext } from "core-modules";
import { ORDER_PAY_TYPE } from "core-server";
import { observer } from "mobx-react";
import moment from "moment";
import { forwardRef, useCallback, useImperativeHandle, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { ButtonBase, DatePickerAnt, IconBase, RadioGroup } from "web-components";
import "./add-bill-modal.css";
interface IProps {
}

export const AddBillModal = observer(forwardRef(({ }: IProps, ref) => {
    const [t] = useTranslation('payment', { keyPrefix: "add_bill" })
    const [tCreate, i18n, ready] = useTranslation("order", { keyPrefix: 'create_order' });
    const [isOpen, setOpen] = useState<boolean>(false);
    const { onRefresh, data } = useDetailOrderContext();
    const [provider] = useState<CreateBillProvider>(new CreateBillProvider())
    const amountRef = useRef<number>()
    let billsDone = data!.bills?.filter(x => x.status === 2);
    let amountDebit = billsDone?.map(x => Number(x.amount) - Number(x.real_amount)).reduce((partialSum, a) => partialSum + a, 0) || 0;
    const close = useCallback(() => {
        setOpen(false)
    }, [])


    const open = useCallback((amount?: number) => {
        amountRef.current = amount;
        setOpen(true)
        provider.orderDetail = data?.order;
        provider.bill = {
            amount: amountDebit,
            payment_date: moment().valueOf(),
            note: `${t('payment_to_order')} #${data?.order?.code} ${t('amount_not_pay')} (${currencyFormat(amountDebit)} ${CURRENCY_MONEY.VND})`
        }

    }, [amountDebit])

    useImperativeHandle(ref, () => ({
        close,
        open
    }))

    const onSubmit = async () => {
        let res = await provider.onSubmit();
        if (res) {
            onRefresh();
            close();
        }
    }

    const onClose = () => {
        close();
    }

    const buildMultiBill = () => {
        provider.bills = [];
        let totalPriceTemp = amountDebit!;
        let tong_tien_phan_trieu = Math.round(totalPriceTemp / 1000000)
        let so_tien_chia_tong_bill = tong_tien_phan_trieu / provider.totalMultiBill;
        let so_tien_lan_cuoi = totalPriceTemp - (so_tien_chia_tong_bill * 1000000 * (provider.totalMultiBill - 1));
        let priceItem = so_tien_chia_tong_bill * 1000000;
        let lastPrice = so_tien_lan_cuoi;

        for (let index = 0; index < provider.totalMultiBill; index++) {
            let bill;
            if (index === provider.totalMultiBill - 1)
                bill = {
                    payment_date: moment().add('month', index).valueOf(),
                    amount: lastPrice,
                    note: `${t('payment_to_order')} #${data?.order!.code} ${t('amount_not_pay_step')} ${index + 1} (${currencyFormat(Math.round(lastPrice))} ${CURRENCY_MONEY.VND})`
                }
            else
                bill = {
                    payment_date: moment().add('month', index).valueOf(),
                    amount: priceItem,
                    note: `${t('payment_to_order')} #${data?.order!.code} ${t('amount_not_pay_step')} ${index + 1} (${currencyFormat(Math.round(priceItem))} ${CURRENCY_MONEY.VND})`
                }

            provider.bills = [...provider.bills, bill]
        }
    }

    const onAddBill = () => {
        provider.totalMultiBill += 1;
        buildMultiBill();
    }

    const onRemove = () => {
        provider.totalMultiBill -= 1;
        buildMultiBill();
    }

    const renderOneBill = () => {
        return <div className="flex flex-col w-full bg-blue-50 p-3">
            <span>{t("amount_pay")}: {currencyFormat(amountDebit)} {CURRENCY_MONEY.VND}</span>
            <div className="flex flex-row space-x-2">
                <span className=" whitespace-nowrap">{t("payment_date")}: </span>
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


    const renderMultiBill = () => {
        return <div className="flex flex-col space-y-2">
            {provider.bills.map((item, index) =>
                renderItemBill(item, index)
            )}
            <button className="text-blue-400 items-center flex space-x-1"
                onClick={onAddBill}
            >
                <IconBase icon="add-outline" size={12} color={"currentColor"} />
                <span>{t("add_bill")}</span>
            </button>
        </div>
    }

    const renderItemBill = (item, index) => {
        let minimumDate = new Date();
        if (index > 0) {
            let prevDate = provider.bills[index - 1].payment_date
            minimumDate = new Date(Number(prevDate) + 86400000);
        }
        return <div key={index} className="flex flex-col w-full bg-blue-50">
            <div className="bg-blue-100 px-3 py-1 flex flex-row items-center justify-between">
                <span className="font-medium">#{t("bill")} {index + 1}</span>
                {provider.totalMultiBill > 2 &&
                    <button onClick={() => onRemove()}>
                        <IconBase icon="delete-outline" size={16} />
                    </button>
                }
            </div>
            <div className="p-3">
                <div>
                    <span>{t("payment_amount")}:</span>
                    <input
                        value={currencyFormat(Math.round(item.amount))}
                        onChange={(e) => item.amount = currencyFormatToInt(e.target.value)}
                        className={classNames(`focus:outline-none bg-transparent focus:ring-2 
                                focus:ring-transparent 
                                w-28 hover:none border-b text-right`,
                        )}
                    />
                    <span className="ml-1">{CURRENCY_MONEY.VND}</span>
                </div>
                <div className="flex flex-row space-x-2">
                    <span className=" whitespace-nowrap">{t("payment_date")}: </span>
                    <DatePickerAnt format={"DD/MM/YYYY"}
                        onChange={(value) => item.payment_date = value?.valueOf()}
                        value={moment(item.payment_date)}
                        minimumDate={moment(minimumDate)}
                    />

                </div>
                <div className="flex flex-col">
                    <span>{t("content")}: </span>
                    <textarea
                        className="focus:outline-none focus:ring-2 
                    focus:ring-transparent p-2"
                        value={item.note}
                        onChange={(e) => item.note = e.target.value}
                    />
                </div>
            </div>
        </div>
    }

    let titlePayment = '';
    if (data?.order!.pay_type === 'PAY_OFF')
        titlePayment = t('pay_off')
    if (data?.order!.pay_type === ORDER_PAY_TYPE.MULTIPLE)
        titlePayment = t('deposit_pay')

    const onSelectType = (type) => {
        provider.type = type;
        if (type === TypeCreateBill.MULTI)
            buildMultiBill()
    }


    return <Modal open={isOpen}
        footer={null}
        className="ant-create-bill"
        closable={false}
    >

        <div>
            <div className="flex flex-row justify-between p-4 border-b">
                <span className="span-llg span-black font-medium">{t("title")}</span>
                <button onClick={close}>
                    <IconBase icon="close-outline" size={"16px"} />
                </button>
            </div>
            <div className="p-4 flex flex-col overflow-y-auto max-h-[500px]">
                <div>
                    <span className="span-gray-700">{t("order")}: <span className="span-black span-lg font-medium">#{data?.order!.code}</span></span>
                    <div className="span-gray-700">{titlePayment}</div>
                    <div className="span-gray-700">{t("created_at_order")}: {moment(data?.order!.created_at).format('HH:MM DD/MM/YYYY')}</div>
                </div>
                <div className="bg-red-100 px-2 py-1">
                    <span className="text-gray-900">{t("order")} {t("total_amount_not_bill")}: <span className="font-medium">{currencyFormat(
                        amountDebit
                        // amountRef.current ? amountRef.current : (data?.order!.value_total! - data?.order!.total_bill_amount!)
                    )} {CURRENCY_MONEY.VND}</span></span>
                </div>
                <div>
                    <span>{t("create_to")}:</span>
                    <div>
                        <RadioGroup
                            onChange={onSelectType}
                            value={provider.type}
                            vertical
                            data={[
                                {
                                    value: TypeCreateBill.SINGLE,
                                    label: t("one_bill"),
                                    children: renderOneBill()
                                },
                                {
                                    value: TypeCreateBill.MULTI,
                                    label: t("multi_bill"),
                                    children: renderMultiBill()
                                }
                            ]}
                        />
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

