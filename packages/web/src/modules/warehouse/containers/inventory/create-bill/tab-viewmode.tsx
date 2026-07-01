import { useCreateInventorysContext } from "core-modules";
import { INVENTORY_OPTION_TYPE, INVENTORY_TYPE } from "core-server";
import { runInAction } from "mobx";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { IconBase } from "web-components";

export const TabVieMode = observer(() => {
    const [t, i18n, ready] = useTranslation('inventory', { keyPrefix: 'create_inventory' });
    const { data } = useCreateInventorysContext()
    const renderICon = () => {
        if (data.referece_type == INVENTORY_TYPE.CHECK_PRODUCT && data.option_type == INVENTORY_OPTION_TYPE.BY_POSITION)
            return "location"
        if (data.referece_type == INVENTORY_TYPE.CHECK_ORDER)
            return "bills"
        if (data.referece_type == INVENTORY_TYPE.CHECK_TRANSITION)
            return "contract"
        return ""
    }

    const renderIConOutline = () => {
        if (data.referece_type == INVENTORY_TYPE.CHECK_PRODUCT && data.option_type == INVENTORY_OPTION_TYPE.BY_POSITION)
            return "location-outline"
        if (data.referece_type == INVENTORY_TYPE.CHECK_ORDER)
            return "bill-outline"
        if (data.referece_type == INVENTORY_TYPE.CHECK_TRANSITION)
            return "contract-outline"
        return ""
    }
    return (
        <>
            {data.option_type == INVENTORY_OPTION_TYPE.BY_PRODUCT && data.referece_type == INVENTORY_TYPE.CHECK_PRODUCT ? null :
                <div className="flex flex-row items-center space-x-2">
                    <span> {t("display")}:</span>
                    <button onClick={() => {
                        runInAction(() => {
                            data.isShowProduct = false;
                        })
                    }}>
                        {data.isShowProduct === false ?
                            <IconBase icon={renderICon()} size={28} color={Colors.blue[600]} />
                            :
                            <IconBase icon={renderIConOutline()} size={28} color={Colors.gray[700]} />
                        }
                    </button>
                    <button onClick={() => {
                        runInAction(() => {
                            data.isShowProduct = true;
                        })

                    }}>
                        {data.isShowProduct === true ?
                            <IconBase icon="product" size={28} color={Colors.blue[600]} />
                            :
                            <IconBase icon="product-outline" size={28} color={Colors.gray[700]} />
                        }

                    </button>
                </div>}
        </>
    )
})