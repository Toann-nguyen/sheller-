import { useCreatePackingWarehousesContext } from "core-modules";
import { PackingOrderExtends, PackingPackageModel } from "core-server";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { ButtonIcon, IconBase } from "web-components";
import { ItemProductOther } from "./item-pack-other";

interface IProps {
    pack: PackingPackageModel;
    item: PackingOrderExtends
}

export const ListPackOther = observer(({ pack, item }: IProps) => {
    const [t, i18n, ready] = useTranslation('warehouse-packing', { keyPrefix: 'create_packing' });
    const { data, onDeletePack, onDeleteItemInPack, addQtyToPackage } = useCreatePackingWarehousesContext();
    const renderItemPack = (obj, index) => {
        let totalQuantity = () => {
            let sum = 0;
            for (let i = 0; i < obj.products.length; i++) {
                const p = obj.products[i];
                for (let j = 0; j < p.qty_in_pack.length; j++) {
                    let qtyInPack = p.qty_in_pack[j]
                    sum += qtyInPack.qty
                }
            }
            return sum
        }

        const itemProductInOrder = item.sales_order_items?.find(x => x.product_id === obj.product_id);
        return <div key={index}>
            <button className="px-3 flex w-full items-center border-b justify-between bg-gray-50">
                <div className="flex flex-row items-center ">
                    <div className="flex flex-col items-start py-1">
                        <span className="text-lg font-medium">{obj.code}</span>
                        <span className="text-lxs  ">{t("total_quantity")}: {totalQuantity()!} {t("product")}</span>
                    </div>
                </div>
                <ButtonIcon icon="delete-outline" size="xs"
                    onClick={() => onDeletePack(obj.code)}
                />
            </button>
            <div className="">
                {obj.products.map((product, i) =>
                    <ItemProductOther
                        product={product} i={i} itemProductInOrder={itemProductInOrder!}
                        pack={pack} onDeleteItemInPack={onDeleteItemInPack} />
                )}
            </div>
        </div>
    }
    let lst = data.data_package?.filter(x => x.code !== pack.code && x.order_id === item.id);

    return <div>
        <div className="py-1 px-3 bg-gray-50">
            <span className="text-gray-700 text-xs">{t("warning_other_pack")}</span>
        </div>
        {lst?.map((obj, index) =>
            renderItemPack(obj, index)
        )}
        {lst?.length === 0 &&
            <div className="flex flex-col items-center justify-center h-40">
                <IconBase icon="product-outline" size={40} />
                <span>{t("no_pack")}</span>
            </div>
        }
    </div>
})
