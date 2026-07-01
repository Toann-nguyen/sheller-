import { Dropdown, MenuProps } from "antd";
import { useCreateInventorysContext } from "core-modules";
import { IQuantityModel, InventoryTransitBillModel } from "core-server";
import { observer } from "mobx-react";
import moment from "moment";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { ButtonIcon } from "web-components";
import { ProductOfTransitionBillStep2 } from "./product-of-transition-bill-step2";
interface Iprop {
    item: InventoryTransitBillModel
    index?: any
}

export const TransitionItemStep2 = observer(({ item }: Iprop) => {
    const [t, i18n, ready] = useTranslation('inventory', { keyPrefix: 'create_inventory' });
    const { data } = useCreateInventorysContext()

    const handleMenuClick: MenuProps['onClick'] = async (e) => {
        if (e.key == "1") {
            item?.products?.forEach(el => {
                el.real_qty_checking = el.expected_quantity.map(el => {
                    let newItem = Object.assign(new IQuantityModel(), el)
                    newItem.quantity = 0
                    return newItem
                })
                el.quality = t("product_not_found")!
            })
        }
        if (e.key == "2") {
            item?.products?.forEach(el => {
                el.real_qty_checking = el.expected_quantity.map(el => {
                    return Object.assign(new IQuantityModel(), el)
                })
                el.quality = t("enought_products_and_dammaged_goods")!
            })
        }
        if (e.key == "3") {
            item?.products?.forEach(el => {
                el.real_qty_checking = el.expected_quantity.map(el => {
                    return Object.assign(new IQuantityModel(), el)
                })
                el.quality = t("enought_products_and_good_quality")!
            })
        }
    };

    const selectProductOpt: MenuProps['items'] = [
        {
            label: t("product_not_found"),
            key: '1',
        },
        {
            label: t("enought_products_and_dammaged_goods"),
            key: '2',
        },
        {
            label: t("enought_products_and_good_quality"),
            key: '3',
        },
    ];

    return (
        <div className="w-full">
            <div className="w-full px-3 py-2 flex flex-row items-center justify-between border-b-[1px] bg-gray-50">
                <div className="flex flex-col justify-center space-y-1">
                    <span className="text-lmd font-medium text-black line-clamp-1">{item?.code}</span>
                    <span className="text-lxs text-gray-700">{t("date_create")}: {moment(item?.created_at).format("HH:MM DD/MM/YY")}</span>
                </div>
                <Dropdown
                    className=""
                    trigger={["click"]}
                    menu={{
                        items: selectProductOpt,
                        onClick: handleMenuClick,
                    }}>
                    <ButtonIcon icon={"more-2"} size={"xxs"} color={Colors.gray[500]} />
                </Dropdown>
            </div>
            {item.products && item.products?.length > 0 && item?.products?.map((product, index) => (
                <ProductOfTransitionBillStep2 key={index} item={product} index={index} />
            ))}
        </div >
    )
})

