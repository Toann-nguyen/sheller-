import classNames from "classnames";
import { IProduct, IQuantityModel, InventoryPositionModel, InventoryProductModel } from "core-server";
import { observer } from "mobx-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { ButtonIcon, CollapseExtend, ImageView } from "web-components";
import { AddProductToPosition } from "./add-product-to-position";
import { ProductOfPositionStep2 } from "./product-of-position-step2";

interface Iprop {
    item: InventoryPositionModel
    index?: any
}

export const PositionItemStep2 = observer(({ item, index }: Iprop) => {
    const [t, i18n, ready] = useTranslation('inventory', { keyPrefix: 'create_inventory' });
    const [isOpenProductList, onOpenProductList] = useState(false)
    const addProductToPosition = (value: IProduct) => {
        let newProduct = Object.assign(new InventoryProductModel(), value)
        let newQuantity = new IQuantityModel();
        newQuantity.unit = value.counting_units && value.counting_units?.length > 0 ? value.counting_units[0] : {}
        newProduct.real_qty_checking = [newQuantity]
        if (item.products?.find(e => e?.id === value?.id)) {
        } else {
            item.products = [...item.products || [], newProduct]
        }
    }

    return (
        <div className="w-full">
            <div className={classNames(
                "w-full px-3 py-2 flex flex-row items-center justify-between border-b-[1px] relative bg-gray-50",
            )}>
                <div className="flex flex-row space-x-2.5">
                    <ImageView
                        className="w-[86px] h-[48px]"
                        id={item?.image_ids && item?.image_ids[0]}
                    />
                    <div className="flex flex-col justify-center space-y-1">
                        <span className="text-lmd font-medium text-black line-clamp-1">{t("position")} {item?.name}</span>
                        <span className="text-lxs">{item?.products?.length} {t("product")}</span>
                    </div>
                </div>
                <div className="flex flex-row items-center">
                    <AddProductToPosition
                        key={item!.id}
                        placeholder={t('enter_product_name')}
                        onSelect={(value) => {
                            addProductToPosition(value)
                            if (!isOpenProductList) onOpenProductList(true)
                        }}
                    />
                    {!isOpenProductList && <ButtonIcon onClick={() => onOpenProductList(true)} className="mr-[46px]" icon="arrowright" size={"xs"} />}
                    {isOpenProductList && <ButtonIcon onClick={() => onOpenProductList(false)} className="mr-[46px]" icon="arrowdown" size={"xs"} />}
                </div>
            </div>
            <CollapseExtend isOpen={isOpenProductList}>
                {item?.products?.map((product, index) => (
                    <ProductOfPositionStep2 key={product.id} item={product} index={index} />
                ))}
            </CollapseExtend>

        </div >
    )
})