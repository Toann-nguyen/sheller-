import { Dropdown } from "antd";
import { CURRENCY_MONEY } from "core-assets";
import { currencyFormat } from "core-common";
import { UpdateCartUseCase, useManagerStateOrderContext } from "core-modules";
import { ICountingUnit, IItemCart, IQuantityItemCart, QuantityItemCart } from "core-server";
import { observer } from "mobx-react";
import { useState } from "react";
import { Colors } from "web-assets";
import { hideLoading, showLoading } from "web-common";
import { CheckBox, DropdownAddUnit, IconBase, ImageView } from "web-components";
import { AttributeProductInCart } from "./attribute-product-in-cart";
interface IProps {
    item: IItemCart;
    cartId: number;
}
export const ItemProductInCart = observer(({ item, cartId }: IProps) => {
    const [isOpenAttribute, setOpenAttribute] = useState(false);
    let { cartData, productOrders, priceTarget, setProductItems, removeItemInCart } = useManagerStateOrderContext();
    let typeString: string = "";
    if (item.product?.configurable_attributes && item.product?.configurable_attributes.length > 0 && item.product?.children && item.product?.children.length > 0) {
        item?.super_attributes?.forEach((obj, index) => {
            if (item.product?.configurable_attributes && item.product?.configurable_attributes[index]?.values)
                typeString += item.product?.configurable_attributes[index].values![obj]
            if (item!.super_attributes!.length - 1 !== index) {
                typeString += ", "
            }
        });
    }

    const onUpdate = async (config) => {
        let itemChild = item.product?.children?.find(x => JSON.stringify(x.options) === JSON.stringify(config))
        if (!itemChild) return;
        let temp: any = {};
        Object.assign(temp, item);
        temp.qty.map((obj) => {
            let itemPrice = itemChild?.price_settings?.find(x => x.counting_unit_id === obj.counting_unit_id && x.customer_group_id === priceTarget);
            obj.price = itemPrice?.price;
        })
        temp.super_attributes = config;
        temp.product = undefined;
        temp.child_id = itemChild?.id
        const uc = new UpdateCartUseCase(cartId, temp);
        let res = await uc.process();
        if (res.Status) {
            item.super_attributes = temp.super_attributes;
            item.qty = temp.qty;
            item.child_id = itemChild?.id;
            setOpenAttribute(false);
        }
    }

    const onRemoveQty = async (obj) => {
        let itemTemp: any = {};
        let quantityTemp: any = {};
        Object.assign(itemTemp, item);
        Object.assign(quantityTemp, obj);
        itemTemp.product = undefined;
        quantityTemp.quantity -= 1;
        let result = itemTemp.qty.find(x => x.counting_unit_id === quantityTemp.counting_unit_id);
        result.quantity = quantityTemp.quantity;
        const uc = new UpdateCartUseCase(cartId, itemTemp);
        let res = await uc.process();
        if (res.Status) {
            obj.quantity = quantityTemp.quantity;
        }
        setOpenAttribute(false);
    }

    const onAddQty = async (obj: IQuantityItemCart) => {
        let itemTemp: any = {};
        let quantityTemp: any = {};
        Object.assign(itemTemp, item);
        Object.assign(quantityTemp, obj);
        quantityTemp.quantity += 1;
        let result = itemTemp.qty.find(x => x.counting_unit_id === quantityTemp.counting_unit_id);
        result.quantity = quantityTemp.quantity;
        itemTemp.product = undefined;
        const uc = new UpdateCartUseCase(cartId, itemTemp);
        let res = await uc.process();
        if (res.Status) {
            obj.quantity = quantityTemp.quantity;
        }
        setOpenAttribute(false);
    }

    const onChangeQuantity = async (obj, value) => {
        let itemTemp: any = {};
        let quantityTemp: any = {};
        Object.assign(itemTemp, item);
        Object.assign(quantityTemp, obj);
        quantityTemp.quantity = Number(value);
        let result = itemTemp.qty.find(x => x.counting_unit_id === quantityTemp.counting_unit_id);
        result.quantity = quantityTemp.quantity;
        itemTemp.product = undefined;
        const uc = new UpdateCartUseCase(cartId, itemTemp);
        let res = await uc.process();
        if (res.Status) {
            obj.quantity = quantityTemp.quantity;
        }
        setOpenAttribute(false);
    }

    const onDelete = async () => {
        showLoading()
        await removeItemInCart([item.id]);
        hideLoading()
        setProductItems(productOrders.filter(x => x.id !== item.id))
    }

    const onAddUnit = (value) => {
        let temp = new QuantityItemCart()
        temp.counting_unit_id = value.counting_unit.id;
        temp.counting_unit_name = value.counting_unit.name;
        temp.quantity = value.quantity;
        let itemChild = item.product?.children?.find(x => JSON.stringify(x.options) === JSON.stringify(item.super_attributes))
        temp.price = itemChild?.price_settings?.find(x => x.counting_unit_id === temp.counting_unit_id && x.customer_group_id === priceTarget)?.price
        item.qty = [...item.qty, temp]
    }

    const onRemoveUnit = (obj) => {
        item.qty = item.qty.filter(x => x.counting_unit_id !== obj.counting_unit_id)
    }

    let dataUnit: ICountingUnit[] = [];
    item.product?.counting_units?.forEach((temp) => {
        if (!item?.qty.find(x => x.counting_unit_id === temp.id)) {
            dataUnit.push(temp)
        }
    })


    let excludeProduct = cartData?.items?.filter(x => x.product_id === item.product_id && JSON.stringify(x.super_attributes) !== JSON.stringify(item.super_attributes))

    console.log('item', item)

    return <div className="flex flex-row border-b py-2 items-start">
        <CheckBox checked={!!productOrders.find(x => x.id === item.id)}
            onChange={() => {
                if (productOrders.find(x => x.id === item.id))
                    setProductItems(productOrders.filter(x => x.id !== item.id))
                else {
                    setProductItems([...productOrders, item])
                }
            }}
        />
        {item.image_ids && item.image_ids?.length > 0 ?
            <ImageView id={item.image_ids[0]} className="w-16 h-9 flex-none" />
            :
            <div className="w-16 h-9 flex justify-center items-center flex-none">
                <img src={"/images/logo.png"} />
            </div>
        }
        <div className="flex flex-col w-full">
            <div className="ml-2 space-y-1 flex flex-col">
                <span className="text-lmd font-medium">{item.product?.name}</span>
                <span className="text-xs text-gray-700">SKU: {item.product?.sku}</span>
                <Dropdown
                    dropdownRender={() => <AttributeProductInCart
                        isOpen={isOpenAttribute}
                        item={item}
                        onClose={() => setOpenAttribute(false)}
                        onConfirm={onUpdate}
                        excludeProduct={excludeProduct}
                    />}
                    trigger={["click"]}
                    open={isOpenAttribute}
                    onOpenChange={(value) => setOpenAttribute(value)}
                >
                    <button className="py-1.5 px-3 bg-gray-50 self-start rounded-[2px]">
                        <span>{typeString}</span>
                    </button>
                </Dropdown>
            </div>
            <div className="w-full flex flex-row items-start justify-between  px-4">
                <div className="w-full flex flex-col items-end space-y-1">
                    {item?.qty?.map((obj, i) =>
                        <div className="flex flex-row w-full items-center justify-between " key={i}>
                            <div className="w-1/3">
                                <span>{currencyFormat(obj.price)} {CURRENCY_MONEY.VND}</span>
                            </div>
                            <div className="flex flex-row w-1/3 items-start justify-start">
                                <div className="flex flex-row items-center space-x-2">
                                    <div className="flex flex-row items-center justify-between border rounded">
                                        <button className="w-6 h-6 rounded justify-center items-center flex border-r"
                                            onClick={() => onRemoveQty(obj)}
                                            disabled={obj.quantity === 1}
                                        >
                                            <IconBase icon="minas-outline" size={"12px"} />
                                        </button>
                                        <input value={obj.quantity} onChange={(e) => onChangeQuantity(obj, e.target.value)}
                                            className="w-10 text-center justify-center flex focus:outline-none"
                                        />
                                        <button onClick={() => onAddQty(obj)}
                                            className="w-6 h-6 rounded justify-center items-center flex border-l">
                                            <IconBase icon="add-outline" size={"12px"} />
                                        </button>

                                    </div>
                                    <span>{obj.counting_unit_name}</span>
                                </div>
                                <div className="w-10">
                                    {item?.qty.length > 1 &&
                                        <button onClick={() => onRemoveUnit(obj)}>
                                            <IconBase icon="close-outline" size={16} color={Colors.gray[500]} />
                                        </button>
                                    }
                                </div>
                            </div>
                            <div className="flex w-1/3 justify-end">
                                <span>{currencyFormat(obj.price! * obj.quantity!)} {CURRENCY_MONEY.VND}</span>
                            </div>
                        </div>
                    )}
                    {dataUnit.length > 0 &&
                        <DropdownAddUnit data={dataUnit}
                            onSelect={onAddUnit}
                        />
                    }

                </div>
                <button onClick={onDelete} className="w-8 flex-none">
                    <IconBase icon="delete-outline" size={"16px"} color={Colors.gray[400]} />
                </button>
            </div>
        </div>
    </div>
})