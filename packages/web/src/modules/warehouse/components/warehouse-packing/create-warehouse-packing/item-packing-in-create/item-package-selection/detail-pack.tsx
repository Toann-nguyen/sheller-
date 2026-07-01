import { useCreatePackingWarehousesContext } from "core-modules";
import { PackingOrderExtends, PackingPackageModel, SaleOrderItemExtend } from "core-server";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { ButtonIcon, IconBase, ImageView } from "web-components";


interface IAddPackListProps {
    item: SaleOrderItemExtend;
    order: PackingOrderExtends;
    onClose: () => void;
    flag: number;
    onSelectDetail: (pack) => void;
    detailPack: PackingPackageModel;
    onEditConfig: (pack) => void;
}

export const DetailPack = observer(({ detailPack, item, onClose, order, flag, onSelectDetail, onEditConfig }: IAddPackListProps) => {
    const [t, i18n, ready] = useTranslation('warehouse-packing', { keyPrefix: 'create_packing' });
    const { onDeleteItemInPack } = useCreatePackingWarehousesContext();

    const renderItemProduct = (product, index) => {
        const itemProductInOrder = order.sales_order_items?.find(x => x.product_id === product.product_id);
        return <button key={index} className="px-3 flex w-full items-center border-b py-1">
            <div className="flex flex-row space-x-2 w-full items-center">
                {product.image_ids && product.image_ids?.length > 0 ?
                    <ImageView id={product.image_ids[0]} className="w-16 h-9" />
                    :
                    <div className="w-16 h-9 flex justify-center items-center">
                        <img src={"/images/logo.png"} />
                    </div>
                }
                <div className="flex flex-col items-start">
                    <span className="font-medium line-clamp-1">{product.name}</span>
                    <span className="text-xs text-gray-700">SKU: {product.sku}</span>
                </div>
            </div>
            <div className="flex flex-row items-center">
            </div>
            <ButtonIcon icon="delete-outline" size="xs"
                onClick={() => onDeleteItemInPack(itemProductInOrder!, detailPack)}
            />
        </button>
    }

    return <>
        <div className="pr-3 h-8 flex-none space-x-1 justify-between flex items-center border-b">
            <div className="flex flex-row items-center">
                <ButtonIcon icon="arrowleft" size="xs"
                    onClick={() => onSelectDetail(undefined)}
                />
                <span className="text-lg line-clamp-1 font-medium">{detailPack.code}</span>
                <ButtonIcon icon="settings-outline" size="xxs"
                    onClick={() => onEditConfig(detailPack)}
                />
            </div>
            <button onClick={onClose}>
                <IconBase icon="close-outline" size={20} />
            </button>
        </div>
        <div className="h-[250px]">
            {detailPack.products.map((product, index) =>
                renderItemProduct(product, index)
            )}
            {detailPack.products.length === 0 &&
                <div className="flex flex-col items-center justify-center h-40">
                    <IconBase icon="product-outline" size={40} />
                    <span>{t("no_product")}</span>
                </div>
            }
        </div>
    </>
})
