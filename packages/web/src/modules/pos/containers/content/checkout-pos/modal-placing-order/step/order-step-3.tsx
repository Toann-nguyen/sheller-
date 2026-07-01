import { mdiRadioboxBlank, mdiRadioboxMarked } from "@mdi/js";
import { Icon } from "@mdi/react";
import classNames from "classnames";
import { CURRENCY_MONEY } from "core-assets";
import { currencyFormat } from "core-common";
import { useCretateOrderProductInPosContext } from "core-modules";
import { ORDER_PAY_TYPE, SHIPPING_FEE_BUYER_PAY_FOR_TYPE, SHIPPING_TYPE, dataDelivery, dataPaymentType } from "core-server";
import { useCoreStores } from "core-store";
import { observer } from "mobx-react";
import { useRef } from "react";
import { useTranslation } from "react-i18next";
import { SelectAddressTaxModal } from "src/modules/sale/containers/detail-order/select-address-tax-modal/select-address-tax-modal";
import { Colors } from "web-assets";
import { dataMesurement } from "web-common";
import { CheckBox, IconBase, ImageView } from "web-components";
import { CaculatorPaymentDeposit } from "../create-order/payments/caculator-payment-deposit";
import { CaculatorPaymentOneDeposit } from "../create-order/payments/caculator-payment-one-deposit";
import { OptionVat } from "./option-vat";

