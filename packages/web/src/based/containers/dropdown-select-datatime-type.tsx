import { Dropdown } from "antd";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { IconBase } from "web-components";

type DateTimeType = "day" | "month" | "year"

interface Iprops {
    type: DateTimeType
    onSelectTypeFilter?: (type: DateTimeType) => void
}

export const DropdownSelectDatetimeType = observer(({ type, onSelectTypeFilter }: Iprops) => {
    const { t, i18n, ready } = useTranslation("common")
    const dataSort = [
        {
            key: "day",
            label: t("by_day")
        },
        {
            key: "month",
            label: t("by_month")
        },
        {
            key: "year",
            label: t("by_year")
        },
    ]

    const handleClick = (e) => {
        onSelectTypeFilter && onSelectTypeFilter(e.key)
    }

    return (
        <Dropdown
            trigger={['click']}
            menu={{
                items: dataSort as any,
                onClick: (e) => handleClick(e)
            }} >
            <button className='space-x-1 flex flex-row items-center border border-gray-100 px-3 py-2'>
                <span className="text-lmd">{dataSort?.find(x => x.key == type)?.label}</span>
                <IconBase icon="arrowdown" size={"16px"} />
            </button>
        </Dropdown>

    )
})