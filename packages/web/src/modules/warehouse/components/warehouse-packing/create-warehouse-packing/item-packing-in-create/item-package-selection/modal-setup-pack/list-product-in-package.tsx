
import classNames from "classnames";
import { useCreatePackingWarehousesContext } from "core-modules";
import { CreatePackingWarehouseModel, PackingPackageModel, SaleOrderItemExtend } from "core-server";
import { observer } from "mobx-react";
import { useEffect, useReducer, useState } from "react";
import { useTranslation } from "react-i18next";
import { ButtonIcon, IconBase, ImageView } from "web-components";

interface IProps {
    pack: PackingPackageModel;
    setActionCallBack: (calback: () => boolean) => void;
}

export const ListProductInPackage = observer(({ pack, setActionCallBack }: IProps) => {
    const [t, i18n, ready] = useTranslation('warehouse-packing', { keyPrefix: 'create_packing' });
    const { data } = useCreatePackingWarehousesContext();
    const [dataTemp, setDataTemp] = useState<CreatePackingWarehouseModel>(JSON.parse(JSON.stringify(data)));
    const [packItem, setPackItem] = useState<PackingPackageModel>(JSON.parse(JSON.stringify(data.data_package.find(x => x.code == pack.code))))

    const onUpdate = () => {
        let packTemp = data.data_package.find(x => x.code == pack.code)
        if (packTemp) {
            packTemp.products = packItem.products
        }
        data.order_selected = dataTemp.order_selected;
        return true;
    }

    useEffect(() => {
        if (setActionCallBack) {
            setActionCallBack(onUpdate);
        }
        return () => {
            if (setActionCallBack)
                setActionCallBack(() => { return true });
        }
    }, [setActionCallBack])

    return <div>
        {packItem?.products.map((product, index) =>
            <ItemProductInPack product={product} key={Math.random()} pack={packItem} data={dataTemp} />
        )}
        {packItem?.products.length === 0 &&
            <div className="flex flex-col items-center justify-center h-40">
                <IconBase icon="product-outline" size={40} />
                <span>{t("no_product")}</span>
            </div>
        }
    </div>
})
interface IItemProps {
    product: SaleOrderItemExtend;
    pack: PackingPackageModel;
    data: CreatePackingWarehouseModel;
}
const ItemProductInPack = ({ product, pack, data }: IItemProps) => {
    const { onDeleteItemInPack } = useCreatePackingWarehousesContext();
    const [, forceUpdate] = useReducer(x => x + 1, 0);
    const onChangeInput = (e, temp) => {
        // let productInOrder = data.getProductInOrder(pack.order_id!, product.product_id!)
        let order = data.order_selected.find(x => x.id === pack.order_id);
        let productInOrder = order?.sales_order_items?.find(y => y.product_id === product.product_id)
        let qtyTemp: number = 0;
        if (productInOrder) {
            productInOrder.qty_packed = productInOrder.qty_packed.map((obj) => {
                if (obj.counting_unit_id === temp.counting_unit_id) {
                    obj.qty = obj.qty! - temp.qty;
                }
                return obj;
            })
            productInOrder.qty_packing = productInOrder.qty_packing.map((obj) => {
                if (obj.counting_unit_id === temp.counting_unit_id) {
                    obj.qty = obj.qty! + temp.qty;
                    qtyTemp = obj.qty!;
                }
                return obj;
            })
        }

        const newValue = Number(e.target.value);
        if (isNaN(newValue)) {
            temp.qty = 0;
        } else {
            if (newValue > qtyTemp) {
                temp.qty = qtyTemp;
            } else {
                temp.qty = newValue;
            }
        }
        if (productInOrder) {
            productInOrder.qty_packed = productInOrder.qty_packed.map((obj) => {
                if (obj.counting_unit_id === temp.counting_unit_id) {
                    obj.qty = obj.qty! + temp.qty;
                }
                return obj;
            })
            productInOrder.qty_packing = productInOrder.qty_packing.map((obj) => {
                if (obj.counting_unit_id === temp.counting_unit_id) {
                    obj.qty = obj.qty! - temp.qty;
                }
                return obj;
            })
        }
        data.order_selected = data.order_selected.map((order) => {
            order.sales_order_items = order.sales_order_items?.map((obj) => {

                if (productInOrder?.product_id === obj.product_id) {
                    obj.qty_packed = productInOrder?.qty_packed!;
                    obj.qty_packing = productInOrder?.qty_packing!;
                }
                return obj;
            })
            return order;
        })
        console.log("temp", temp)
        forceUpdate();
    }

    return <button className="px-3 flex w-full items-center border-b py-1 justify-between">
        <div className="flex flex-row space-x-2 w-1/2 items-center">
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

        {/* <Barcode value={product.barcode || product.sku} height={32} width={0.8} fontSize={12} /> */}
        <div className="flex flex-col items-center">
            {product.qty_in_pack.map((temp, index) =>
                <div className="space-x-1" key={index}>
                    <input
                        value={temp.qty}
                        onChange={(e) => {
                            onChangeInput(e, temp)
                        }}
                        className={classNames(`focus:outline-none bg-transparent focus:ring-2 focus:ring-transparent w-10 hover:none border-b text-center`,
                        )} />
                    <span> {temp.counting_unit_name}  </span>
                </div>
            )}
        </div>
        <ButtonIcon icon="delete-outline" size="xs"
            onClick={() => onDeleteItemInPack(product!, pack)}
        />
    </button>
}
