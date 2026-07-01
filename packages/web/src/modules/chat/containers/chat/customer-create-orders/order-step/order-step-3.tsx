import { mdiRadioboxBlank, mdiRadioboxMarked } from "@mdi/js";
import { Icon } from "@mdi/react";
import classNames from "classnames";
import { CURRENCY_MONEY } from "core-assets";
import { currencyFormat } from "core-common";
import { useCustomerCretateOrderProductContext } from "core-modules";
import { ORDER_PAY_TYPE, SHIPPING_FEE_BUYER_PAY_FOR_TYPE, SHIPPING_TYPE, dataPaymentType } from "core-server";
import { cacheService } from "core-service";
import { useCoreStores } from "core-store";
import { observer } from "mobx-react";
import { useRef } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { CheckBox } from "web-components";
import { SelectAddressTaxModal } from "./select-address-tax-modal/select-address-tax-modal";
import { CaculatorPaymentDeposit } from "./step-3/caculator-payment-deposit";
import { CaculatorPaymentOneDeposit } from "./step-3/caculator-payment-one-deposit";

export const OrderStep3 = observer(() => {
    const [t, i18n, ready] = useTranslation("order", { keyPrefix: 'create_order' });
    const { data } = useCustomerCretateOrderProductContext();
    const taxModalRef = useRef<any>()
    const { cacheStore } = useCoreStores()

    let addressStore: any = undefined;
    if (data?.shipping_type === SHIPPING_TYPE.AT_STORE) {
        addressStore = cacheStore.listPOSAddress.find(x => x.id === data?.receive_at_pos_id);
    }
    let vendor: any = undefined;
    if (data?.ship_vendor_id) {
        vendor = cacheService.listShipVendors.find(x => x.code === data.ship_vendor_id);
    }

    const onSelectOptionPayment = (item: ORDER_PAY_TYPE) => {
        data!.option_deposit!.data_deposit = [];
        data!.option_payment = item;
    }

    return <div className="w-full min-h-[300px] h-full border-t">
        <div className="p-3">
            <span className="font-medium text-llg">{t("shipping_infomation")}</span>
            {data?.shipping_type === SHIPPING_TYPE.AT_STORE &&
                <div className="flex flex-col">
                    <span className="">{t("at_store")} <span className="text-blue-600">({addressStore?.name})</span></span>
                    <span className="text-xs">{t("address")}: {addressStore?.address}, {addressStore?.ward}, {addressStore?.district}, {addressStore?.province}</span>
                </div>
            }
            {data?.shipping_type === SHIPPING_TYPE.BY_VENDOR &&
                <div className="flex flex-col">
                    <span className="">{t("by_vendor")} <span className="text-blue-600">({vendor?.name})</span></span>
                    <span>{data?.address_shipping?.name}</span>
                    <span className="text-xs">{t("address")}: {data?.address_shipping?.address}, {data?.address_shipping?.ward}, {data?.address_shipping?.district}, {data?.address_shipping?.province}</span>
                </div>
            }
        </div>
        <div className="pt-6 px-3 pb-3 border-b">
            <div className="flex flex-row items-center justify-between">
                <span className="text-lg font-medium">{t("full_information_payment")}</span>
            </div>
            <div className="flex flex-row items-center justify-between">
                <span>{t("total_amount_product")} </span>
                <span>{currencyFormat(data?.total_price)} {CURRENCY_MONEY.VND}</span>
            </div>
            <div className="flex flex-row items-center justify-between">
                <span>{t("tax_fee")}</span>
                <span>{currencyFormat(data?.totalTax)} {CURRENCY_MONEY.VND}</span>
            </div>
            {data?.shipping_fee_buyer_pay_type === SHIPPING_FEE_BUYER_PAY_FOR_TYPE.SELLER &&
                <div className="flex flex-row items-center justify-between">
                    <span>{t("shipping_fee_pay")}</span>
                    <span>{currencyFormat(data?.shipping_fee_for_buyer)} {CURRENCY_MONEY.VND}</span>
                </div>
            }
            <div className="flex flex-row items-center justify-between pb-2">
                <span>{t("discount")}</span>
                <span>{currencyFormat(data?.total_discount)} {CURRENCY_MONEY.VND}</span>
            </div>

            <div className="flex flex-row items-center justify-between text-lg font-medium border-t pt-2">
                <span>{t("total")}</span>
                <span>{currencyFormat(data?.total_payment_price)} {CURRENCY_MONEY.VND}</span>
            </div>
        </div>
        {data?.shipping_fee_buyer_pay_type === SHIPPING_FEE_BUYER_PAY_FOR_TYPE.SELLER &&
            <div className="p-3 border-b">
                <CheckBox label={t("export_bill_shipping")!} onChange={() => {
                    data!.shipping_fee_in_separate_bill = !data.shipping_fee_in_separate_bill;
                }}
                    checked={data.shipping_fee_in_separate_bill}
                />
            </div>
        }
        <div className="p-3 border-b">
            <CheckBox label={t('export_vat')!}
                onChange={() => {
                    if (!data?.export_vat && !data?.tax_address) {
                        taxModalRef.current.open();
                    }
                    data!.export_vat = !data?.export_vat;

                }}
                checked={data?.export_vat}
            />
            {data?.export_vat && data?.tax_address &&
                <div className="flex flex-row bg-blue-100 p-2 justify-between">
                    <div className="">
                        <span>{data?.tax_address?.tax_code} - {data?.tax_address?.business_name}</span>
                        <span>{data?.tax_address?.address}</span>
                    </div>
                    <button onClick={() => taxModalRef.current.open()}>
                        <span className="text-blue-500">{t("change")}</span>
                    </button>
                </div>
            }
        </div>
        <div className="">
            <div className="px-3 py-2">
                <span className="font-medium">{t('payment_plan')}</span>
            </div>
            <div className="px-3">
                {dataPaymentType.map((item, index) =>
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
                            <span className="font-medium">{t(item.name)} {item.type === ORDER_PAY_TYPE.PAYOFF ? `(${currencyFormat(data?.total_payment_price_plan)} ${CURRENCY_MONEY.VND})` : ""}</span>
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
        <SelectAddressTaxModal ref={taxModalRef} />
    </div >
})