import { Dropdown } from "antd";
import classNames from "classnames";
import { currencyFormat, currencyFormatToInt } from "core-common";
import { ACCCOUNTING_CATEGORY_TYPE, CategoryInBillDetail, SupportAllocation } from "core-server";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { onChangeToNumber } from "web-common";
import { IconBase } from "web-components";
import { DropdownSelectAccountingCategory } from "web-container";
import { ItemOrderAllocation } from "./item-order-allocation";

interface IProps {
    item?: CategoryInBillDetail
    onRemove: (item) => void
    categoryParentId?: number
    disabled?: boolean
    index: number
    type: ACCCOUNTING_CATEGORY_TYPE
    lastIndex?: number
    excludeIds: number[]
}

export const ItemContractAlocation = observer(({ item, onRemove, excludeIds, disabled, categoryParentId, index, lastIndex, type }: IProps) => {
    const { t } = useTranslation("accountant", { keyPrefix: "list" });

    const addCategory = (category) => {
        let newCategory = { ...new SupportAllocation(), ...category }
        item?.subCategory?.push(newCategory)
    }

    const onRemoveSub = (category) => {
        item!.subCategory = item?.subCategory?.filter(el => el.id != category.id)
    }

    return (
        <div className="flex flex-col w-full">
            <div className="flex flex-row">
                <div className="flex flex-col">
                    <div className="w-10 border-b border-l  flex-1 border-gray-200 ">
                    </div>
                    <div className={classNames("w-10 flex-1 border-gray-200",
                        { "border-l": index != lastIndex },
                        { "border-none": index == lastIndex }
                    )}>
                    </div>
                </div>
                <div className=" pt-2 flex w-full">
                    <div className="flex flex-row text-lmd py-2 px-2.5 w-full gap-2 bg-gray-50">
                        <div className="flex flex-col space-y-1 flex-1">
                            <span className="font-medium">{t("order")}</span>
                            <Dropdown
                                disabled={disabled}
                                trigger={['click']}
                                menu={{
                                    items: item?.orderList.filter(x => !excludeIds.includes(x.id!)).map((el) => {
                                        return {
                                            label: el.code!,
                                            key: el.id!
                                        }
                                    }),
                                    onClick: ({ key }) => {
                                        item!.orderSelect = item?.orderList.find(el => el.id == Number(key))
                                    }
                                }}
                            >
                                <div className="flex flex-row gap-2">
                                    <span>{item?.orderSelect?.code}</span>
                                    <IconBase icon="arrowdown" size={16} />
                                </div>
                            </Dropdown>
                        </div>
                        <div className="flex flex-col flex-1">
                            <span className="font-medium">{t("money_amount")}</span>
                            <input
                                disabled={disabled}
                                className="border-b border-gray-200 w-full text-right outline-none bg-transparent text-lmd"
                                value={currencyFormat(Number(item?.amount))}
                                onChange={(e) => item!.amount = onChangeToNumber(currencyFormatToInt(e.target.value))}
                            />
                        </div>
                        <div
                            className="w-10 flex flex-col flex-none items-center justify-center">
                            {!disabled && <button
                                onClick={() => { onRemove(item) }}
                            >
                                <IconBase icon="delete-outline" size={16} color={Colors.gray[400]} />
                            </button>}
                        </div>
                    </div>
                </div>
            </div>
            {item?.errorAmount && <span className="text-red-500 text-md">{t(item?.errorAmount)}</span>}
            {item?.errorOrder && <span className="text-red-500 text-md">{t(item?.errorOrder)}</span>}
            {item?.errorAllocation && <span className="text-red-500 text-md">{t(item?.errorAllocation)}</span>}
            {item?.errorTotalSubCateGory && <span className="text-red-500 text-md">{t(item?.errorTotalSubCateGory)}</span>}
            <div className={classNames("w-full flex flex-col pl-12 border-gray-200",
                { "border-l": index != lastIndex }
            )}>
                {item?.subCategory?.map((el, index) => (
                    <div className="flex flex-row text-lmd" key={index}>
                        <div className="flex flex-col">
                            <div className="w-10  border-l border-b flex-1 border-gray-200 ">
                            </div>
                            <div className={classNames("w-10 flex-1 border-gray-200",
                                { "border-l": index != (item!.subCategory!.length - 1) },
                                { "border-none": index == (item!.subCategory!.length - 1) }
                            )}>
                            </div>
                        </div>
                        <div className="pt-2">
                            <ItemOrderAllocation
                                categoryParentId={categoryParentId}
                                disabled={disabled}
                                item={el}
                                onRemove={(value) => { onRemoveSub(value) }} />
                        </div>
                    </div>
                ))}
                <div className="py-2">
                    {!disabled && <DropdownSelectAccountingCategory
                        disabled={disabled}
                        showButtonAdd={true}
                        categoryParentId={categoryParentId}
                        exclude_ids={item?.subCategory?.map(x => x.id!) || []}
                        type={type}
                        onSelect={(category) => addCategory(category)}
                    />}
                </div>
            </div>
        </div>
    )
})
