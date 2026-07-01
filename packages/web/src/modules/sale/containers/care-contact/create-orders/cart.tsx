import { CURRENCY_MONEY } from "core-assets";
import { currencyFormat } from "core-common";
import { CreateOrderProductData, ProductOrderModel } from "core-model";
import { useCretateOrderProductContext, useManagerStateOrderContext } from "core-modules";
import { IProductPriceConfig } from "core-server";
import { observer } from "mobx-react";
import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { ItemProductInCart } from "src/modules/sale/components/cart/item-product-in-cart";
import { ButtonBase, CheckBox } from "web-components";

export const CartInOrder = observer(() => {
    const [t, i18n, ready] = useTranslation("order", { keyPrefix: 'cart' });
    const { setType, cartData, productOrders, setProductItems } = useManagerStateOrderContext();
    let { data } = useCretateOrderProductContext();

    useEffect(() => {
        setProductItems([])
    }, [])
    const onCreateOrder = () => {
        let newData = new CreateOrderProductData();
        Object.assign(data!, newData);

        let products = productOrders.map((item) => {
            if (item.child_id) {
                let childProduct = item.product?.children?.find(x => x.id === item.child_id);
                let config: IProductPriceConfig = new IProductPriceConfig();
                config.image_ids = item.image_ids || [];
                config.customer_group_id = item?.customer_group_id;
                config.quantity = item.qty;
                config.configurable_attribute = item?.super_attributes;
                config.sku = childProduct?.sku;
                config.barcode = item.barcode;
                config.child_id = item?.child_id;
                config.taxes = item.product?.taxes || [];
                let obj: ProductOrderModel = {
                    id: item.id,
                    product: item.product,
                    config: config
                }
                return obj;
            } else {
                let config: IProductPriceConfig = new IProductPriceConfig();
                config.image_ids = item.image_ids || [];
                config.product_id = item.product_id;
                config.customer_group_id = item?.customer_group_id;
                config.quantity = item.qty;
                config.configurable_attribute = item?.super_attributes;
                config.sku = item.product?.sku;
                config.barcode = item.barcode;
                config.taxes = item.product?.taxes || [];
                let obj: ProductOrderModel = {
                    id: item.id,
                    product: item.product,
                    config: config
                }
                return obj;
            }
        })
        data!.products = products;
        setType('create_order');
    }
    let total_price = 0;
    productOrders.forEach((item) => {
        item?.qty?.forEach((obj) => {
            total_price += Number(obj.quantity) * Number(obj.price)
        })
    })

    return <div className="w-full flex flex-col h-full border-t overflow-hidden">
        <div className="w-full flex flex-col h-full overflow-y-auto">
            {cartData?.items.map((item, index) =>
                <ItemProductInCart key={index} item={item} cartId={cartData.id!} />
            )}
            {!cartData || cartData?.items.length === 0 &&
                <div className="flex justify-center items-center min-h-[300px] pt-10 w-full h-full flex-col space-y-2">
                    <span className="text-gray-500">{t("cart_not_found")}</span>
                    <ButtonBase
                        onClick={() => setType("product_list")}
                        template="ActionBlueOutline"
                        label={t("buy_now")!}
                        size="xs"
                    />
                </div>
            }
        </div>
        {cartData && cartData.items.length > 0 &&
            <div className="flex flex-row items-center justify-between h-[60px] flex-none pr-3">
                <CheckBox label={t('select_all')!} checked={productOrders.length === cartData?.items.length}
                    onChange={(value) => setProductItems(value ? cartData?.items! : [])}
                />
                <div className="flex flex-row space-x-2 items-center">
                    <div className="flex flex-col items-end">
                        <span className="text-xs text-gray-700">{t("total_amount")}</span>
                        <span className="text-red-300">{currencyFormat(total_price)} {CURRENCY_MONEY.VND}</span>
                    </div>
                    <ButtonBase iconLeft="pricing-outline" size="xs" label={t("buy")!} template="ActionBlueOutline"
                        onClick={onCreateOrder}
                        disabled={productOrders.length === 0}
                    />
                </div>
            </div>
        }
    </div>
})