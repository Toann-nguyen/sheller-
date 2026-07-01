import { mdiRadioboxBlank, mdiRadioboxMarked } from "@mdi/js";
import { Icon } from "@mdi/react";
import { CURRENCY_MONEY } from "core-assets";
import { currencyFormat, currencyFormatToInt } from "core-common";
import { DIMENSION_MESUREMENT_UNIT, GOODS_CATOGORIES, SHIPPING_PRICE_POLICY, SizeDimension, WEIGHT_MEASUREMENT_UNIT } from "core-model";
import { SetupShippingFeeContextType, useCreateSetupShippingFeeContext } from "core-modules";
import { observer } from "mobx-react";
import { useContext } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { hideLoading, showLoading } from "web-common";
import { ButtonBase, CheckBox, IconBase, InputEditing, Toast } from "web-components";
import { DropdownMesurementUnit } from "web-container";
import { ShipPayer } from "./create/ship-payer";
import { SelectShippingNation } from "./select-shipping-nation";
import { SelectShippingProvince } from "./select-shipping-province";
import { SelectWarehouseAddress } from "./select-warehouse-address";
import { ListSelectRegion } from "./swipper-slect-region/list-select-region";
interface IProps {
    context: any
}

export const CreateShippingFeeByRegion = observer((props: IProps) => {
    const [t, i18n, ready] = useTranslation("shipping", { keyPrefix: "setup_shipping_fee" })
    const { setCreate, onRefresh, itemUpdate, setItemUpdate } = useContext(props.context) as SetupShippingFeeContextType;
    const { data, onSubmit, onClear, onUpdate } = useCreateSetupShippingFeeContext();

    const onClose = () => {
        onClear();
        setItemUpdate(undefined);
        setCreate(false);
    }

    const onSubmitData = async () => {
        try {
            showLoading()
            let res = await onSubmit();
            if (res.status) {
                Toast(t('create_success'), 'success')
                onClose()
                onRefresh()
            } else {
                Toast(res.message ? res.message : t("error_add_new_policy"), 'error')
            }
            hideLoading()
        } catch (error) {
            console.log("error", error)
        }
    };

    const onUpdateData = async () => {
        try {
            showLoading()
            let res = await onUpdate();
            if (res.status) {
                Toast(t('update_success'), 'success')
                onClose()
                onRefresh()
            } else {
                Toast(res.message ? res.message : t("error_update_policy"), 'error')
            }
            hideLoading()

        } catch (error) {
            console.log("error", error)
        }
    };

    const onChangeQty = (value) => {
        if (!isNaN(value)) {
            return (value)
        } else {
            return 0
        }
    }

    const onRemoveAdress = (item) => {
        data.addressSelected = data.addressSelected?.filter(el => el.id !== item.id)
    }

    const handleChangeSelectCargoType = (id) => {
        if (data.specifications_and_weight?.includes(id)) {
            data.specifications_and_weight = data.specifications_and_weight?.filter(el => el != id)
        } else {
            data.specifications_and_weight = [...data.specifications_and_weight || [], id]
        }
    }

    const dataMesurement = [
        { id: WEIGHT_MEASUREMENT_UNIT.GRAM, name: t("gram") },
        { id: WEIGHT_MEASUREMENT_UNIT.KILOGRAM, name: t("kilogram") },
        { id: WEIGHT_MEASUREMENT_UNIT.PICULS, name: t("piculs") },
        { id: WEIGHT_MEASUREMENT_UNIT.TONS, name: t("tons") },
    ]

    const dataDimensionUnit = [
        { id: DIMENSION_MESUREMENT_UNIT.CENTERMETER, name: "cm" },
        { id: DIMENSION_MESUREMENT_UNIT.METER, name: "m" },
    ]

    let listCharacteristicActive = [
        { id: GOODS_CATOGORIES.FRAGILE_GOODS, icon: 'brokeglass-outline', label: t('characteristic1') },
        { id: GOODS_CATOGORIES.GOODS_THAT_ARE_EASILY_DAMAGED_BY_MOISTURE, icon: 'keepdry-outline', label: t('characteristic2') },
        { id: GOODS_CATOGORIES.GOODS_THAT_MUST_BE_CARRIED_BY_HAND, icon: 'handlewithcare-outline', label: t('characteristic3') },
        { id: GOODS_CATOGORIES.GOODS_THAT_ARE_FLAMMABLE_EXPLOSIVE_OR_IRRITATING, icon: 'flammable-outline', label: t('characteristic4') },
        { id: GOODS_CATOGORIES.GOODS_THAT_MUST_BE_KEPT_AWAY_FROM_RADIOACTIVE_MATERIALS, icon: 'upsign-outline', label: t('characteristic5') },
        { id: GOODS_CATOGORIES.GOODS_THAT_MUST_BE_KEPT_AT_A_CERTAIN_TEMPERATURE, icon: 'radiation-outline', label: t('characteristic6') },
        { id: GOODS_CATOGORIES.GOODS_THAT_MUST_BE_KEPT_AWAY_FROM_SUNLIGHT, icon: 'thermometer-outline', label: t('characteristic7') },
        { id: GOODS_CATOGORIES.GOODS_THAT_MUST_BE_KEPT_AWAY_FROM_MAGNETIC_FIELDS, icon: 'nosun-outline', label: t('characteristic8') },
        { id: GOODS_CATOGORIES.GOODS_THAT_MUST_BE_STORED_IN_A_SPECIFIC_ORIENTATION, icon: 'recyclable', label: t('characteristic9') },
        { id: GOODS_CATOGORIES.SECURE_GOODS_IN_THE_CORRECT_MANNER, icon: 'rightway', label: t('characteristic10') }
    ];

    console.log("data", data)

    return (
        <div className="w-full">
            <div className="w-full px-3 py-3.5 border-b border-gray-100">
                <span className="text-llg font-medium">{t("header")}</span>
            </div>
            <div className="flex flex-col space-y-2 py-3">
                <div className="flex flex-row gap-2 items-start">
                    <span className="text-md flex-none pl-[37px]">{t("policy_name")}:</span>
                    <div className="w-3/5 ">
                        <InputEditing
                            placeholder={t("enter_name") || ""}
                            value={data.policy_name}
                            onChange={(value) => { data.policy_name = value }}
                        />
                        {data.erorPolicyName && <span className=' font-normal text-lsm text-red-300'>{t(data.erorPolicyName)}</span>}
                    </div>
                </div>
                <div className="flex flex-col gap-2 pl-[91px]">
                    <span className="text-md flex-none ">{t("description")}:</span>
                    <div className="w-3/5 ">
                        <textarea
                            className="w-full h-20 p-2 bg-transparent outline-none border-gray-100 border"
                            placeholder={t("enter_name") || ""}
                            value={data.description}
                            onChange={(e) => { data.description = e.target.value }}
                        />
                    </div>
                </div>
            </div>
            <div className="w-full flex px-3 py-2 flex-col space-y-2">
                <span className="font-medium text-llg">{t("shipping_region")}</span>
                <div className="w-full flex flex-col space-y-1">

                    <div className="w-full flex flex-row space-x-2 items-center">
                        <span className="text flex-none md pl-[50px]">{t("nation")}:</span>
                        <SelectShippingNation />
                    </div>
                    <div className="w-full flex flex-row space-x-2 items-center">
                        <div className="flex-none">
                            <CheckBox
                                label={t("provinces") || ""}
                                primary
                                checked={data.isCheckProvince}
                                onChange={() => {
                                    data.isCheckProvince = !data.isCheckProvince
                                    data.provinces = []
                                    data.isCheckRegion = false
                                }}
                                size="xs"
                            />
                        </div>
                        {data.isCheckProvince && <SelectShippingProvince />}
                    </div>
                    {data.erorSelectProvince && <span className=' font-normal text-lsm text-red-300'>{t(data.erorSelectProvince)}</span>}
                    <div className="w-full flex flex-row space-x-2">
                        {data.isCheckProvince && <CheckBox
                            label={t("regions") || ""}
                            disabled={data.provinces.length == 0 ? true : false}
                            primary
                            checked={data.isCheckRegion}
                            onChange={() => {
                                data.isCheckRegion = !data.isCheckRegion
                                if (data.isCheckRegion) {
                                    data.list_address = []
                                }
                            }}
                            size="xs"
                        />}
                    </div>
                </div>
            </div>
            {data.isCheckRegion && data.isCheckProvince && data.provinces.length > 0 && <div className="w-full flex flex-col  bg-gray-50 py-1 px-3">
                <ListSelectRegion />
            </div>}
            <div className="flex flex-col w-full px-3 py-2 space-y-2.5">
                <span className="text-llg font-medium">{t("address_export_warehouse")}</span>

                {data.addressSelected?.map((item, index) => (
                    <>
                            <div key={index} className="flex flex-row w-[400px] justify-between px-3 py-2 space-y-1 bg-gray-50">
                                <div className="w-full">
                                    <span className="text-lmd font-medium text-black line-clamp-1">{item.name}</span>
                                    <span className="text-lxs font-medium text-gray-500">{item.address}, {item.ward_name}, {item.district_name}, {item.province_name}
                                    </span>
                                </div>
                                <span
                                    className="cursor-pointer"
                                    onClick={() => { onRemoveAdress(item) }}
                                >
                                    <IconBase icon="delete-outline" size={16} color={Colors.gray[500]} />
                                </span>
                            </div>
                    </>
                ))}
                <SelectWarehouseAddress />
                {/* {data.errorSelectWarehouse && <span className=' font-normal text-lsm text-red-300'>{t(data.errorSelectWarehouse)}</span>} */}
            </div>
            <div className="flex flex-col space-y-3 px-3 pt-2 pb-4">
                <span className="text-llg font-medium">{t("specification_and_weight")}</span>
                <div className="flex flex-row flex-wrap">
                    {listCharacteristicActive.map(x =>
                        <div className="basis-1/4 flex flex-row items-center space-x-1">
                            <CheckBox primary
                                size="xs"
                                checked={data.specifications_and_weight?.includes(x.id)}
                                onChange={() => {
                                    handleChangeSelectCargoType(x.id)
                                }}
                            />
                            <IconBase icon={x.icon} size={12} color={Colors.black} />
                            <span className="text-md text-gray-900">{x.label}</span>
                        </div>
                    )}
                </div>
                {data.errorSelectSpecification && <span className=' font-normal text-lsm text-red-300'>{t(data.errorSelectSpecification)}</span>}
                <div className="flex flex-col space-y-2">
                    <div className="flex flex-row items-center space-x-2">
                        <div className="flex fex-row space-x-1 items-center justify-end w-[200px] ">
                            <span className="text-lmd">{t("quantity")}</span>
                            (<DropdownMesurementUnit
                                className="font-medium"
                                data={dataMesurement}
                                id={data.mass?.massUnit}
                                onSelect={(item) => data.mass!.massUnit = item.id}
                            />):
                        </div>
                        <div className="flex flex-row space-x-2 items-center">
                            <span className="text-lmd">{t("from")}</span>
                            <input
                                className="w-[80px] bg-transparent outline-none border-gray-200 border-b text-center"
                                value={data.mass?.mass_from}
                                onChange={(e) => { data.mass!.mass_from = onChangeQty(e.target.value) }}
                                disabled={data.mass.isCheckAny}
                            />
                            <span className="text-lmd">{t("to")}</span>
                            <input
                                className="w-[80px] bg-transparent outline-none border-gray-200 border-b text-center"
                                value={data.mass?.mass_to}
                                onChange={(e) => { data.mass!.mass_to = onChangeQty((e.target.value)) }}
                                disabled={data.mass.isCheckAny}
                            />
                        </div>
                        <CheckBox
                            size="xs"
                            label={t("any") || ""}
                            checked={data.mass?.isCheckAny}
                            onChange={() => {
                                data.mass!.isCheckAny = !data.mass?.isCheckAny
                                if (data.mass.isCheckAny === true) {
                                    data.mass.mass_from = 0
                                    data.mass.mass_to = 0
                                }
                            }}
                        />
                    </div>
                    {data.errorMassInput && <span className=' font-normal text-lsm text-red-300'>{t(data.errorMassInput)}</span>}
                    <div className="flex flex-row items-center space-x-2">
                        <div className="flex fex-row space-x-1 items-center justify-end w-[200px]">
                            <span className="text-lmd">{t("dimmension")} (L x W x H)</span>
                            <DropdownMesurementUnit
                                className="font-medium"
                                data={dataDimensionUnit}
                                id={data.size?.dimensionUnit}
                                onSelect={(item) => { data.size!.dimensionUnit = item.id }}
                            />:
                        </div>
                        <div></div>
                        <CheckBox
                            size="xs"
                            label={t("any") || ""}
                            checked={data.size?.isCheckAny}
                            onChange={() => {
                                data.size!.isCheckAny = !data.size?.isCheckAny
                                if (data.size!.isCheckAny) {
                                    data.size.size_from = new SizeDimension()
                                    data.size.size_to = new SizeDimension()
                                }
                            }}
                        />
                    </div>
                    <div className="flex fex-row space-x-1 items-center ">
                        <div className="justify-end w-[200px] flex">
                            <span className="text-lmd">{t("length")}:</span>
                        </div>

                        <div className="flex flex-row space-x-2 items-center">
                            <span className="text-lmd">{t("from")}</span>
                            <div className="flex flex-row space-x-2">
                                <input
                                    className="w-[80px] bg-transparent outline-none border-gray-200 border-b text-center"
                                    value={data.size?.size_from?.length}
                                    onChange={(e) => { data.size!.size_from.length = onChangeQty(e.target.value) }}
                                    disabled={data.size?.isCheckAny}
                                />

                            </div>
                            <span className="text-lmd">{t("to")}</span>
                            <div className="flex flex-row space-x-2">
                                <input
                                    className="w-[80px] bg-transparent outline-none border-gray-200 border-b text-center"
                                    value={data.size?.size_to.length}
                                    onChange={(e) => { data.size!.size_to.length = onChangeQty(e.target.value) }}
                                    disabled={data.size?.isCheckAny}
                                />

                            </div>
                        </div>
                    </div>
                    <div className="flex fex-row space-x-1 items-center ">
                        <div className="justify-end w-[200px] flex">
                            <span className="text-lmd">{t("width")}:</span></div>

                        <div className="flex flex-row space-x-2 items-center">
                            <span className="text-lmd">{t("from")}</span>
                            <div className="flex flex-row space-x-2">
                                <input
                                    className="w-[80px] bg-transparent outline-none border-gray-200 border-b text-center"
                                    value={data.size?.size_from.width}
                                    onChange={(e) => { data.size!.size_from.width = onChangeQty(e.target.value) }}
                                    disabled={data.size?.isCheckAny}
                                />
                            </div>
                            <span className="text-lmd">{t("to")}</span>
                            <div className="flex flex-row space-x-2">
                                <input
                                    className="w-[80px] bg-transparent outline-none border-gray-200 border-b text-center"
                                    value={data.size?.size_to.width}
                                    onChange={(e) => { data.size!.size_to.width = onChangeQty(e.target.value) }}
                                    disabled={data.size?.isCheckAny}
                                />
                            </div>
                        </div>
                    </div>
                    <div className="flex fex-row space-x-1 items-center ">
                        <div className="justify-end w-[200px] flex">
                            <span className="text-lmd">{t("height")}:</span></div>

                        <div className="flex flex-row space-x-2 items-center">
                            <span className="text-lmd">{t("from")}</span>
                            <div className="flex flex-row space-x-2">
                                <input
                                    className="w-[80px] bg-transparent outline-none border-gray-200 border-b text-center"
                                    value={data.size?.size_from.height}
                                    onChange={(e) => { data.size!.size_from.height = onChangeQty(e.target.value) }}
                                    disabled={data.size?.isCheckAny}
                                />
                            </div>
                            <span className="text-lmd">{t("to")}</span>
                            <div className="flex flex-row space-x-2">
                                <input
                                    className="w-[80px] bg-transparent outline-none border-gray-200 border-b text-center"
                                    value={data.size?.size_to.height}
                                    onChange={(e) => { data.size!.size_to.height = onChangeQty(e.target.value) }}
                                    disabled={data.size?.isCheckAny}
                                />
                            </div>
                        </div>
                    </div>
                    {data.errorSizeINput && <span className=' font-normal text-lsm text-red-300'>{t(data.errorSizeINput)}</span>}
                </div>
            </div>
            <div className="flex flex-col space-y-3 py-2 px-3 bg-gray-50">
                <span className="text-llg font-medium">{t("shippping_fee_policy")}</span>
                <div className="flex flex-col space-y-1">
                    <div className="flex flex-row space-1">
                        <button
                            onClick={() => {
                                data.pricePolicyApplyType = SHIPPING_PRICE_POLICY.FIX_PRICE;
                                data.shipping_fee = data.fix_price
                            }
                            }
                            className="flex items-center justify-start space-x-2">
                            {data.pricePolicyApplyType == SHIPPING_PRICE_POLICY.FIX_PRICE ?
                                <Icon path={mdiRadioboxMarked}
                                    size={"14px"} color={Colors.blue[600]}
                                />
                                :
                                <Icon path={mdiRadioboxBlank}
                                    size={"14px"} color={Colors.gray[800]}
                                />

                            }
                            <span>{t('fixed_price') + " " + (CURRENCY_MONEY.VND)}</span>
                        </button>
                        <input
                            disabled={data.pricePolicyApplyType != SHIPPING_PRICE_POLICY.FIX_PRICE}
                            className="w-[100px] bg-transparent outline-none border-gray-200 border-b text-right"
                            value={currencyFormat(data.fix_price)}
                            onChange={(e) => { data.fix_price = onChangeQty(currencyFormatToInt(e.target.value)) }}
                        />
                    </div>
                    {data.errorFillFixPrice && <span className=' font-normal text-lsm text-red-300'>{t(data.errorFillFixPrice)}</span>}
                    <div className="flex flex-row space-1">
                        <button
                            onClick={() => {
                                data.pricePolicyApplyType = SHIPPING_PRICE_POLICY.PRICE_PER_WEIGHT
                                data.shipping_fee = data.price_per_weight
                            }}
                            className="flex items-center justify-start space-x-2">
                            {data.pricePolicyApplyType == SHIPPING_PRICE_POLICY.PRICE_PER_WEIGHT ?
                                <Icon path={mdiRadioboxMarked}
                                    size={"14px"} color={Colors.blue[600]}
                                />
                                :
                                <Icon path={mdiRadioboxBlank}
                                    size={"14px"} color={Colors.gray[800]}
                                />

                            }
                            <div className="flex flex-row space-x-1">
                                <span>{t('shipping_fee') + " " + (CURRENCY_MONEY.VND) + "/1"}</span>
                                <DropdownMesurementUnit
                                    className="font-medium"
                                    data={dataMesurement}
                                    id={data.massPerOneUnit}
                                    onSelect={(item) => { data.massPerOneUnit = item.id }}
                                />
                            </div>
                        </button>
                        <input
                            disabled={data.pricePolicyApplyType != SHIPPING_PRICE_POLICY.PRICE_PER_WEIGHT}
                            className="w-[100px] bg-transparent outline-none border-gray-200 border-b text-right"
                            value={(currencyFormat(data.price_per_weight))}
                            onChange={(e) => { data.price_per_weight = onChangeQty(currencyFormatToInt(e.target.value)) }}
                        />
                    </div>
                    {data.errorFillPricePerOne && <span className=' font-normal text-lsm text-red-300'>{t(data.errorFillPricePerOne)}</span>}
                </div>
            </div>
            <ShipPayer />
            <div className="w-full py-2.5 px-3 flex flex-row justify-end border-y border-gray-100">
                <ButtonBase
                    template="ActionBase"
                    size="small"
                    label={t("cancel") || ""}
                    onClick={() => { onClose() }}
                />
                {itemUpdate ?
                    <ButtonBase
                        iconLeft="add-outline"
                        template="ActionBlue"
                        size="small"
                        label={t("update") || ""}
                        onClick={() => { onUpdateData() }}
                    />
                    :
                    <ButtonBase
                        iconLeft="add-outline"
                        template="ActionBlue"
                        size="small"
                        label={t("create_new") || ""}
                        onClick={() => { onSubmitData() }}
                    />
                }
            </div>
        </div>
    )

})