import { currencyFormat, currencyFormatToInt } from "core-common";
import { ACCCOUNTING_CATEGORY_TYPE, SupportAllocation } from "core-server";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { onChangeToNumber } from "web-common";
import { IconBase } from "web-components";
import { DropdownSelectAccountingCategory } from "web-container";

interface IProps {
    item?: SupportAllocation
    onRemove: (value) => void
    disabled?: boolean
    categoryParentId?: number
    type?: ACCCOUNTING_CATEGORY_TYPE
}

export const ItemOrderAllocation = observer(({ item, onRemove, disabled = false, categoryParentId, type = ACCCOUNTING_CATEGORY_TYPE.REVENUE }: IProps) => {
    const { t } = useTranslation("accountant", { keyPrefix: "receipt_bill" });

    const reNewCategory = (newCategory) => {
        item!.id = newCategory.id
        item!.name = newCategory.name
    }

    return (
        <div className="flex flex-row text-lmd py-2 px-2.5 w-full gap-2 bg-gray-50">
            <div className="flex flex-col flex-1">
                <span className="font-medium">{t("monney_count")}</span>
                <input
                    disabled={disabled}
                    className="h-full w-full border-gray-200 border-b focus:border-blue-600 text-left outline-none bg-transparent text-lmd"
                    value={currencyFormat(Math.round(Number(item?.amount)))}
                    onChange={(e) => item!.amount = onChangeToNumber(currencyFormatToInt(e.target.value))}
                />
            </div>
            <div className="flex flex-col flex-1">
                <span className="font-medium">{t("category")}</span>
                <DropdownSelectAccountingCategory
                    exclude_ids={item?.id ? [item?.id] : []}
                    value={item}
                    disabled={disabled}
                    showArrowDown={true}
                    categoryParentId={categoryParentId}
                    type={type}
                    onSelect={(category) => reNewCategory(category)}
                />
            </div>
            <div
                className="w-14 flex flex-col items-center justify-center">
                {!disabled && <button
                    onClick={() => { onRemove(item) }}
                >
                    <IconBase icon="delete-outline" size={16} color={Colors.gray[400]} />
                </button>}
            </div>
        </div>
    )
})
