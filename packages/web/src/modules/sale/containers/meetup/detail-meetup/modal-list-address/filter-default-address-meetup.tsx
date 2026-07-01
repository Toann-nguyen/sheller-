import { observer } from "mobx-react"
import { useTranslation } from "react-i18next"
import { Colors } from "web-assets"
import { IconBase } from "web-components"
import { FilterSelectProvinceAddress } from "./filter-select-province"

export const FillterDefaultAddressMeetup = observer(() => {
    const [t, i18n, ready] = useTranslation("meet-up", { keyPrefix: "detail" })
    return <div className=" py-2 px-3 flex flex-row gap-x-3">
        <div className=" whitespace-nowrap space-x-1 flex flex-row items-center">
            <IconBase icon="location-outline" size={12} color={Colors.gray[500]} />
            <span>{t("location")}:</span>
        </div>
        <FilterSelectProvinceAddress />
    </div>
})