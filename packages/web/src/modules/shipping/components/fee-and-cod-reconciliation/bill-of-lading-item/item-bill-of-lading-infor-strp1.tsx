import { CURRENCY_MONEY } from "core-assets";
import { SHIPPING_PROCESSING_TYPE } from "core-model";
import { useCreateControllingBillsContext } from "core-modules";
import { BillOfLadingForControlModel, OrderNeedToBeChecked } from "core-server";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { dataProductCharacteristic } from "web-common";
import { IconBase, InputEditing } from "web-components";
import { InputCustom } from "./input_custom";
import { SelectCharacteristic } from "./select-characteristic";

interface Iprops {
    item: BillOfLadingForControlModel
    order?: OrderNeedToBeChecked
}

export const ItemBillOfladingInforStep1 = observer(({ item, order }: Iprops) => {
    const [t, i18n, ready] = useTranslation('shipping', { keyPrefix: "fee_and_code_reconciliation" })
    const { data } = useCreateControllingBillsContext()

    const removeExportBillReference = (obj: BillOfLadingForControlModel) => {
        data.export_bill_reference.forEach(el => {
            if (el.id == obj.export_lists_id) {
                el.items = el.items?.filter(packageObj => packageObj.package_id != obj.package_id)
            }
        })
        data.export_bill_reference = data.export_bill_reference.filter(el => el.items?.length != 0)
    }

    const onRemoveItem = () => {
        order!.bill_of_lading = order!.bill_of_lading.filter(el => el.package_code != item.package_code)
        removeExportBillReference(item)
        if (order?.bill_of_lading.length == 0) {
            data.dataOrder = data.dataOrder.filter(el => el.id != order.id)
        }
    }

    return (
        <div className="w-full flex flex-row border-b px-3 py-2">
            <div className="flex flex-col flex-[0.5]">
                <div className="flex flex-col space-y-1 flex-1">
                    <span className="text-lxs text-gray-500">{t("bill_of_lading")}</span>
                    <span className="text-lmd text-gray-900">{item.transport_code}</span>
                </div>
                <div className="flex flex-col space-y-1 flex-1">
                    <span className="text-lxs text-gray-500">{t("package_code")}</span>
                    <span className="text-lmd text-gray-900">{item.package_code}</span>
                </div>
            </div>
            <div className="flex flex-col space-y-1 flex-1">
                <span className="text-lxs text-gray-500">{t("receiver")}</span>
                <div className="flex flex-col">
                    <div className="flex flex-row space-x-2 items-center">
                        <IconBase size={12} icon="profile-outline" color={Colors.gray[700]} />
                        <span className="text-lmd font-medium">{item.shipping_address?.name} - {item.shipping_address?.phone_number}</span>
                    </div>
                    <div className="flex flex-row space-x-2 items-center">
                        <IconBase size={12} icon="building-outline" color={Colors.gray[700]} />
                        <span className="text-lmd">{item.shipping_address?.address}</span>
                    </div>
                    <span className="text-lmd">{item.shipping_address?.ward}, {item.shipping_address?.district}, {item.shipping_address?.province}</span>
                </div>
            </div>
            <div className="flex flex-col space-y-2 flex-1">
                <span className="text-lxs text-gray-500">{t("shipvendor_forControll_info")}</span>
                <div className="flex flex-col space-y-1.5">
                    <div className="flex flex-row items-center space-x-2">
                        <div className={"w-full"}>
                            <InputEditing
                                placeholder={t("enter_package_template_name") || ""}
                                className={"font-medium text-lmd"}
                                value={item.ship_vendor_specification_name}
                                onChange={value => item.ship_vendor_specification_name = value}
                            />
                        </div>
                    </div>
                    <div className="flex flex-row items-center space-x-2">
                        <span className="flex-none text-lmd text-gray-500">{"LxWxH"} (mm): </span>
                        <div className={"w-full flex flex-row space-x-2"}>
                            <InputCustom
                                type="number"
                                className="border-b w-20 outline-none text-right"
                                value={item.ship_vendor_long}
                                onChange={value => item.ship_vendor_long = value}
                            />
                            <InputCustom
                                type="number"
                                className="border-b w-20 outline-none text-right"
                                value={item.ship_vendor_width}
                                onChange={value => item.ship_vendor_width = value}
                            />
                            <InputCustom
                                type="number"
                                className="border-b w-20 outline-none text-right"
                                value={item.ship_vendor_height}
                                onChange={value => item.ship_vendor_height = value}
                            />
                        </div>
                    </div>
                    <div className="flex flex-row items-center space-x-2">
                        <span className="flex-none text-lmd text-gray-500">{t("weight")} (gram):</span>
                        <div className={"w-2/3"}>
                            <InputCustom
                                type="number"
                                className="border-b w-20 outline-none text-right"
                                value={item.ship_vendor_weight}
                                onChange={value => item.ship_vendor_weight = value}
                            />
                        </div>
                    </div>
                    <div className="flex flex-row  items-center space-x-2">
                        <span className="flex-none text-lmd text-gray-500">{t("shipping_fee")} ({CURRENCY_MONEY.VND}): </span>
                        <div className={"w-2/3"}>
                            <InputCustom
                                type="number"
                                className="border-b w-30 outline-none text-right"
                                value={item.ship_vendor_fee}
                                onChange={value => item.ship_vendor_fee = (value)}
                            />
                        </div>
                    </div>
                    <div className="flex flex-row  items-center space-x-1">
                        <span className="flex-none text-lmd text-gray-500">{t("attribute")}: </span>
                        <div className="space-x-1 flex flex-row">
                            {dataProductCharacteristic.filter(el => item.ship_vendor_pack_characteristic?.includes(el.id)).map((el, index) => (
                                <span>
                                    <IconBase icon={el.icon} size={16} color={Colors.gray[600]} />
                                </span>
                            ))}
                        </div>
                        <div className={"w-2/3"}>
                            <SelectCharacteristic
                                data={dataProductCharacteristic}
                                value={item.ship_vendor_pack_characteristic}
                                onRemove={value => item.ship_vendor_pack_characteristic = item.ship_vendor_pack_characteristic?.filter(id => id != value.id)}
                                onSelect={value => {
                                    item.ship_vendor_pack_characteristic?.push(value.id)
                                }}
                            />
                        </div>
                    </div>
                </div>
                {item.errorFullfill && data.isCheckValidate && <span className="text-lsm font-normal text-red-300">{t(item.errorFullfill)}</span>}
            </div>
            <div className="flex flex-col flex-1 justify-center items-center">
                <span className="text-lmd text-gray-900">{item.status == SHIPPING_PROCESSING_TYPE.CUSTOMER_RECEIVED ? t("shipped") : ""}</span>
            </div>
            <div >
                {order && <button
                    onClick={() => onRemoveItem()}
                >
                    <IconBase icon="delete-outline" size={16} color={Colors.gray[400]} />
                </button>}
            </div>
        </div>
    )
})