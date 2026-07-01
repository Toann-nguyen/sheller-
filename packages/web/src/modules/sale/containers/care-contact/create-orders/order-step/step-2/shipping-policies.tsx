import { useCretateOrderProductContext } from "core-modules";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { CheckBox } from "web-components";
import { ListShippingPolicies } from "./list-shipping-policies";

export const ShippingPolicies = observer(() => {
    const [t, i18n, ready] = useTranslation("order", { keyPrefix: 'create_order' });
    const { data } = useCretateOrderProductContext();

    const hanldCheckShippingPolicy = () => {
        data!.require_shipping_policy = !data?.require_shipping_policy;
        if (data!.require_shipping_policy) {
            data!.shipping_policy_selected = undefined;
            data!.require_shipping = false;
            data!.shipping_fee = 0;
            data!.ship_vendor_id = undefined;
            data!.shippign_vendor = undefined;
            data!.shipping_fee_pay_type = undefined;
            data!.shipping_fee_buyer_pay_type = undefined;
            data!.shipping_fee_in_separate_bill = undefined;
        }
    }

    return <div className="flex flex-col gap-2">
        <div className="flex flex-row h-11 items-center justify-between px-3 border-b">
            <div className="flex flex-row space-x-2 items-center">
                <span className="font-medium text-lmd">{t("applied_shipping_policy")}</span>
            </div>
            <CheckBox
                size="xs"
                label={t("shipping_policy_applied")!}
                onChange={() => {
                    hanldCheckShippingPolicy()

                }}
                checked={data?.require_shipping_policy}
            />
        </div>
        {data!.require_shipping_policy && <ListShippingPolicies />}
    </div>
});