export const OrderStep3 = observer(() => {
    const [t, i18n, ready] = useTranslation("order", { keyPrefix: 'create_order' });
    const { data } = useCretateOrderProductInPosContext();
    const taxModalRef = useRef<any>()
    const { cacheStore } = useCoreStores()

    // let addressStore: any = undefined;
    // if (data?.shipping_type === SHIPPING_TYPE.AT_STORE) {
    //     addressStore = cacheStore.listPOSAddress.find(x => x.id === data?.receive_at_pos_id);
    // }
    // let vendor: any = undefined;
    // if (data?.ship_vendor_id) {
    //     vendor = cacheService.listShipVendors.find(x => x.code === data.ship_vendor_id);
    // }

    const onSelectOptionPayment = (item: ORDER_PAY_TYPE) => {
        data!.option_deposit!.data_deposit = [];
        data!.option_payment = item;
    }

    const returnChangeActionAName = () => {
        return dataDelivery.find(el => el.id === data?.shipping_type)?.name
    }

    const returnMesurement = (id?: number) => {
        let name = dataMesurement.find(item => item.id === id)?.name || ""
        return t(name)
    }

    return <div className="w-full min-h-[300px] h-full border-t">

        <div className="flex flex-col gap-2 px-3 mt-3 ">
            <div className="flex flex-col gap-2">
                <div className="flex flex-row justify-between items-center">
                    <span className="font-medium text-lmd">{t("sales_warehouse_point")}</span>
                </div>
            </div>
            <div className="flex flex-row bg-gray-50 px-3 py-2 rounded justify-between items-center">
                <div className="flex flex-col">
                    <span className="text-lmd text-gray-900 font-medium">{data?.seller_location?.name}</span>
                    <span className="text-lmd text-gray-700">{data?.seller_location?.address}, {data?.seller_location?.ward}, {data?.seller_location?.province}, {data?.seller_location?.district}</span>
                </div>
            </div>
        </div>

        <div className="flex flex-col gap-2 p-3">
            <div className="flex flex-row justify-between items-center">
                <span className="font-medium text-lmd">{t("shipping_infomation")}</span>
                <span
                    className="flex flex-row gap-2 items-center text-lmd">
                    <span>{t(returnChangeActionAName() || "")}</span>
                </span>
            </div>
            {!data?.active_select_address &&
                <>
                    <>
                        {data?.shipping_type == SHIPPING_TYPE.AT_STORE &&
                            <div className="flex flex-row bg-gray-50 px-3 py-2 rounded justify-between items-center">
                                <div className="flex flex-col">
                                    <span className="text-lmd text-gray-900 font-medium">{t("recipient")}: {data.buyer_infor.name} {data.buyer_infor.phone_number}</span>
                                    <span className="text-lmd text-gray-900 font-medium">{data.pos?.name}</span>
                                    <span className="text-lmd text-gray-700">{t("address")}: {data?.pos?.address}, {data.pos?.ward}, {data.pos?.province}, {data.pos?.district}</span>
                                </div>
                            </div>
                        }
                        {data?.shipping_type == SHIPPING_TYPE.AT_WAREHOUSE &&
                            <div className="flex flex-row bg-gray-50 px-3 py-2 rounded justify-between items-center">
                                <div className="flex flex-col">
                                    <span className="text-lmd text-gray-900 font-medium">{t("recipient")}: {data.buyer_infor.name} {data.buyer_infor.phone_number}</span>
                                    <span className="text-lmd text-gray-900 font-medium">{data.warehouse?.name}</span>
                                    <span className="text-lmd text-gray-700">{t("address")}: {data.warehouse?.address}, {data.warehouse?.ward?.name}, {data.warehouse?.province?.name}, {data.warehouse?.district?.name}</span>
                                </div>
                            </div>
                        }
                        {data?.shipping_type == SHIPPING_TYPE.BY_VENDOR &&
                            <div className="flex flex-row bg-gray-50 px-3 py-2 rounded justify-between items-center">
                                <div className="flex flex-col">
                                    <span className="text-lmd text-gray-900 font-medium">{t("recipient")} {data.address_shipping?.name} {data.address_shipping?.phone_number}</span>
                                    <span className="text-lmd text-gray-700">{t("address")}: {data.address_shipping?.address}, {data.address_shipping?.ward}, {data.address_shipping?.province}, {data.address_shipping?.district}</span>
                                </div>
                            </div>
                        }
                    </>
                </>
            }
        </div>

        {data?.shipping_type === SHIPPING_TYPE.BY_VENDOR &&
            <>
                {!data.require_shipping_policy ?
                    <div className="flex flex-col gap-2 px-3 mt-3">
                        <div className="flex flex-col gap-2">
                            <div className="flex flex-row gap-2 items-center">
                                <span className="font-medium text-lmd">{t("applied_shipping_policy")}: </span>
                            </div>
                        </div>
                        <div className={classNames('flex flex-row justify-between h-[52px] items-center py-2 px-3 gap-3 bg-gray-50',
                        )}>
                            <div className='flex items-center'>
                                <div className='flex flex-col'>
                                    <span>{data.shipping_policy_selected?.policy_name}</span>
                                </div>
                            </div>
                            <div className='flex flex-row'>
                                <div className='space-x-1'>
                                    <span>{currencyFormat(data.shipping_policy_selected?.shipping_price_policy?.transportation_costs_price)}</span>
                                    <span>{(data.shipping_policy_selected?.shipping_price_policy?.currency_unit)}</span>
                                </div>
                                {data.shipping_policy_selected?.shipping_price_policy?.transportation_costs_unit && <span className='mx-1'>/</span>}
                                <span>{returnMesurement(data.shipping_policy_selected?.shipping_price_policy?.transportation_costs_unit)}</span>
                            </div>
                        </div>
                    </div>
                    :
                    <div className="flex flex-col gap-2 px-3 mt-3">
                        <div className="flex flex-col gap-2">
                            <div className="flex flex-row gap-2 items-center">
                                <span className="font-medium text-lmd">{t("applied_shipping_policy")}: {t("shipping_policy_applied")}</span>
                            </div>
                        </div>
                    </div>
                }
            </>

        }

        {data?.shipping_type == SHIPPING_TYPE.BY_VENDOR &&
            <>
                {
                    data.require_shipping ?
                        <div className="flex flex-col gap-2 px-3">
                            <div className="flex flex-row ">
                                <span className="font-medium text-lmd">{t("shipping_partner")}</span>
                            </div>
                            <div className="flex flex-row gap-3">
                                <div className="w-[118px] h-[65px] border flex flex-col items-center justify-center px-2">
                                    {data?.shippign_vendor?.image_ids ? <ImageView
                                        className="w-full  object-contain"
                                        id={data?.shippign_vendor?.image_ids[0]}
                                    />
                                        :
                                        <img
                                            className="w-full h-full object-contain"
                                            src="/images/logo.png"
                                        />
                                    }
                                </div>
                                <div className="flex flex-col text-lmd gap-1.5">
                                    <span className="text-gray-700 ">{t("seller")}: {currencyFormat(data?.shipping_fee_for_seller)} {CURRENCY_MONEY.VND}</span>
                                    <span className="text-gray-700 ">{t("buyer")}: {currencyFormat(data?.shipping_fee_for_buyer)} {CURRENCY_MONEY.VND}</span>
                                    {data!.shipping_fee_in_separate_bill && <span>{t("export_bill_shipping")}</span>}
                                </div>
                            </div>
                        </div>
                        :
                        <div className="flex flex-col gap-2 px-3 mt-3">
                            <div className="flex flex-row ">
                                <span className="font-medium text-lmd">{t("shipping_partner")}: {t("no_specific_shipping_request")}</span>
                            </div>
                        </div>
                }
            </>
        }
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
        <div className="p-3 border-b">
            <div className="flex flex-row justify-between">
                <CheckBox
                    size="md"
                    primary
                    checked={data!.export_vat}
                    label={t('export_vat')!}
                    onChange={(value) => {
                        data!.export_vat = value;
                        data!.active_select_vat = value
                    }}
                />
                {data!.export_vat && !data!.active_select_vat && data?.tax_address?.id && <button
                    onClick={() => data!.active_select_vat = !data?.active_select_vat}
                    className="text-blue-400 text-lmd">
                    {t("exchange")}
                </button>}
            </div>
            {data?.export_vat && data?.tax_address && !data?.active_select_vat &&
                <div className="flex flex-col bg-blue-50 py-2 px-2.5  gap-1 justify-between">
                    <span className="text-llg font-medium">{data?.tax_address?.tax_code} - {data?.tax_address?.business_name}</span>
                    <span>{data?.tax_address?.address} {data.tax_address.ward} {data.tax_address.district} {data.tax_address.province
                    }</span>
                    {Boolean(data.tax_address.is_default) && <div className="flex flex-row items-center text-blue-600 gap-1">
                        <IconBase
                            icon="flag-outline"
                            size={14}
                            color={Colors.blue[600]}
                        />
                        <span className="text-blue">{t("default_address")}</span>
                    </div>}
                </div>
            }
            {
                data?.active_select_vat && <OptionVat />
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