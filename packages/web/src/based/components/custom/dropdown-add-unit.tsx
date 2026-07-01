import { Dropdown } from "antd";
import classNames from "classnames";
import { CURRENCY_MONEY } from "core-assets";
import { currencyFormat, currencyFormatToInt } from "core-common";
import { ICountingUnit, IProductPriceSetting } from "core-server";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { ButtonBase, IconBase } from "../common";
export interface IValueCountingUnit {
    quantity: number;
    counting_unit: ICountingUnit;
    price?: number;
}
interface IProps {
    data: ICountingUnit[];
    priceSetting?: IProductPriceSetting[]
    showPrice?: boolean;
    onSelect?: (value: IValueCountingUnit) => void;
}

export const DropdownAddUnit = (props: IProps) => {
    const [t, i18n, ready] = useTranslation('common', { keyPrefix: "dropdown_add_unit" });
    const [isOpen, setOpen] = useState(false)
    const [price, setPrice] = useState<number>();
    const [quantity, setQuantity] = useState<number>();
    const [unit, setUnit] = useState<ICountingUnit>();
    const [error, setError] = useState<boolean>(false);
    const onChangePrice = (e) => {
        if (isNaN(currencyFormatToInt(e.target.value))) {
            setPrice(0)
        }
        else setPrice(currencyFormatToInt(e.target.value))
    };

    const onChangeQuantity = (e) => {
        const newQuantity = Number(e.target.value);
        if (!isNaN(newQuantity)) {
            setQuantity(newQuantity)
        }
        else setQuantity(0)
    };

    useEffect(() => {
        if (props.data && props.data.length > 0) {
            setUnit(props.data[0]);
        }
    }, [isOpen, props.data])

    useEffect(() => {
        if (props.priceSetting && props.priceSetting.length > 0) {
            setPrice(props.priceSetting.find(el => el.counting_unit_id === unit?.id)?.price || 0);
        }
    }, [isOpen, props.priceSetting])

    const validate = () => {
        setError(false);
        let isCheck = true;
        setError(false);
        if (!quantity) {
            isCheck = false;
        }
        if (props.showPrice && !price) {
            isCheck = false;
        }
        return isCheck;
    }
    const onAdd = () => {
        if (!validate()) {
            setError(true);
            return;
        }
        props.onSelect && props.onSelect({
            quantity: quantity!,
            counting_unit: unit!,
            price: price,
        })
        setOpen(false);
        onClear();
    }

    const onClear = () => {
        setQuantity(undefined);
        setPrice(undefined);
        setUnit(undefined);
        setError(false);
    }

    const renderDropdown = () => {
        return <div className="flex flex-col w-[280px] border shadow-lg bg-white">
            <div className="flex flex-col space-y-4 p-3">
                <div className="flex flex-row space-x-1">
                    <span className="w-24 text-right">{t("unit")}:</span>
                    <Dropdown
                        trigger={["click"]}
                        menu={{
                            style: { minWidth: 100 },
                            items: props.data.map((x) => {
                                return {
                                    label: x.name,
                                    key: x.id!,
                                }
                            }),
                            onClick: (item) => { setUnit(props.data.find(x => x.id === Number(item.key))) }
                        }}>
                        <button>
                            <span>{unit?.name}</span>
                            <IconBase icon="arrowdown" size={16} color={Colors.gray[900]} />
                        </button>
                    </Dropdown>
                </div>
                <div className="flex flex-row space-x-1">
                    <span className="w-24 text-right">{t("quantity")}:</span>
                    <input
                        placeholder="0"
                        className={classNames("focus:outline-none border-b w-[100px] text-right bg-transparent placeholder-gray-500",
                            { "border-red-300": error && !quantity }
                        )}
                        value={quantity || ""}
                        onChange={(e) => {
                            onChangeQuantity(e)
                        }}
                    />
                </div>
                {props.showPrice &&
                    <div className="flex flex-row space-x-1">
                        <span className="w-24 text-right">{t("price")} ({CURRENCY_MONEY.VND}):</span>
                        <input
                            placeholder="0"
                            className={classNames("focus:outline-none border-b w-[100px] text-right bg-transparent placeholder-gray-500",
                                { "border-red-300": error && !price }
                            )}
                            value={price ? currencyFormat(price) : ''}
                            onChange={(e) => {
                                onChangePrice(e)
                            }}
                        />
                    </div>
                }
            </div>
            <div className="h-12 flex flex-row border-t justify-end items-center space-x-2 px-3">
                <ButtonBase label={t("cancel")!} size="xxs"
                    onClick={() => {
                        setOpen(false)
                        onClear()
                    }}
                />
                <ButtonBase
                    onClick={onAdd}
                    iconLeft="add-outline" label={t("add")!} template="ActionBlue" size="xxs" />
            </div>
        </div>
    }
    return (
        <Dropdown dropdownRender={()=>renderDropdown()} trigger={["click"]}
            open={isOpen}
            onOpenChange={(open) => {
                setOpen(open)
                if (!open) {
                    onClear()
                }
            }}
        >
            <button onClick={(e) => {
                setOpen(!isOpen)
                e.stopPropagation()
            }}>
                <span className="text-blue-400 underline text-lxs">{t("add")}</span>
            </button>
        </Dropdown>
    );
};
