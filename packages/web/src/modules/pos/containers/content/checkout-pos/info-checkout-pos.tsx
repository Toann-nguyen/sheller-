import classNames from "classnames";
import { CURRENCY_MONEY } from "core-assets";
import { currencyFormat, currencyFormatToInt } from "core-common";
import { usePOSOrderContext } from "core-modules";
import { observer } from "mobx-react";
import { useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";

export const InforCheckoutPos = observer(() => {
    const { data } = usePOSOrderContext();
    const { t, i18n, ready } = useTranslation("pos");
    const inputCashRef = useRef<any>(null);

    useEffect(() => {
        const onFocusInput = () => {
            if (inputCashRef && inputCashRef?.current) {
                inputCashRef.current.focus();
            }
        }

        window.eventEmiter.on("eventCustomerCash", onFocusInput);
        return () => {
            window.eventEmiter.off("eventCustomerCash", onFocusInput);
        };
    }, []);

    const onChangeDiscount = (value) => {
        let newValue = value.length === 0 ? 0 : value;
        if (currencyFormatToInt(newValue) > Number(data!.totalAmount) + Number(data!.totalTax)) {
            data!.discount = data!.totalAmount + data!.totalTax;
        } else {
            data!.discount = currencyFormatToInt(newValue)
        }
    }

    const onChangeCash = (value) => {
        let newValue = value.length === 0 ? 0 : value;
        data!.customerCash = currencyFormatToInt(newValue)
    }

    function findFirstRoundedMultiplesForEachDenomination(targetAmount) {
        let firstMultiples: any = [];
        firstMultiples.push(targetAmount);
        const roundedNumber = Math.ceil(targetAmount / 100000) * 100000;

        for (let index = 0; index < 5; index++) {
            let price = 100000 * index;
            let temp = roundedNumber + price;
            if (firstMultiples.includes(temp)) continue;
            firstMultiples.push(temp);
        }

        return firstMultiples;
    }
    const firstMultiples = findFirstRoundedMultiplesForEachDenomination(data.totalPayment);


    return <div className="space-y-3 px-3 pt-5 border-t font-medium pb-2">
        <div className="flex justify-between">
            <span>{t("total_money")} ({data.totalQuantity} {t("product")}): </span>
            <span>{currencyFormat(data.totalAmount)} {CURRENCY_MONEY.VND}</span>
        </div>
        <div className="flex justify-between">
            <span>{t("tax")}:</span>
            <span>{data.totalTax} {CURRENCY_MONEY.VND}</span>
        </div>
        <div className="flex justify-between border-b pb-3">
            <span>{t("discount")}:</span>
            <div className="flex flex-row space-x-2">
                <input
                    placeholder={t('enter_cash')!}
                    onChange={(e) => onChangeDiscount(e.target.value)}
                    value={data?.discount && !isNaN(data?.discount) && String(data?.discount) !== "0" ?
                        currencyFormat(data?.discount) : ""}
                    className={`focus:outline-none bg-transparent focus:ring-2 
                    focus:ring-transparent 
                    w-32 hover:none border-b text-right`}
                />
                <span>{CURRENCY_MONEY.VND}</span>
            </div>
        </div>
        <div className="flex justify-between ">
            <span>{t("customer_pay")}: </span>
            <span className="text-blue-600">{currencyFormat(data.totalPayment)} {CURRENCY_MONEY.VND}</span>
        </div>
        <div className="flex justify-between border-b text-gray-500 pb-3">
            <span>{t("customer_money")}: </span>
            <div className="flex flex-row space-x-2 text-gray-700">
                <input
                    ref={inputCashRef}
                    placeholder={t('enter_cash')!}
                    onChange={(e) => onChangeCash(e.target.value)}
                    value={data?.customerCash && !isNaN(data?.customerCash) && String(data?.customerCash) !== "0" ?
                        currencyFormat(data?.customerCash) : ""}
                    className={`focus:outline-none bg-transparent focus:ring-2 
                    focus:ring-transparent 
                    w-32 hover:none border-b text-right`}
                />
                <span>{CURRENCY_MONEY.VND}</span>
            </div>
        </div>
        {data.totalPayment > 0 ?
            <div className=" border-b pb-3 grid grid-cols-3 gap-x-4 gap-y-2">
                {firstMultiples.map((value, index) => (
                    <button key={index} onClick={() => { data.customerCash = value }}
                        className={classNames("px-2 text-xs py-1 border border-green-200 rounded-full hover:bg-green-600 hover:text-white bg-green-50", { "bg-green-600 text-white": data.customerCash === value })} >
                        {currencyFormat(value)}
                    </button>
                ))}
            </div>
            :
            <div className=" border-b pb-3 grid grid-cols-3 gap-x-4 gap-y-2">
                <button onClick={() => { data.customerCash = 50000 }}
                    className={classNames("px-2 text-xs py-1 border border-green-200 rounded-full hover:bg-green-600 hover:text-white bg-green-50", { "bg-green-600 text-white": data.customerCash === 50000 })} >
                    50.000
                </button>
                <button onClick={() => { data.customerCash = 100000 }}
                    className={classNames("px-2 text-xs py-1 border border-green-200 rounded-full hover:bg-green-600 hover:text-white bg-green-50", { "bg-green-600 text-white": data.customerCash === 100000 })} >
                    100.000
                </button>
                <button onClick={() => { data.customerCash = 200000 }}
                    className={classNames("px-2 text-xs py-1 border border-green-200 rounded-full hover:bg-green-600 hover:text-white bg-green-50", { "bg-green-600 text-white": data.customerCash === 200000 })} >
                    200.000
                </button>
                <button onClick={() => { data.customerCash = 500000 }}
                    className={classNames("px-2 text-xs py-1 border border-green-200 rounded-full hover:bg-green-600 hover:text-white bg-green-50", { "bg-green-600 text-white": data.customerCash === 500000 })}>
                    500.000
                </button>
                <button onClick={() => { data.customerCash = 800000 }}
                    className={classNames("px-2 text-xs py-1 border border-green-200 rounded-full hover:bg-green-600 hover:text-white bg-green-50", { "bg-green-600 text-white": data.customerCash === 800000 })}>
                    800.000
                </button>
                <button onClick={() => { data.customerCash = 1000000 }}
                    className={classNames("px-2 text-xs py-1 border border-green-200 rounded-full hover:bg-green-600 hover:text-white bg-green-50", { "bg-green-600 text-white": data.customerCash === 1000000 })}>
                    1.000.000
                </button>
            </div>
        }
        <div className="flex justify-between">
            <span>{t("excess_money_customers")}: </span>
            <span>{currencyFormat(data.totalCashback)} {CURRENCY_MONEY.VND}</span>
        </div>

    </div>

})