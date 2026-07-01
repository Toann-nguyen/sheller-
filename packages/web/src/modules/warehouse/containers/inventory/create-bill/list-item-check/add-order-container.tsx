import { useCreateInventorysContext } from "core-modules";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { IconBase } from "web-components";

export const AddOrderContainer = observer(() => {
    const [t, i18n, ready] = useTranslation('inventory', { keyPrefix: 'create_inventory' });
    const { data } = useCreateInventorysContext()

    return (
        <div className="w-full flex flex-col justify-center items-center min-h-[250px]">
            {data.orders.length === 0 &&
                <div className="w-full h-full space-y-2 flex flex-col justify-center items-center">
                    <IconBase icon="bill-outline" size={80} color={Colors.gray[300]} />
                    <span className="text-lmd text-gray-300 mb-[6px]">{t('emty_order_to_check')}</span>
                    {data.orders.length == 0 && data.isCheckValidate && <span className=' font-normal text-lsm text-red-300'>{t("error_select_order")}</span>}
                </div>
            }
        </div>
    );
})