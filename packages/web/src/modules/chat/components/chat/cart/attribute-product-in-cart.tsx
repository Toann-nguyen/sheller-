import classNames from "classnames";
import { ICountingUnit, IItemCart } from "core-server";
import { observer } from "mobx-react";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { ButtonBase } from "web-components";
interface IProps {
    item: IItemCart;
    isOpen: boolean;
    onClose: () => void;
    onConfirm: (priceConfig?: (number | undefined)[]) => void;
    excludeProduct?: IItemCart[];
}
export const AttributeProductInCart = observer(({ excludeProduct, onConfirm, onClose, item, isOpen }: IProps) => {
    const [t, i18n, ready] = useTranslation("order", { keyPrefix: 'cart' });
    const [priceConfig, setPriceConfig] = useState<(number | undefined)[]>([]);
    const [unit, setUnit] = useState<ICountingUnit>();

    useEffect(() => {
        if (isOpen) {
            // let unitTemp = item.product?.counting_units?.find(x => x.id === item.counting_unit_id)
            // setUnit(JSON.parse(JSON.stringify(unitTemp)));
            if (item.super_attributes && item.super_attributes.length > 0)
                setPriceConfig(JSON.parse(JSON.stringify(item.super_attributes)));
        }
    }, [isOpen])

    const onSelectConfig = (index, value) => {
        if (priceConfig) {
            let configurable_attributeTemp = priceConfig;
            configurable_attributeTemp[index] = value;
            setPriceConfig([...configurable_attributeTemp]);
        }
    }

    const onSubmit = () => {
        onConfirm(priceConfig);
    }

    console.log('excludeProduct', excludeProduct)
    console.log('item', item)

    let attributeSelected = excludeProduct?.map((x) => x.super_attributes);
    let firstAttribute: number[] = [];
    let lastAttribute: number[] = [];
    item.product?.configurable_attributes?.forEach((item, index) => {
        attributeSelected?.forEach((obj) => {
            if (index === 0) {
                if (obj && obj?.length > 0)
                    firstAttribute.push(obj[0]);
            }
            if (index === 1) {
                if (obj && obj?.length > 0)
                    lastAttribute.push(obj[1]);
            }
        })
    })

    return <div className="bg-white shadow-lg w-[400px] p-3 space-y-4">
        {item.product?.configurable_attributes && item.product?.configurable_attributes.length > 0 &&
            <div className="space-y-3">
                {item.product?.configurable_attributes?.map((item, index) =>
                    <div key={index} className="flex flex-col">
                        <div className="flex-none py-1">
                            <span>{item.name}</span>
                        </div>
                        <div className="flex flex-wrap gap-2">
                            {item.values?.map((obj, j) =>
                                <>
                                    {index == 0 &&
                                        <button key={j}
                                            disabled={firstAttribute.includes(j)}
                                            onClick={() => onSelectConfig(index, j)}
                                            className={classNames("border px-2 py-1 rounded-[2px] hover:border-blue-600 text-gray-700",
                                                { "bg-blue-600 text-white": priceConfig && priceConfig[index] === j },
                                                { "opacity-50 hover:border-gray-100": firstAttribute.includes(j) }
                                            )}>
                                            <span className="text-xs">{obj}</span>
                                        </button>
                                    }
                                    {index == 1 &&
                                        <button key={j}
                                            disabled={lastAttribute.includes(j)}
                                            onClick={() => onSelectConfig(index, j)}
                                            className={classNames("border px-2 py-1 rounded-[2px] hover:border-blue-600 text-gray-700",
                                                { "bg-blue-600 text-white": priceConfig && priceConfig[index] === j },
                                                { "opacity-50": lastAttribute.includes(j) }
                                            )}>
                                            <span className="text-xs">{obj}</span>
                                        </button>
                                    }
                                </>
                            )}
                        </div>
                    </div>
                )}
            </div>
        }
        {/* <div className="flex flex-col">
            <div className="py-1 flex-none">
                <span>{t("unit")}</span>
            </div>
            <div className="flex flex-wrap gap-2">
                {item.product?.counting_units?.map((item, index) =>
                    <button key={index}
                        onClick={() => setUnit(item)}
                        className={classNames("border px-2 py-1 rounded-[2px] hover:border-blue-600 text-gray-700",
                            { "bg-blue-600 text-white": unit?.id === item.id }
                        )}>
                        <span className="text-xs">{item.name}</span>
                    </button>
                )}
            </div>
        </div> */}
        <div className="flex flex-row space-x-4 px-3 justify-end">
            <ButtonBase label={t("cancel")!} template="ActionBase" size="xs" onClick={onClose} />
            <ButtonBase label={t("confirm")!} template="ActionBlue" size="xs" onClick={onSubmit} />
        </div>
    </div>
})