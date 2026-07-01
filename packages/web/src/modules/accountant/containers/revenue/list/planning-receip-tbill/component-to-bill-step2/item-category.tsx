import { currencyFormat, currencyFormatToInt } from "core-common"
import { CategoryInBillDetail } from "core-server"
import { observer } from "mobx-react"
import { Colors } from "web-assets"
import { onChangeToNumber } from "web-common"
import { IconBase } from "web-components"

interface Iprops {
    item: CategoryInBillDetail
    onRemove: (item) => void
}

export const ItemCategory = observer(({ item, onRemove }: Iprops) => {

    return (
        <div className="flex flex-row items-center group2">
            <span className="flex-none text-lmd">{item.name}</span>
            <div className="flex flex-row w-full justify-end  space-x-2">
                <input
                    className="w-22 border-b focus:outline-none text-right"
                    value={currencyFormat(item.amount)}
                    onChange={(e) => item.amount = onChangeToNumber(currencyFormatToInt(e.target.value))}
                />
                {/* <span >{CURRENCY_MONEY.VND}</span> */}
                <button
                    className="invisible group2-hover:visible"
                    onClick={() => onRemove(item)}>
                    <IconBase icon="delete-outline" size={16} color={Colors.gray[400]} />
                </button>
            </div>
        </div>
    )
})
