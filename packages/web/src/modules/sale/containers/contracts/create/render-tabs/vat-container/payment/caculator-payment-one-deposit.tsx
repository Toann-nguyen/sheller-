import { mdiRadioboxBlank, mdiRadioboxMarked } from "@mdi/js";
import { Icon } from "@mdi/react";
import classNames from "classnames";
import { CURRENCY_MONEY } from "core-assets";
import { currencyFormat, currencyFormatToInt } from "core-common";
import { CONTRACT_DEPOSIT_REFUND_TYPE, CONTRACT_DEPOSIT_TYPE } from "core-model";
import { useCreateContractssContext } from "core-modules";
import { dataBackDepositContract, dataTimePaymentDepositContract, paymentOneDepositContractType } from "core-server";
import { observer } from "mobx-react";
import moment from "moment";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { DatePickerAnt } from "web-components";

export const CaculatorPaymentOneDeposit = observer(() => {
    const [t, i18n, ready] = useTranslation("order", { keyPrefix: 'create_order' });
    const { data } = useCreateContractssContext();
    const [showDeposit, setShowDeposit] = useState(false);
    useEffect(() => {
        if (!data?.option_deposit?.is_deposit)
            data!.option_deposit!.option_one_deposit = {
                type: CONTRACT_DEPOSIT_TYPE.PAY_DEPOSIT_NOW,
                day: moment().valueOf()
            }
    }, [])

    useEffect(() => {
        setShowDeposit(true)
    }, [data?.option_deposit?.is_deposit])

    let total_payment_price = data!.total_payment_price_plan;

    const onChangePriceDiscount = (value) => {
        let newValue = currencyFormatToInt(value);
        if (newValue > total_payment_price)
            data!.option_deposit!.deposit_money = Number(total_payment_price);
        else {
            data!.option_deposit!.deposit_money = Number(currencyFormatToInt(value))
        }
    }

    const onSelectBackOptionDeposit = (item: CONTRACT_DEPOSIT_REFUND_TYPE) => {
        if (item === CONTRACT_DEPOSIT_REFUND_TYPE.REFUND_AT_DATE)
            data!.option_deposit!.back_deposit = {
                day: undefined,
                type: item,
            }
        else {
            data!.option_deposit!.back_deposit = {
                type: item,
                day: data?.option_deposit!.option_one_deposit!.day,
            }
        }
    }

    const onSelectTimeOptionPaymentDeposit = (item: CONTRACT_DEPOSIT_TYPE) => {
        if (item === CONTRACT_DEPOSIT_TYPE.PAY_AT_FURUE_DATE)
            data!.option_deposit!.deposit_money_option = {
                day: undefined,
                type: item,
            }

        else if (item === CONTRACT_DEPOSIT_TYPE.PAY_DEPOSIT_AT_FIRST_PERIOD) {
            data!.option_deposit!.deposit_money_option = {
                day: data?.option_deposit!.option_one_deposit!.day,
                type: item,
            }
            data!.option_deposit!.back_deposit = {
                type: CONTRACT_DEPOSIT_REFUND_TYPE.REFUND_AT_DATE,
                day: undefined
            }
        } else {
            data!.option_deposit!.deposit_money_option = {
                type: item,
                day: moment().valueOf(),
            }
        }
    }


    const buildDataDeposit = () => {
        data!.option_deposit!.data_deposit = [];
        let totalPriceTemp = total_payment_price;
        if (data?.option_deposit?.back_deposit.type === CONTRACT_DEPOSIT_REFUND_TYPE.DEPOSIT_REFUND_AT_LAST_PERIOD) {
            totalPriceTemp = total_payment_price - data?.option_deposit!.deposit_money
        }
        for (let index = 0; index < data!.option_deposit!.total_pay; index++) {
            let depositDay = {
                day: moment().add('month', index).valueOf(),
                price: totalPriceTemp,
            }
            data!.option_deposit!.data_deposit = [...data!.option_deposit!.data_deposit, depositDay]
        }

    }

    const onSelectDeposit = (value) => {
        if (!value) {
            data!.option_deposit!.deposit_money = 0;
            data!.option_deposit!.option_one_deposit = {
                type: CONTRACT_DEPOSIT_TYPE.PAY_DEPOSIT_NOW,
                day: moment().valueOf()
            }
        }
        data!.option_deposit!.is_deposit = value
        if (value) {
            let priceItem = 0;
            if (total_payment_price >= 300000 && total_payment_price < 1000000) {
                let priceTemp = Math.round(total_payment_price / 100000)
                let priceMod: any = priceTemp * 30 / 100;
                priceItem = priceMod.toFixed(1) * 100000;
            }
            if (total_payment_price >= 1000000) {
                let priceTemp = Math.round(total_payment_price / 1000000)
                let priceMod: any = priceTemp * 30 / 100;
                priceItem = priceMod.toFixed(1) * 1000000;
            }

            data!.option_deposit!.deposit_money = priceItem;
            data!.option_deposit!.deposit_money_option.day = moment().valueOf();
            data!.option_deposit!.back_deposit.day = moment().valueOf();
            data!.option_deposit!.option_one_deposit = {}
        }
        setShowDeposit(value)
        buildDataDeposit();
    }

    const onSelectOptionPaymentOneDeposit = (item: CONTRACT_DEPOSIT_TYPE) => {
        if (item === CONTRACT_DEPOSIT_TYPE.PAY_AT_FURUE_DATE)
            data!.option_deposit!.option_one_deposit = {
                day: undefined,
                type: item,
            }
        else {
            data!.option_deposit!.option_one_deposit = {
                type: item,
                day: moment().valueOf()
            }
        }

        if (data?.option_deposit?.is_deposit) {
            if (data?.option_deposit?.deposit_money_option.type === CONTRACT_DEPOSIT_TYPE.PAY_DEPOSIT_AT_FIRST_PERIOD) {
                data!.option_deposit.deposit_money_option.day = moment().valueOf()
            }
            if (data?.option_deposit?.back_deposit.type === CONTRACT_DEPOSIT_REFUND_TYPE.DEPOSIT_REFUND_AT_LAST_PERIOD) {
                data!.option_deposit.deposit_money_option.day = moment().valueOf()
            }
        }
    }

    const onSelectDateBackDeposit = (value) => {
        data!.option_deposit!.back_deposit!.day = value.valueOf();
        if (moment(data?.option_deposit!.back_deposit!.day).format('DDMMYYYY') === moment(data?.option_deposit!.option_one_deposit!.day).format('DDMMYYYY')) {
            data!.option_deposit!.back_deposit.type = CONTRACT_DEPOSIT_REFUND_TYPE.DEPOSIT_REFUND_AT_LAST_PERIOD;
        }
    }

    const onSelectDateDeposit = (value) => {
        data!.option_deposit!.deposit_money_option!.day = value.valueOf();

        if (data?.option_deposit?.back_deposit.type === CONTRACT_DEPOSIT_REFUND_TYPE.REFUND_AT_DATE
            && moment(data?.option_deposit?.back_deposit.day).format('DDMMYYYY') === moment(data?.option_deposit!.deposit_money_option!.day).format('DDMMYYYY')) {
            data!.option_deposit!.back_deposit.day = undefined;
        }
        if (moment(data?.option_deposit!.deposit_money_option!.day).format('DDMMYYYY') === moment(data?.option_deposit!.option_one_deposit!.day).format('DDMMYYYY')) {
            data!.option_deposit!.deposit_money_option.type = CONTRACT_DEPOSIT_TYPE.PAY_DEPOSIT_AT_FIRST_PERIOD;
        }
    }

    const onSelectDatePaymentOption = (value) => {
        data!.option_deposit!.option_one_deposit!.day = value.valueOf();
        if (data?.option_deposit?.is_deposit) {
            if (moment(data?.option_deposit!.option_one_deposit!.day).format('DDMMYYYY') === moment(data?.option_deposit!.deposit_money_option!.day).format('DDMMYYYY'))
                data!.option_deposit!.deposit_money_option = {
                    day: value.valueOf(),
                    type: CONTRACT_DEPOSIT_TYPE.PAY_DEPOSIT_AT_FIRST_PERIOD,
                }
            if (data!.option_deposit!.deposit_money_option!.type === CONTRACT_DEPOSIT_TYPE.PAY_DEPOSIT_AT_FIRST_PERIOD) {
                data!.option_deposit!.deposit_money_option!.day = value.valueOf();
            }
            if (data?.option_deposit!.deposit_money_option.type === CONTRACT_DEPOSIT_TYPE.PAY_DEPOSIT_AT_FIRST_PERIOD &&
                moment(data?.option_deposit!.option_one_deposit!.day).format('DDMMYYYY') === moment(data?.option_deposit!.back_deposit!.day).format('DDMMYYYY')) {
                data!.option_deposit!.back_deposit = {
                    day: undefined,
                    type: CONTRACT_DEPOSIT_REFUND_TYPE.DEPOSIT_REFUND_AT_LAST_PERIOD
                }
            }
            if (data?.option_deposit!.deposit_money_option.type === CONTRACT_DEPOSIT_TYPE.PAY_DEPOSIT_AT_FIRST_PERIOD &&
                moment(data?.option_deposit!.option_one_deposit!.day).format('DDMMYYYY') === moment(data?.option_deposit!.back_deposit!.day).format('DDMMYYYY')) {
                data!.option_deposit!.back_deposit = {
                    day: undefined,
                    type: CONTRACT_DEPOSIT_REFUND_TYPE.DEPOSIT_REFUND_AT_LAST_PERIOD
                }
            }
            if (data?.option_deposit.back_deposit.type === CONTRACT_DEPOSIT_REFUND_TYPE.DEPOSIT_REFUND_AT_LAST_PERIOD || moment(data?.option_deposit!.option_one_deposit!.day).format('DDMMYYYY') === moment(data?.option_deposit!.back_deposit!.day).format('DDMMYYYY')) {
                data!.option_deposit!.back_deposit = {
                    day: value.valueOf(),
                    type: CONTRACT_DEPOSIT_REFUND_TYPE.DEPOSIT_REFUND_AT_LAST_PERIOD
                }
            }
        }
    }

    const renderSelectDateBackDeposit = () => {
        let minimumDate: any = undefined;
        let dateSelect: any = undefined;
        if (data!.option_deposit!.deposit_money_option!.day) {
            minimumDate = moment(data!.option_deposit!.deposit_money_option!.day).add('day', 1)
            if (data?.option_deposit?.back_deposit.day && moment(data?.option_deposit?.back_deposit.day).endOf('date').valueOf() > moment(data!.option_deposit!.deposit_money_option!.day).endOf('date').valueOf()) {
                dateSelect = moment(data?.option_deposit?.back_deposit.day);
            }
            else
                dateSelect = minimumDate;
        }
        data!.option_deposit!.back_deposit.day = dateSelect ? moment(dateSelect).valueOf() : undefined;

        return <DatePickerAnt
            format="DD/MM/YYYY"
            placeholder={t("payment_enter_day")!}
            minimumDate={moment(minimumDate)}
            value={moment(dateSelect)}
            onChange={(date) => {
                onSelectDateBackDeposit(date)
            }}
            showIcon={false}
        />
    }

    let dataBackDepositTemp = dataBackDepositContract;
    if (data?.option_deposit?.deposit_money_option.type === CONTRACT_DEPOSIT_TYPE.PAY_DEPOSIT_AT_FIRST_PERIOD) {
        dataBackDepositTemp = dataBackDepositTemp.filter(x => x.type !== CONTRACT_DEPOSIT_REFUND_TYPE.DEPOSIT_REFUND_AT_LAST_PERIOD)
    }
    return (
        <div className="">
            <div>
                <div className="flex flex-row items-center space-x-2 bg-blue-100 px-3 h-7">
                    <span className="font-medium">{t("deposit_pay_first")}:</span>
                    <button onClick={() => onSelectDeposit(true)}
                        className="flex flex-row items-center"
                    >
                        <Icon path={data?.option_deposit?.is_deposit ? mdiRadioboxMarked : mdiRadioboxBlank}
                            size={"14px"}
                            color={data?.option_deposit?.is_deposit ? Colors.blue[700] : Colors.gray[400]}
                            style={{ marginRight: 8 }} />
                        <span>{t("yes")}</span>
                    </button>
                    <button onClick={() => onSelectDeposit(false)}
                        className="flex flex-row items-center"
                    >
                        <Icon path={data?.option_deposit?.is_deposit ? mdiRadioboxBlank : mdiRadioboxMarked}
                            size={"14px"}
                            color={data?.option_deposit?.is_deposit ? Colors.gray[400] : Colors.blue[700]}
                            style={{ marginRight: 8 }} />
                        <span>{t("no")}</span>
                    </button>
                </div>
                {showDeposit && data?.option_deposit?.is_deposit &&
                    <div className="px-3 bg-blue-50 space-y-2 py-2">
                        <div className="flex flex-row flex-none space-x-1">
                            <span className="flex-none">{t("price")}</span>
                            <input
                                value={currencyFormat(data?.option_deposit!.deposit_money)}
                                onChange={(e) => onChangePriceDiscount(e.target.value)}
                                className={classNames(`focus:outline-none bg-transparent focus:ring-2 
                                focus:ring-transparent 
                                w-28 hover:none border-b text-right`,
                                )}
                            />
                            <span>{CURRENCY_MONEY.VND}</span>
                        </div>

                        <div className="flex flex-col">
                            <span className="font-medium">{t("deposit_with")}:</span>
                            <div>
                                {dataTimePaymentDepositContract.map((item, index) =>
                                    <div key={index}>
                                        <button
                                            className="flex flex-row items-center"
                                            onClick={() => { onSelectTimeOptionPaymentDeposit(item.type) }}
                                        >
                                            <Icon path={data?.option_deposit?.deposit_money_option.type === item.type ? mdiRadioboxMarked : mdiRadioboxBlank}
                                                size={"14px"}
                                                color={data?.option_deposit?.deposit_money_option.type === item.type ? Colors.blue[700] : Colors.gray[400]}
                                                style={{ marginRight: 8 }} />
                                            {item.type !== CONTRACT_DEPOSIT_TYPE.PAY_AT_FURUE_DATE ?
                                                <span>{t(item.name)}</span>
                                                :
                                                data?.option_deposit?.deposit_money_option.type === CONTRACT_DEPOSIT_TYPE.PAY_AT_FURUE_DATE && data?.option_deposit?.deposit_money_option.type === item.type ?
                                                    <div onClick={(e) => e.stopPropagation()}>
                                                        <DatePickerAnt
                                                            format="DD/MM/YYYY"
                                                            placeholder={t("payment_enter_day")!}
                                                            minimumDate={moment().add('day', 1)}
                                                            value={data?.option_deposit?.deposit_money_option?.day ? moment(data?.option_deposit?.deposit_money_option.day) : undefined}
                                                            onChange={(date) => {
                                                                onSelectDateDeposit(date)
                                                            }}
                                                        />
                                                    </div>
                                                    :
                                                    <span className="text-gray-500">{t("payment_enter_day")}</span>

                                            }
                                        </button>
                                    </div>
                                )}

                            </div>
                        </div>
                        <div className="flex flex-col">
                            <span className="font-medium">{t('back_deposit_for')}:</span>
                            <div>
                                {dataBackDepositTemp.map((item, index) =>
                                    <button key={index}
                                        className="flex flex-row items-center"
                                        onClick={() => { onSelectBackOptionDeposit(item.type) }}
                                    >
                                        <Icon path={data?.option_deposit?.back_deposit.type === item.type ? mdiRadioboxMarked : mdiRadioboxBlank}
                                            size={"14px"}
                                            color={data?.option_deposit?.back_deposit.type === item.type ? Colors.blue[700] : Colors.gray[400]}
                                            style={{ marginRight: 8 }} />
                                        {item.type !== CONTRACT_DEPOSIT_REFUND_TYPE.REFUND_AT_DATE ?
                                            <span>{t(item.name)}</span>
                                            :
                                            data?.option_deposit?.back_deposit.type === CONTRACT_DEPOSIT_REFUND_TYPE.REFUND_AT_DATE && data?.option_deposit?.back_deposit.type === item.type ?
                                                <div onClick={(e) => e.stopPropagation()}>
                                                    {renderSelectDateBackDeposit()}
                                                </div>
                                                :
                                                <span className="text-gray-500">{t("payment_enter_day")}</span>
                                        }
                                    </button>
                                )}
                            </div>
                        </div>
                    </div>
                }
            </div>
            <div className="px-3 space-y-1 mt-2 pb-2">
                <span className="font-medium">{t("payment_order_for")}:</span>
                {paymentOneDepositContractType.map((item, index) =>
                    <>
                        <button key={index}
                            className="flex flex-row items-center"
                            onClick={() => { onSelectOptionPaymentOneDeposit(item.type) }}>
                            <Icon path={data?.option_deposit?.option_one_deposit?.type === item.type ? mdiRadioboxMarked : mdiRadioboxBlank}
                                size={"14px"}
                                color={data?.option_deposit?.option_one_deposit?.type === item.type ? Colors.blue[700] : Colors.gray[400]}
                                style={{ marginRight: 8 }} />
                            {item.type !== CONTRACT_DEPOSIT_TYPE.PAY_AT_FURUE_DATE ?
                                <span>{t(item.name)}</span>
                                :
                                data?.option_deposit?.option_one_deposit?.type === CONTRACT_DEPOSIT_TYPE.PAY_AT_FURUE_DATE && data?.option_deposit?.option_one_deposit?.type === item.type ?
                                    <div onClick={(e) => e.stopPropagation()}>
                                        <DatePickerAnt
                                            format="DD/MM/YYYY"
                                            placeholder={t("payment_enter_day")!}
                                            minimumDate={moment().add(1, 'day')}
                                            value={data?.option_deposit?.option_one_deposit?.day ? moment(data?.option_deposit?.option_one_deposit?.day) : undefined}
                                            onChange={(date) => {
                                                onSelectDatePaymentOption(date)
                                            }}
                                        />
                                    </div>
                                    :
                                    <span className="text-gray-500">{t("payment_enter_day")}</span>
                            }

                        </button>
                        {item.type === CONTRACT_DEPOSIT_TYPE.PAY_DEPOSIT_NOW &&
                            data?.option_deposit?.is_deposit &&
                            data?.option_deposit?.option_one_deposit?.type === CONTRACT_DEPOSIT_TYPE.PAY_DEPOSIT_NOW &&
                            data?.option_deposit?.deposit_money_option?.type === CONTRACT_DEPOSIT_TYPE.PAY_DEPOSIT_NOW &&
                            data?.option_deposit?.back_deposit?.type === CONTRACT_DEPOSIT_REFUND_TYPE.DEPOSIT_REFUND_AT_LAST_PERIOD &&
                            <span className="text-red-400">{t("error_deposit")}</span>
                        }
                    </>
                )}
            </div>
        </div>
    )
})