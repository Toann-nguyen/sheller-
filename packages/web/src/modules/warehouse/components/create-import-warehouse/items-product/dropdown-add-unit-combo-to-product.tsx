import { Dropdown } from "antd";
import { ICountingUnit } from "core-server";
import { observer } from "mobx-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { DropdownSelectUnits1 } from "src/based/containers/dropdown-select-unit1";
import { Colors } from "web-assets";
import { ButtonBase, IconBase } from "web-components";

export type UnitCombo = {
    unit?: ICountingUnit;
    quantity?: number;
    price?: number
}

interface IProps {
    onSelect?: (item: UnitCombo) => void;
    onBlur?: () => void;
    placeholder?: any;
}
export const DropDownAddUnitToProduct = observer(({ onSelect, onBlur, placeholder }: IProps) => {
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });
    const [isActiveDropdonw, setActiveDropdonw] = useState(false);

    return (
        <div className="relative flex-col flex">
            <Dropdown
                overlayStyle={{ zIndex: 99999 }}
                placement='bottomLeft'
                trigger={['click']}
                dropdownRender={()=><AddUnits
                    setActiveDropdonw={setActiveDropdonw}
                    onSelect={onSelect}
                />}
                open={isActiveDropdonw}
                onOpenChange={(value) => setActiveDropdonw(value)}
            >
                <div onClick={() => { }} className="cursor-pointer flex flex-row">
                    <IconBase icon="add-outline" size={'14px'} color={Colors.blue[400]} />
                    <span className=" text-blue-400 text-lxs">{placeholder}</span>
                </div>
            </Dropdown>
        </div >
    );
})

interface ISelectProductProps {
    onSelect?: (item: UnitCombo) => void;
    setActiveDropdonw: (value: boolean) => void;
}

const AddUnits = (({ onSelect, setActiveDropdonw }: ISelectProductProps) => {
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });
    const [unit, setUnit] = useState<ICountingUnit>()
    const [quantity, setQuantity] = useState<number>(0)
    const [price, setPrice] = useState<number>(0)

    const onChangeQuantity = (value) => {
        if (!isNaN(value)) {
            setQuantity(value)
        } else {
            setQuantity(0)
        }
    }
    const onChangePrices = (value) => {
        if (!isNaN(value)) {
            setPrice(value)
        } else {
            setPrice(0)
        }
    }

    const handleAddUnitsCombo = () => {
        let item: UnitCombo = {}
        item["unit"] = unit
        item["quantity"] = quantity
        item["price"] = price
        onSelect && onSelect(item)
        setActiveDropdonw(false)
    }


    return (
        <div className="w-[280px] bg-white flex flex-col rounded-b  border shadow-lg shadow-cyan-500/50">
            <div className="text-lmd font-medium text-gray-900 border-b p-3">{t("add")}</div>
            <div className="flex flex-col p-3 space-y-4">
                <div className="flex flex-row items-center space-x-2">
                    <span className="w-[100px] text-right">{t("unit")}:</span>
                    <DropdownSelectUnits1
                        value={unit?.name}
                        onSelect={(value) => setUnit(value)}
                    />
                </div>
                <div className="flex flex-row items-center space-x-2">
                    <span className="w-[100px] text-right">{t("quantity")}:</span>
                    <input className="focus:outline-none border-b text-right w-[100px]"
                        value={quantity}
                        onChange={(e) => onChangeQuantity(e.target.value)}
                    />
                </div>
                <div className="flex flex-row items-center space-x-2">
                    <span className="w-[100px] text-right">{t("price")}:</span>
                    <input className="focus:outline-none border-b text-right w-[100px]"
                        value={price}
                        onChange={(e) => onChangePrices(e.target.value)}
                    />
                </div>

            </div>
            <div className="flex flex-row justify-end border-t px-3 py-2">
                <ButtonBase
                    label={t('cancel') || ""}
                    template="ActionBase"
                    onClick={() => { setActiveDropdonw(false) }}
                    size="small"
                />
                <ButtonBase
                    label={t('add') || ""}
                    iconLeft="add-outline"
                    template="ActionBlue"
                    onClick={handleAddUnitsCombo}
                    size="small"
                />
            </div>
        </div >
    )
})