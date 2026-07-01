import { mdiMinus, mdiPlus, mdiRadioboxBlank, mdiRadioboxMarked } from "@mdi/js";
import { Icon } from "@mdi/react";
import classNames from "classnames";
import { CURRENCY_MONEY } from "core-assets";
import { currencyFormat, currencyFormatRound, currencyFormatToInt } from "core-common";
import { CONTRACT_DEPOSIT_REFUND_TYPE, CONTRACT_DEPOSIT_TYPE } from "core-model";
import { useCreateContractssContext } from "core-modules";
import { dataBackDepositContract, dataTimePaymentDepositContract } from "core-server";
import { observer } from "mobx-react";
import moment from "moment";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { DatePickerAnt } from "web-components";

export const CaculatorPaymentDeposit = observer(() => {
    const [t, i18n, ready] = useTranslation("order", { keyPrefix: 'create_order' });
    const { data, } = useCreateContractssContext();
    const [showDeposit, setShowDeposit] = useState(false);
    let total_payment_price = data?.contract_value || 0;

    useEffect(() => {
        if (data?.option_deposit!.data_deposit.length === 0 || data?.option_deposit!.data_deposit.find(x => x.price === 0)) {
            data!.option_deposit!.total_pay = 2
            buildDataDeposit();
        }
    }, [])

    useEffect(() => {
        buildDataDeposit();
    }, [data?.shipping_fee_in_separate_bill])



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
                day: data?.option_deposit!.data_deposit[0].day,
            }
        }
        // buildDataDeposit();
    }

    const onSelectTimeOptionPaymentDeposit = (item: CONTRACT_DEPOSIT_TYPE) => {

        if (item === CONTRACT_DEPOSIT_TYPE.PAY_AT_FURUE_DATE)
            data!.option_deposit!.deposit_money_option = {
                day: undefined,
                type: item,
            }

        else if (item === CONTRACT_DEPOSIT_TYPE.PAY_DEPOSIT_AT_FIRST_PERIOD) {
            data!.option_deposit!.deposit_money_option = {
                day: data?.option_deposit!.data_deposit[0].day,
                type: item,
            }
        } else {
            data!.option_deposit!.deposit_money_option = {
                type: item,
                day: moment().valueOf(),
            }
        }
    }


    const buildDataDeposit1 = () => {
        data!.option_deposit!.data_deposit = [];
        let totalPriceTemp = total_payment_price;
        let priceItem = 0;
        let lastPrice = 0;
        if (String(totalPriceTemp).length >= 6) {
            // if (totalPriceTemp % data?.option_deposit!.total_pay !== 0) {
            let priceTemp = Math.round(totalPriceTemp / 1000000)
            let priceMod: any = priceTemp / data!.option_deposit!.total_pay;
            priceItem = priceMod.toFixed(1) * 1000000;
            lastPrice = totalPriceTemp - (priceItem * (data!.option_deposit!.total_pay - 1));
            // } else {
            //     priceItem = totalPriceTemp / data?.option_deposit!.total_pay;
            //     lastPrice = priceItem;
            // }
        }
        for (let index = 0; index < data!.option_deposit!.total_pay; index++) {
            let depositDay;
            if (index === data!.option_deposit!.total_pay - 1)
                depositDay = {
                    day: moment().add('month', index).valueOf(),
                    price: lastPrice,
                }
            else
                depositDay = {
                    day: moment().add('month', index).valueOf(),
                    price: priceItem,
                }

            data!.option_deposit!.data_deposit = [...data!.option_deposit!.data_deposit, depositDay]
        }
    }

    const buildDataDeposit = () => {
        // Khởi tạo mảng data deposit
        data!.option_deposit!.data_deposit = [];
        let totalPriceTemp = total_payment_price;
        let totalPay = data!.option_deposit!.total_pay;
        let roundedPrices: any = [];
        let totalRoundedPrice = 0;

        // Hàm làm tròn đến đơn vị hàng nghìn
        const roundToThousands = (price) => {
            return Math.round(price / 1000) * 1000;
        };

        // Tính toán và làm tròn số tiền cho mỗi kỳ trả góp
        for (let index = 0; index < totalPay; index++) {
            let price: any = roundToThousands(totalPriceTemp / totalPay);
            roundedPrices.push(price);
            totalRoundedPrice += price;
        }

        // Tính số tiền lẻ còn lại
        let remainder = totalPriceTemp - totalRoundedPrice;

        // Điều chỉnh số tiền lẻ vào kỳ cuối cùng
        if (remainder !== 0) {
            roundedPrices[totalPay - 1] += remainder;
            // Làm tròn lại số tiền của kỳ cuối cùng sau khi thêm số dư
            roundedPrices[totalPay - 1] = roundToThousands(roundedPrices[totalPay - 1]);
        }

        // Tạo các đối tượng ngày trả góp và thêm vào mảng data_deposit
        for (let index = 0; index < totalPay; index++) {
            let depositDay = {
                day: moment().add(index, 'month').valueOf(),
                price: roundedPrices[index],
            };
            data!.option_deposit!.data_deposit = [...data!.option_deposit!.data_deposit, depositDay];
        }

        // Đảm bảo tổng số tiền không vượt quá total_payment_price
        // Nếu vượt quá, điều chỉnh lại giá trị kỳ cuối cùng
        let finalTotal = roundedPrices.reduce((sum, price) => sum + price, 0);
        if (finalTotal > total_payment_price) {
            roundedPrices[totalPay - 1] -= (finalTotal - total_payment_price);
            // Cập nhật lại đối tượng ngày trả góp cuối cùng
            data!.option_deposit!.data_deposit[totalPay - 1].price = roundedPrices[totalPay - 1];
        }
    };



    const onSelectDeposit = (value) => {
        if (!value) {
            data!.option_deposit!.deposit_money = 0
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
        }
        setShowDeposit(value)
        buildDataDeposit();
    }

    const onChangePriceDepositItem = (item, value, index) => {
        let total_amount = 0;
        data?.option_deposit!.data_deposit.forEach((element, i) => {
            if (index !== i)
                total_amount += Number(element.price)
        });
        let free_amount = total_payment_price - total_amount;
        let price = currencyFormatToInt(value)
        if (free_amount < price)
            item.price = Number(free_amount);
        else {
            item.price = Number(price);
        }
    }

    const onSelectDateDeposit = (value) => {
        data!.option_deposit!.deposit_money_option!.day = value.valueOf();
        if (data?.option_deposit?.back_deposit.type === CONTRACT_DEPOSIT_REFUND_TYPE.REFUND_AT_DATE
            && moment(data?.option_deposit?.back_deposit.day).format('DDMMYYYY') === moment(data?.option_deposit!.deposit_money_option!.day).format('DDMMYYYY')) {
            data!.option_deposit!.back_deposit.day = undefined;
        }
        if (moment(data?.option_deposit!.deposit_money_option!.day).format('DDMMYYYY') === moment(data?.option_deposit!.data_deposit[0]!.day).format('DDMMYYYY')) {
            data!.option_deposit!.deposit_money_option.type = CONTRACT_DEPOSIT_TYPE.PAY_DEPOSIT_AT_FIRST_PERIOD;
        }
    }

    const onSelectDate = (item, index, date) => {
        item.day = date.valueOf();
        for (let i = index + 1; i < data!.option_deposit!.total_pay; i++) {
            if (i > 0 && data!.option_deposit!.data_deposit[i].day < data!.option_deposit!.data_deposit[i - 1].day) {
                data!.option_deposit!.data_deposit[i].day = moment(item.day).add('month', i).valueOf()
            }
        }
        if (data?.option_deposit!.is_deposit) {
            if (index === 0) {
                if (data?.option_deposit!.deposit_money_option.type === CONTRACT_DEPOSIT_TYPE.PAY_DEPOSIT_AT_FIRST_PERIOD) {
                    data!.option_deposit!.deposit_money_option.day = date.valueOf();
                }
                if (moment(data?.option_deposit!.deposit_money_option.day).format('DDMMYYYY') === moment(date).format('DDMMYYYY')) {
                    data!.option_deposit!.deposit_money_option.type = CONTRACT_DEPOSIT_TYPE.PAY_DEPOSIT_AT_FIRST_PERIOD
                }
            }
            if (index + 1 === data?.option_deposit!.total_pay && data?.option_deposit!.back_deposit.type === CONTRACT_DEPOSIT_REFUND_TYPE.DEPOSIT_REFUND_AT_LAST_PERIOD) {
                data!.option_deposit!.deposit_money_option.day = date.valueOf();

            }
        }
    }

    const renderSelectDateBackDeposit = () => {
        let minimumDate = new Date(moment(data?.option_deposit!.deposit_money_option!.day).add('day', 1).valueOf())
        let dateSelect: any = undefined;
        if (data?.option_deposit?.back_deposit.day) {
            dateSelect = moment(data?.option_deposit?.back_deposit.day);
        } else {
            dateSelect = minimumDate;
        }
        return <div>
            <DatePickerAnt
                format="DD/MM/YYYY"
                placeholder={t("payment_enter_day")!}
                minimumDate={moment(minimumDate)}
                value={moment(dateSelect)}
                onChange={(date) => {
                    onSelectDateBackDeposit(date)
                }}
                showIcon={false}
            />
        </div>
    }

    const onSelectDateBackDeposit = (value) => {
        data!.option_deposit!.back_deposit!.day = value.valueOf();
        if (moment(data?.option_deposit!.back_deposit!.day).format('DDMMYYYY') === moment(data?.option_deposit!.data_deposit[data?.option_deposit!.total_pay - 1]!.day).format('DDMMYYYY')) {
            data!.option_deposit!.back_deposit.type = CONTRACT_DEPOSIT_REFUND_TYPE.DEPOSIT_REFUND_AT_LAST_PERIOD;
        }
    }

    const renderItemDeposit = (item, index) => {
        let debt_amount = 0;
        data?.option_deposit!.data_deposit.forEach((element, i) => {
            if (index > i) {
                debt_amount += Number(element.price)
            }
        });
        debt_amount = total_payment_price - debt_amount;
        debt_amount = debt_amount - Number(item.price);

        let minimumDate = new Date();
        if (index > 0) {
            let prevDate = data?.option_deposit!.data_deposit[index - 1].day
            minimumDate = new Date(Number(prevDate) + 86400000);
        }
        return <div key={index} className="flex flex-row items-center">
            <div className="flex flex-row items-center">
                <span className="flex-none">{t('plan')} {index + 1}:</span>
                <DatePickerAnt
                    format="DD/MM/YYYY"
                    placeholder={t("payment_enter_day")!}
                    minimumDate={moment(minimumDate).startOf('date')}
                    value={moment(item.day)}
                    onChange={(date) => {
                        onSelectDate(item, index, date)
                    }}
                    showIcon={false}
                />

            </div>
            <div className="flex flex-row items-center space-x-2">
                <input
                    value={currencyFormatRound(item.price)}
                    onChange={(e) => onChangePriceDepositItem(item, e.target.value, index)}
                    className={classNames(`focus:outline-none bg-transparent focus:ring-2 
                                focus:ring-transparent 
                                w-28 hover:none border-b text-right`,
                    )}
                />
                <span>{CURRENCY_MONEY.VND}</span>
            </div>
        </div>
    }


    return (
        <div className="">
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
                                                <span>{t("payment_enter_day")}</span>

                                        }
                                    </button>
                                </div>
                            )}

                        </div>
                    </div>
                    <div>
                        <span className="font-medium">{t('back_deposit_for')}:</span>
                        {dataBackDepositContract.map((item, index) =>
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
                                        <span>{t("payment_enter_day")}</span>
                                }
                            </button>
                        )}
                    </div>
                </div>
            }
            <div className="px-3 space-y-1 mt-2 pb-2">
                <div className="flex flex-row items-center space-x-2">
                    <span>{t('plan_payment')}:</span>
                    <button
                        onClick={() => {
                            data!.option_deposit!.total_pay = data!.option_deposit!.total_pay - 1;
                            buildDataDeposit()
                        }}
                        className="w-5 h-6 border rounded flex justify-center items-center"
                        disabled={data?.option_deposit!.total_pay === 2}
                    >
                        <Icon path={mdiMinus} size={"14px"} />
                    </button>
                    <span>
                        {data?.option_deposit?.total_pay}
                    </span>
                    <button
                        className="w-5 h-6 border rounded flex justify-center items-center"
                        onClick={() => {
                            data!.option_deposit!.total_pay = data!.option_deposit!.total_pay + 1;
                            buildDataDeposit()
                        }}
                        disabled={data?.option_deposit!.total_pay === 8}
                    >
                        <Icon path={mdiPlus} size={"14px"} />
                    </button>
                </div>
                <div>
                    {data?.option_deposit!.data_deposit.map((item, index) =>
                        renderItemDeposit(item, index)
                    )}
                </div>
            </div>
        </div>
    )
})