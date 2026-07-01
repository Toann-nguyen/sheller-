import { mdiCircleSmall } from '@mdi/js';
import { Icon } from '@mdi/react';
import { ICountingUnit, INVENTORY_STATUS, IPositionModel, IQuantityModel, InventoryProductModel } from "core-server";
import { observer } from "mobx-react";
import { useTranslation } from 'react-i18next';
import { Colors } from 'web-assets';
import { DropdownAddUnit, IValueCountingUnit, IconBase } from 'web-components';
import { DropDownPositionSelect } from "../../dropdown-position-select";

interface Iprops {
    parent: InventoryProductModel
    item: IPositionModel
    index: number
    disabled?: boolean
    step?: number
}


export const PositionOfProductItem = observer(({ item, parent, disabled, step }: Iprops) => {
    const [t, i18n, ready] = useTranslation('inventory', { keyPrefix: 'create_inventory' });
    const changeQty = (object, value) => {
        if (!isNaN(value)) {
            object.quantity = Number(value)
        } else {
            object.quantity = 0
        }
    }

    const removePositionFromProduct = () => {
        parent.positions = parent.positions.filter(el => el != item)
    }

    const addQuantiyToPosition = (object: IPositionModel, value: IValueCountingUnit) => {
        let newQuantity = new IQuantityModel();
        newQuantity.quantity = Number(value.quantity)
        newQuantity.unit = value.counting_unit;
        object.quantitiesCombo = [...object.quantitiesCombo || [], newQuantity]
    }

    const handleDataUnit = (obj: InventoryProductModel): ICountingUnit[] => {
        let dataUnit: ICountingUnit[] = []
        obj.counting_units?.forEach(el => {
            if (item.quantitiesCombo?.find(qty => qty?.unit?.id == el.id)) {
            } else {
                dataUnit.push(el)
            }
        })
        return dataUnit
    }

    const removeQuantityFromProduct = (qtyCombo) => {
        item.quantitiesCombo = item.quantitiesCombo?.filter(el => el != qtyCombo)
    }

    return (
        <div className="flex flex-col bg-gray-50 p-1.5 relative">
            <DropDownPositionSelect
                disabled={disabled}
                value={item.name}
                onSelect={(value) => {
                    item.id = value.id
                    item.name = value.name
                }}
                className="w-[80%]" />

            {step != INVENTORY_STATUS.STATUS_FINISHED && <a className='cursor-pointer absolute top-0 right-1'
                onClick={() => removePositionFromProduct()}
            >
                <IconBase icon={"close-outline"} size={"16px"} color={Colors.gray[400]} />
            </a>}

            <div className='w-full flex flex-col'>
                {item.quantitiesCombo?.map((qtyCombo, index) => (
                    <div key={index} className='flex flex-row items-center'>
                        <Icon path={mdiCircleSmall} size={1} />
                        <input className="outline-none border-b-[1px] text-right bg-transparent w-[62px] mr-2"
                            onChange={e => {
                                changeQty(qtyCombo, e.target.value)
                            }}
                            disabled={disabled}
                            value={qtyCombo?.quantity} />
                        <span className="text-lmd font-normal mr-2" >{qtyCombo.unit?.name}</span>
                        {step != INVENTORY_STATUS.STATUS_FINISHED && <a className='cursor-pointer'
                            onClick={() => removeQuantityFromProduct(qtyCombo)}
                        >
                            <IconBase icon={"delete-outline"} size={"14px"} color={Colors.gray[400]} />
                        </a>}
                    </div>
                ))}
                {item.quantitiesCombo?.length != parent.counting_units?.length && step != INVENTORY_STATUS.STATUS_FINISHED
                    && <div>
                        <DropdownAddUnit
                            data={handleDataUnit(parent)}
                            onSelect={(value) => addQuantiyToPosition(item, value)}
                        />
                    </div>}
                {item.errorrChekingPosition && <span className=' font-normal text-lsm text-red-300'>{t(item.errorrChekingPosition)}</span>}
                {item.errorCheckQuantity && <span className=' font-normal text-lsm text-red-300'>{t(item.errorCheckQuantity)}</span>}
            </div>
        </div>
    )
})