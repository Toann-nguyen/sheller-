import { Dropdown, MenuProps, Modal } from "antd";
import { ICountingUnit, IQuantityModel, InventoryProductModel } from "core-server";
import { observer } from "mobx-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { ButtonIcon, CheckBox, DropdownAddUnit, IValueCountingUnit, IconBase, ImageView, InputEditing } from "web-components";
import { ModalSimpleConfirm } from "web-container";

interface IProps {
    item: InventoryProductModel,
    index: any
}

export const ProductOfPositionStep2 = observer(({ item, index }: IProps) => {
    const [t, i18n, ready] = useTranslation('inventory', { keyPrefix: 'create_inventory' });
    const [isOpenModal, setOpenModal] = useState(false)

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

    const handleItemNotFound = () => {
        setOpenModal(true)
    }
    const handleConfrimNotFound = (value) => {
        setOpenModal(false)
        item.isNotFound = true
        item.real_qty_checking = item.real_qty_checking.map(el => {
            el.quantity = 0
            return el
        })
    }

    const handleMenuClick: MenuProps['onClick'] = async (e) => {
        if (e.key == "1") {
            handleItemNotFound()
        }
        if (e.key == "2") {
        }
        if (e.key == "3") {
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
        <div className="w-full flex flex-row border-b-[1px] relative">
            <div className="flex pl-3 py-2 flex-[1] items-start flex-col border-r-[1px]">
                <div className="flex flex-row items-center justify-end w-full px-2">
                    <CheckBox size="md" checked={item?.selected} onChange={() => { item.selected = !item.selected }} />
                </div>
                <div className="flex flex-row space-x-2">
                    {item?.image_ids && item.image_ids?.length > 0 ?
                        <ImageView id={item.image_ids[0]} className="w-[72px] h-10" />
                        :
                        <div className="w-[72px] h-10 flex justify-center items-center">
                            <img src={"/images/logo.png"} className="object-cover" />
                        </div>
                    }
                    <div className="flex flex-col flex-1 space-y-1">
                        <span className="text-lmd font-medium text-black line-clamp-1">{item?.name}</span>
                        <span className="text-lxs">SKU: {item?.sku}</span>
                        <span className="text-lxs">{t('barcode')}: {item?.barcode}</span>
                    </div>
                </div>
            </div>
            {!item.isNotFound && item.system_quantity && item.system_quantity?.length > 0 && <div className=" w-[131px] text-center flex flex-col py-2">
                <span className="font-medium text-lmd">{t("quantity")}</span>
                {item?.system_quantity?.map((el, index) => (
                    <span key={index} className="text-gray-900">{el.quantity} {el.unit?.name}</span>
                ))}
            </div>}

            {item.system_quantity?.length == 0 &&
                <div className=" w-[131px] text-center justify-center flex flex-col py-2">
                    <span className="font-medium text-lmd">{t("emty_quantity")}</span>
                </div>
            }

            <div className="flex flex-[2] flex-col border-x-[1px] relative">
                <div className="flex pt-2 flex-col px-3 pb-2">
                    <div className="flex flex-row mb-2">
                        <span className="w-full text-lmd font-medium">{t("inventory_resault")}</span>
                        <Dropdown
                            className="absolute top-0 right-1"
                            trigger={["click"]}
                            menu={{
                                items: selectProductOpt,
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
                            {!item.isNotFound && item?.real_qty_checking?.length != item?.counting_units?.length &&
                                <div>
                                    <DropdownAddUnit data={handleDataUnit(item)}
                                        onSelect={(value) => addQuantiyToProduct(item, value)}
                                    />
                                </div>
                            }
                        </div>
                        <div className={"px-3 py-2 flex-1 bg-blue-50"}>
                            <div className="h-[49px] w-full text-md text-gray-500">
                                <InputEditing
                                    disabled={!item.isNotFound}
                                    value={item && item?.quality} onChange={(value) => { item!.quality = value; }}
                                    className='w-full border-b-[1px]'
                                    placeholder={t("quality") || ""} />
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <Modal
                open={isOpenModal}
                footer={null}
                className="ant-modal-simple-confirm"
                closable={false}
            >
                <ModalSimpleConfirm
                    label={t("lable_product_not_found") || ""}
                    onCancel={() => setOpenModal(false)}
                    onConfirm={() => handleConfrimNotFound(item)}
                />
            </Modal>
        </div>
    )
})