import { useCustomerCretateOrderProductContext, useManagerStateOrderContext } from "core-modules";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { ButtonBase } from "web-components";

export const CreateOrderSuccess = observer(() => {
    const [t, i18n, ready] = useTranslation("order", { keyPrefix: 'create_order_success' });
    const { setType } = useManagerStateOrderContext();
    const { data } = useCustomerCretateOrderProductContext();

    return <div className="w-full border-t h-[300px] flex pt-10 flex-col items-center space-y-2">
        <span className="text-llg text-blue-600">{t("create_order_sucess")}</span>
        <div className="flex flex-row items-center space-x-2">
            <span>{t("order_code")}:</span>
            <button onClick={() => window.open("/customer/order/" + data?.orderResponse.id, '_blank')}>
                <span className="font-medium text-blue-600 underline">{data?.orderResponse?.code}</span>
            </button>
        </div>
        <ButtonBase
            onClick={() => setType("product_list")}
            template="ActionBlueOutline"
            label={t("back_cart")!}
            size="xs"
        />
    </div>
})