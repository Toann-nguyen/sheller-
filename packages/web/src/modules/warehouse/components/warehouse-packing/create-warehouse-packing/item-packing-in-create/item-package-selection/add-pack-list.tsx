import classNames from "classnames";
import { useCreatePackingWarehousesContext } from "core-modules";
import { PackingOrderExtends, PackingPackageModel, SaleOrderItemExtend } from "core-server";
import { observer } from "mobx-react";
import { useEffect, useReducer, useState } from "react";
import { useTranslation } from "react-i18next";
import { ButtonBase, ButtonIcon, IconBase } from "web-components";
import { ListPack } from "./list-pack";


interface IAddPackListProps {
    item: SaleOrderItemExtend;
    order: PackingOrderExtends;
    onClose: () => void;
    flag: number;
    onSelectDetail: (pack) => void;
    onEditConfig: (pack) => void;
}
export const AddPackList = observer(({ item, onClose, order, flag, onSelectDetail, onEditConfig }: IAddPackListProps) => {
    const [t, i18n, ready] = useTranslation('warehouse-packing', { keyPrefix: 'create_packing' });
    const { data, addPackage, addQtyToPackage } = useCreatePackingWarehousesContext()
    const [packSelect, setPackSelect] = useState<PackingPackageModel>();
    const [, forceUpdate] = useReducer(x => x + 1, 0);
    useEffect(() => {
        setPackSelect(undefined);
    }, [flag])

    const checkProductCompletelyPacked = () => {
        return item.qty_packing?.every(el => el.qty == 0)
    }

    const onSelectPack = (pack) => {
        setPackSelect(pack);
    }
    const onAddToPack = () => {
        if (packSelect) {
            addQtyToPackage(item, packSelect);
        }
    }
    const onChangeInput = (e, temp) => {
        const newValue = Number(e.target.value);
        if (isNaN(newValue)) {
            temp.qtyInput = 0;
        } else {
            if (newValue > temp.qty) {
                temp.qtyInput = temp.qty;
            } else {
                temp.qtyInput = newValue;
            }
        }
        forceUpdate();
    }
    const onKeyPress = (e) => {
        if (isNaN(Number(e.key))) {
            e.preventDefault();
        }
    }

    return <>
        <div className="px-3 h-8 flex-none space-x-1 justify-between flex items-center">
            <span className="text-lg line-clamp-1 font-medium">{item.name}</span>
            <button onClick={onClose}>
                <IconBase icon="close-outline" size={20} />
            </button>
        </div>
        <div className="px-3 bg-gray-50">
            <span className="text-sm">{t("select_product_to_packing")}</span>
        </div>
        <ListPack orderId={order?.id}
            itemAdd={item}
            onSelect={onSelectPack}
            packSelect={packSelect}
            onSelectDetail={onSelectDetail}
            onEditConfig={onEditConfig}
        />
        <div className="px-2 py-1 w-full left-0 right-0 justify-between bg-white border border-gray-200 flex items-center">
            <div className="flex space-x-1  w-2/3">
                <ButtonIcon icon="add-outline" size="xs" onClick={() => addPackage(order)} />
                {item.qty_packing!.length > 0 &&
                    <div className="flex flex-row">
                        <div className="h-8 flex-none flex items-center">
                            <span className="flex-none">{t('packing_to_package')}: </span>
                        </div>
                        <div className="flex flex-col w-full">
                            {item.qty_packing?.map((temp, index) => (
                                <div className="space-x-1 w-full" key={index}>
                                    <input
                                        disabled={temp.qty === 0}
                                        value={temp.qtyInput || 0}
                                        onKeyPress={(e) => {
                                            onKeyPress(e)
                                        }}
                                        onChange={(e) => {
                                            onChangeInput(e, temp)
                                        }}
                                        className={classNames(`focus:outline-none bg-transparent focus:ring-2 focus:ring-transparent 
                                                    w-10 hover:none border-b text-center`
                                        )} />
                                    <span className="text-neutral-900">/{temp.qty}</span>
                                    <span>{temp.counting_unit_name}</span>
                                </div>))}
                        </div>
                    </div>
                }
            </div>

            {item.qty_packing!.length > 0 &&
                <ButtonBase
                    onClick={onAddToPack}
                    disabled={!packSelect || checkProductCompletelyPacked()}
                    size="xs"
                    label={t("add_to")!}
                    iconLeft="add-outline"
                    template="ActionBlue"
                />
            }
        </div>
    </>
})
