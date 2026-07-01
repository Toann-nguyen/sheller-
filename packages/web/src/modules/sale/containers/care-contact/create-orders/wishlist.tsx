import { useManagerStateOrderContext } from "core-modules";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { ItemProduct } from "src/modules/sale/components/create-order/item-product";
import { ButtonBase } from "web-components";

export const Wishlist = observer(() => {
    const { wishlistData, setType } = useManagerStateOrderContext();
    const [t, i18n, ready] = useTranslation('order', { keyPrefix: "wishlist" });

    return <div className="w-full h-full min-h-[300px] border-t overflow-y-auto">
        {wishlistData.map((item, index) =>
            <ItemProduct item={item} key={index} />
        )}
        {wishlistData.length === 0 &&
            <div className="p-3 h-[300px] w-full flex items-center pt-10 flex-col space-y-2">
                <span className="text-gray-500">{t("wishlist_not_found")}</span>
                <ButtonBase
                    onClick={() => setType("product_list")}
                    template="ActionBlueOutline"
                    label={t("list_product")!}
                    size="xs"
                />
            </div>
        }
    </div>
})