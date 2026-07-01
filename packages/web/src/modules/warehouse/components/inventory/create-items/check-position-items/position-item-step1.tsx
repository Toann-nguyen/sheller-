import classNames from "classnames";
import { InventoryPositionModel } from "core-server";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { ButtonIcon, CollapseExtend, IconBase, ImageView } from "web-components";
import { ProductOfPositionStep1 } from "./product-of-position-step1";

interface Iprop {
    index?: any,
    context?: any
    item?: InventoryPositionModel
}

export const PositionItemStep1 = ({ item, index }: Iprop) => {
    const [t, i18n, ready] = useTranslation('inventory', { keyPrefix: 'create_inventory' });
    const [isOpenProductList, onOpenProductList] = useState(false)

    const data = [1, 2, 3, 4]
    return (
        <div className="w-full">
            <div className={classNames(
                { "mt-1": index == 0 },
                "w-full px-3 py-2 flex flex-row items-center justify-between border-b-[1px] relative bg-gray-50",
            )}>
                <div className="flex flex-row space-x-2.5">
                    <span className="w-[10px]">{index + 1}</span>
                    <ImageView
                        className="w-[86px] h-[48px]"
                        id={item?.image_ids && item?.image_ids[0]}
                    />
                    <div className="flex flex-col justify-start space-y-1">
                        <span className="text-lmd font-medium text-black line-clamp-1">{t("position")} {item?.name}</span>
                        <span className="text-lxs">{item?.products?.length} {t("product")}</span>
                    </div>
                </div>
                <IconBase className="absolute top-1 right-3" icon="delete-outline" size={14} color={!isOpenProductList ? Colors.gray[400] : Colors.red[400]} />
                {!isOpenProductList && <ButtonIcon onClick={() => onOpenProductList(true)} className="mr-[46px]" icon="arrowright" size={"xs"} />}
                {isOpenProductList && <ButtonIcon onClick={() => onOpenProductList(false)} className="mr-[46px]" icon="arrowdown" size={"xs"} />}
            </div>
            <CollapseExtend isOpen={isOpenProductList}>
                {data.map((item, index) => (
                    <ProductOfPositionStep1 key={item} />
                ))}
            </CollapseExtend>

        </div >
    )
}