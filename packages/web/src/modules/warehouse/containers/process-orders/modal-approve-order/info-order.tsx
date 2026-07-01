import { Tabs } from "antd";
import { CURRENCY_MONEY } from "core-assets";
import { currencyFormat } from "core-common";
import { IBill, IOrder, SHIPPING_TYPE, datFeeShippingFor, dataPeoplePaymentShipping } from "core-server";
import { observer } from "mobx-react";
import moment from "moment";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { IconBase, ImageView } from "web-components";
interface IProps {
    order: IOrder;
    bills: IBill[];
}
export const InfoOrder = observer(({ order, bills }: IProps) => {
    const [t] = useTranslation("process_order", { keyPrefix: "modal_action_process" })

    let shipVendor = order.shipping_vendor;
    let people_pay_shipping = dataPeoplePaymentShipping.find(x => x.id === order.shipping_fee_pay_type);
    let shipping_fee_buyer_pay_type = datFeeShippingFor.find(x => x.id === order.shipping_fee_buyer_pay_type)

    return <div className="h-[150px]">
        <Tabs
            tabBarStyle={{ margin: 0, height: 32, borderBottomWidth: 1, }}
        >
            <Tabs.TabPane tab={t("shipping")}
                key={"0"}
            >
                {order.shipping_type === SHIPPING_TYPE.AT_STORE &&
                    <div className="flex flex-col  h-full justify-center items-center">
                        <IconBase icon="delivery-outline" size={60} color={Colors.gray[500]} />
                        <span className="text-gray-500">{t("no_shipping")}</span>
                    </div>
                }
                {order.shipping_type === SHIPPING_TYPE.BY_VENDOR &&
                    <div className="flex flex-row">
                        <div className="flex flex-col w-1/2">
                            <span className="text-gray-700 font-medium">{t("shipping_vendor")}</span>
                            <div className="flex flex-row items-center space-x-2">
                                {shipVendor?.image_ids && shipVendor?.image_ids.length > 0 &&
                                    <ImageView id={shipVendor?.image_ids[0]} className="w-[60px] h-[60px]" />
                                }
                                <span className="text-gray-900">{shipVendor?.name}</span>
                            </div>
                        </div>
                        <div className="flex flex-col w-1/2 text-gray-700">
                            <span className=" font-medium">{t("shipping_fee_pay")}</span>
                            <div className="flex flex-row justify-between items-center">
                                <span>{t("shipping_fee")}</span>
                                <span className="font-medium">{currencyFormat(Number(order.shipping_fee?.total_fee || 0))} {CURRENCY_MONEY.VND}</span>
                            </div>
                            <div className="flex flex-row justify-between items-center">
                                <span>{t("user_pay_fee_shipping")}</span>
                                {people_pay_shipping &&
                                    <span className="font-medium">{t(people_pay_shipping?.name)}</span>
                                }
                            </div>

                            {shipping_fee_buyer_pay_type &&
                                <div className="flex flex-row justify-between items-center">
                                    <span>{t("payment_method_shipping")}</span>
                                    {shipping_fee_buyer_pay_type &&
                                        <span className="font-medium">{t(shipping_fee_buyer_pay_type.name)}</span>
                                    }
                                </div>
                            }
                            {order.shipping_fee?.buyer_fee &&
                                <div className="flex flex-row justify-between items-center">
                                    <span>{t("buyer_pay_shipping")}</span>
                                    <span className="font-medium">{currencyFormat(Number(order.shipping_fee?.buyer_fee))} {CURRENCY_MONEY.VND}</span>
                                </div>
                            }
                            {order.shipping_fee?.seller_fee &&
                                <div className="flex flex-row justify-between items-center">
                                    <span>{t("saler_pay_shipping")}</span>
                                    <span className="font-medium">{currencyFormat(Number(order.shipping_fee?.seller_fee))} {CURRENCY_MONEY.VND}</span>
                                </div>
                            }
                        </div>
                    </div>
                }
            </Tabs.TabPane>
            <Tabs.TabPane tab={t("bills")}
                key={"1"}
            >
                <div className="flex flex-col overflow-y-auto min-h-0 py-1">
                    {bills.map((item) =>
                        <div className="flex flex-row">
                            <span className="w-1/5">{item.code}</span>
                            <span className="w-2/5">{item.title}</span>
                            <span className="w-1/5">{moment(item.payment_date).format('DD/MM/YYYY')}</span>
                            <span className="w-1/5">{currencyFormat(item.amount)}</span>
                        </div>
                    )}
                </div>
            </Tabs.TabPane>
            <Tabs.TabPane tab={t("vat")}
                key={"2"}
            >
                {order.tax_address ?
                    <div className="p-3">
                        <span className="font-medium">{t("export_vat")}</span>
                        <div className="bg-blue-100 p-3 flex flex-col">
                            <span className="font-medium">{order.tax_address.business_name}</span>
                            <span className="text-gray-500">{order.tax_address.address}, {order.tax_address.ward}, , {order.tax_address.district}, {order.tax_address.province}</span>
                        </div>
                    </div>
                    :
                    <div className="flex flex-col h-full justify-center items-center">
                        <IconBase icon="vat-outline" size={60} color={Colors.gray[500]} />
                        <span className="text-gray-500">{t("not_export_vat")}</span>
                    </div>
                }
            </Tabs.TabPane>
        </Tabs>
    </div>
})