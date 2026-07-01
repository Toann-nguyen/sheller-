import { Dropdown, MenuProps } from 'antd';
import { useCreateInventorysContext } from 'core-modules';
import { ICountingUnit, INVENTORY_OPTION_TYPE, INVENTORY_TYPE, IPositionModel, IQuantityModel, InventoryProductModel } from 'core-server';
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { ButtonIcon, CheckBox, DropdownAddUnit, IValueCountingUnit, IconBase, InputEditing } from "web-components";
import { PositionOfProductItem } from "../common-items/position-of-product-item";

interface Iprops {
    item: InventoryProductModel
}

export const InventoryResult = observer(({ item }: Iprops) => {
    const [t, i18n, ready] = useTranslation('inventory', { keyPrefix: 'create_inventory' });
    const { data } = useCreateInventorysContext()

    const changeQty = (object, value) => {
        if (!isNaN(value)) {
            object.quantity = Number(value)
        } else {
            object.quantity = 0
        }
    }
    const removeQuantityFromProduct = (quantity) => {
        item.real_qty_checking = item.real_qty_checking.filter((e, i) => e != quantity)
    }

    const addPositionToProduct = () => {
        const newPosition = new IPositionModel()
        const newQuantityCombo = new IQuantityModel()
        newQuantityCombo.unit = item.counting_units && item.counting_units?.length > 0 ? item.counting_units[0] : {}
        newPosition.quantitiesCombo = [newQuantityCombo]
        item.positions = [...item.positions, newPosition]
    }

    const addQuantiyToProduct = (object: InventoryProductModel, value: IValueCountingUnit) => {
        let newQuantity = new IQuantityModel();
        newQuantity.quantity = Number(value.quantity)
        newQuantity.unit = value.counting_unit;
        object.real_qty_checking = [...object.real_qty_checking || [], newQuantity]
    }

    const handleDataUnit = (obj: InventoryProductModel): ICountingUnit[] => {
        let dataUnit: ICountingUnit[] = []
        obj.counting_units?.forEach(el => {
            if (!obj.real_qty_checking?.find(qtyitem => qtyitem.unit == el)) {
                dataUnit.push(el)
            }
        })
        return dataUnit
    }

    const handleMenuClick: MenuProps['onClick'] = async (e) => {
        if (e.key == "1") {
            item.real_qty_checking.map(el => {
                el.quantity = 0
                return el
            })
            item.quality = t("product_not_found")!
        }
        if (e.key == "2") {
            item.real_qty_checking = item.expected_quantity.map(el => {
                return Object.assign(new IQuantityModel(), el)
            })
            item.quality = t("enought_products_and_dammaged_goods")!
        }
        if (e.key == "3") {
            item.real_qty_checking = item.expected_quantity.map(el => {
                return Object.assign(new IQuantityModel(), el)
            })
            item.quality = t("enought_products_and_good_quality")!
        }
        if (e.key == "4") {
            item.quality = t("bad_quality")!
        }
        if (e.key == "5") {
            item.quality = t("good_quality")!
        }
    };

    const onSwitchMenuProps = (referece_type, option_type) => {
        if (referece_type == INVENTORY_TYPE.CHECK_ORDER || (referece_type == INVENTORY_TYPE.CHECK_TRANSITION)) {
            return selectProductOpt?.filter(el => [1, 2, 3].includes(Number(el?.key)))
        }
        if (referece_type == INVENTORY_TYPE.CHECK_PRODUCT && option_type == INVENTORY_OPTION_TYPE.BY_PRODUCT) {
            return selectProductOpt?.filter(el => [1, 4, 5].includes(Number(el?.key)))
        }
        return []
    }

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
        {
            label: t("bad_quality"),
            key: '4',
        },
        {
            label: t("good_quality"),
            key: '5',
        },
    ];

    console.log(item.error_check_quality, "check quality")

    return (
        <div className="flex flex-[2] flex-col border-x-[1px] relative">
            <div className="flex pt-2 flex-col px-3 pb-2 border-b-[1px]">
                <div className="flex flex-row mb-2">
                    <span className="w-full text-lmd font-medium">{t("inventory_resault")}</span>
                    <Dropdown
                        className="absolute top-0 right-1"
                        trigger={["click"]}
                        menu={{
                            items: onSwitchMenuProps(data.referece_type, data.option_type),
                            onClick: handleMenuClick,
                        }}>
                        <ButtonIcon icon={"more-2"} size={"xxs"} color={Colors.gray[500]} />
                    </Dropdown>
                </div>
                <div className="flex flex-row space-x-1">
                    <div className="flex flex-1 flex-col">
                        <div className='flex flex-col space-y-1.5'>
                            {item?.real_qty_checking?.map((element, index) => (
                                <div key={index} className="flex flex-col space-y-1.5">
                                    <div className='flex flex-row justify-start space-x-1.5 items-center'>
                                        <span className="">{t("quantity")}:</span>
                                        <div className='w-[50px] flex flex-col'>
                                            <input className="w-full outline-none border-b-[1px] text-center"
                                                // disabled={Boolean(item?.processing_status)}
                                                onChange={e => {
                                                    changeQty(element, e.target.value)
                                                }}
                                                value={element?.quantity} />
                                        </div>
                                        <span className="text-lmd font-normal" >{element.unit?.name}</span>
                                        <div className='cursor-pointer'
                                            onClick={() => removeQuantityFromProduct(element)}>
                                            <IconBase icon={"delete-outline"} size={"14px"} color={Colors.gray[400]} />
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                        {item?.real_qty_checking?.length != item?.counting_units?.length &&
                            <div>
                                <DropdownAddUnit data={handleDataUnit(item)}
                                    onSelect={(value) => addQuantiyToProduct(item, value)}
                                />
                            </div>
                        }
                        {item.error_check_result && <span className=' font-normal text-lsm text-red-300'>{t(item.error_check_result)}</span>}
                    </div>
                    <div className={"px-3 py-2 flex-1 bg-blue-50"}>
                        <div className="h-[49px] w-full text-md text-gray-500">
                            <InputEditing
                                value={item && item?.quality} onChange={(value) => { item!.quality = value; }}
                                className='w-full border-b-[1px]'
                                placeholder={t("quality") || ""} />
                            {item.error_check_quality && <span className=' font-normal text-lsm text-red-300'>{t(item.error_check_quality)}</span>}
                        </div>
                    </div>
                </div>
            </div>

            <div className="flex py-2 flex-col  border-b-[1px]">
                <div className="flex flex-row items-center px-3">
                    <CheckBox
                        checked={Boolean(item?.isChosePosition)}
                        onChange={() => {
                            if (Boolean(item?.isChosePosition)) {
                                item!.isChosePosition = 0
                            } else {
                                item!.isChosePosition = 1
                            }
                        }}
                        size="xs" />
                    <span className="text-lmd font-medium">{t("positions")}</span>
                </div>
                {Boolean(item?.isChosePosition) && <div className="flex flex-col flex-1">
                    <div className='grid grid-cols-4 gap-3 max-h-[208px] overflow-y-auto px-3'>
                        {item?.positions?.map((element, index) => (
                            <PositionOfProductItem key={index} parent={item} item={element} index={index} />
                        ))}
                        <div className="bg-gray-50 min-h-[80px] w-[80px] flex flex-row items-center justify-center cursor-pointer"
                            onClick={() => {
                                item && addPositionToProduct()
                            }}
                        >
                            <IconBase icon={"add-outline"} size={"17px"} color={Colors.gray[200]} />
                        </div>

                    </div>
                </div>}
                <div className='px-3'>
                    {item.error_check_position && <span className=' font-normal text-lsm text-red-300'>{t(item.error_check_position)}</span>}
                </div>

            </div>
            {/* view history */}
            {/* <div className="w-full bg-gray-50 flex flex-col px-2 py-2 space-y-1">
                <div className="flex flex-row space-x-1 items-center">
                    <span className="text-gray-900 text-lmd font-medium">{t("remain")} {item.viewHistory?.warehouse_name}</span>
                    <span className="text-gray-500 text-lxs">({t("recently_update")}: {item?.viewHistory?.last_update != null ? moment(item?.viewHistory?.last_update).format("HH:mm DD-MM-YYYY") : t("not_update")})</span>
                </div>
                <div className="flex flex-row items-center space-x-1">
                    <span className="text-gray-900 text-lmd font-medium">{t("quantity")}</span>
                    {item?.viewHistory?.recent_update_quantitty?.length || [].length > 0 ? item?.viewHistory?.recent_update_quantitty?.map((el, index) => (
                        <span key={index} className="text-lmd font-normal">{el?.name}: {el.qty} {el?.unit?.name}</span>
                    ))
                        : <span className="text-lmd font-normal">{t("not_update")}</span>
                    }
                </div>
                <div className="flex flex-row space-x-2">
                    <span className="text-gray-900 text-lmd font-medium">{t("position")}</span>
                    <div className="flex flex-col">
                        {item?.viewHistory?.recent_update_position?.length || [].length > 0 ? item?.viewHistory?.recent_update_position?.map((el, index) => (
                            <span key={index} className="text-lmd font-normal">{el?.name}: {el.quantity} {el?.units?.name}</span>
                        ))
                            : <span className="text-lmd font-normal">{t("not_update")}</span>
                        }
                    </div>
                </div>
                <span className="text-lmd"><span className="text-gray-900 text-lmd font-medium">{t("quality")}</span>: {item?.viewHistory?.recent_update_quality || t("not_update")}</span>
            </div> */}
        </div>
    )
})