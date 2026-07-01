import classNames from "classnames";
import { useCreatePackingWarehousesContext } from "core-modules";
import { PackingPackageModel, SaleOrderItemExtend } from "core-server";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { ButtonIcon, CollapseExtend, IconBase, ImageView } from "web-components";


interface IItemProps {
    pack: PackingPackageModel;
    itemAdd: SaleOrderItemExtend;
    onSelect: () => void;
    selected?: boolean;
    onSelectDetail: () => void;
    onEditConfig: () => void;
}
export const ItemPack = ({ onEditConfig, pack, itemAdd, onSelect, selected, onSelectDetail }: IItemProps) => {
    const [t, i18n, ready] = useTranslation('warehouse-packing', { keyPrefix: 'create_packing' });
    const { onDeletePack } = useCreatePackingWarehousesContext();
    const [isShowProduct, setShowProduct] = useState<boolean>(false);
    let sum = 0;
    if (pack?.products && pack?.products.length > 0) {
        for (let i = 0; i < pack?.products?.length; i++) {
            let temp = pack.products[i];
            for (let j = 0; j < temp.qty_in_pack.length; j++) {
                let k = temp.qty_in_pack[j];
                sum += (k.qty || 0)
            }
        }
    }

    return <div className={classNames({ "bg-blue-50": isShowProduct })}>
        <button
            onDoubleClick={onSelectDetail}
            onClick={onSelect}
            className={classNames("flex flex-row w-full  hover:bg-gray-50 items-center px-3 py-1 border-b justify-between",
                { "bg-blue-50": selected }
            )}>
            {/* <Barcode value={pack.code!} height={28} width={0.6} displayValue={false} /> */}
            <div className="flex flex-col flex-none items-start">
                <span className="font-medium">{pack.code}</span>
                <span className="text-sm text-gray-700">{t("sample_pack")}: {pack.config != undefined ? pack.config.id_template : t("not_config_packing")}</span>
            </div>

            <div className="flex-none">
            </div>

            <div className="flex flex-row items-center justify-end">
                <button className="relative" onClick={(e) => {
                    setShowProduct(!isShowProduct)
                    e.stopPropagation()
                }}>
                    <ButtonIcon icon="product-outline" size="xxs"
                        onClick={(e) => {
                            setShowProduct(!isShowProduct)
                            e.stopPropagation()
                        }}
                        color={isShowProduct ? Colors.blue[600] : Colors.black}
                    />
                    {sum > 0 &&
                        <div className="absolute top-0 right-0 h-4 w-4 bg-red-400 rounded-full flex justify-center items-center">
                            <span className="text-[9px] text-white">{sum}</span>
                        </div>
                    }
                </button>
                <ButtonIcon icon="settings-outline" size="xxs" onClick={onEditConfig} />
                <ButtonIcon icon="printer-outline" size="xxs" />
                <ButtonIcon icon="delete-outline" size="xxs" onClick={() => onDeletePack(pack.code!)} />
            </div>
        </button>
        <CollapseExtend isOpen={isShowProduct}>
            {pack?.products && pack?.products?.map((product, i) =>
                <div key={i} className="border-b flex flex-row px-3 py-1 items-center justify-between">
                    <div className=" flex flex-row  space-x-2">
                        {product.image_ids && product.image_ids?.length > 0 ?
                            <ImageView id={product.image_ids[0]} className="w-16 h-9" />
                            :
                            <div className="w-16 h-9 flex justify-center items-center">
                                <img src={"/images/logo.png"} />
                            </div>
                        }
                        <div className="flex flex-col">
                            <span className="font-medium">{product.name}</span>
                            <span className="text-xs text-gray-700">SKU: {product.sku}</span>
                        </div>
                    </div>
                    <div>
                        <span className="text-gray-700">{product.qty_in_pack.map(x => {
                            if (x.qty! > 0) {
                                return <div className="space-x-1" key={Math.random()}>
                                    <span>{x.qty}</span>
                                    <span>{x.counting_unit_name}</span>
                                </div>
                            }
                            return null

                        }

                        )}</span>
                    </div>
                </div>
            )}
            {(!pack.products || pack.products.length === 0) &&
                <div className="flex flex-col items-center justify-center h-40">
                    <IconBase icon="product-outline" size={40} />
                    <span>{t("no_product")}</span>
                </div>
            }
        </CollapseExtend>
    </div>
}