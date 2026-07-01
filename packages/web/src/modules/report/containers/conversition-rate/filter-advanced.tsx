import { observer } from "mobx-react"
import { useTranslation } from "react-i18next"
import { ButtonBase, IconBase } from "web-components"
import { FilterSelectEmployeeConversitionCare } from "./filter-select-advanced/filter-selecr-employee-care"
import { FilterSelectSoucerConvertionCare } from "./filter-select-advanced/filter-select-source"

export const FilterAdvancedConversition = observer(() => {
    const { t, } = useTranslation('table-change-status')

    return <div className="w-full h-full p-0 space-y-2 py-3">
        <div className="w-full flex space-x-2 px-3  items-center text-gray-500">
            <div className="flex flex-row flex-none space-x-1">
                <IconBase icon="source-outline" size={14} color={"currentColor"} />
                <span className="text-lmd"> {t("soucer")}:  </span>
            </div>
            <FilterSelectSoucerConvertionCare />
        </div>
        {/* <div className="w-full flex space-x-2 px-3 items-center text-gray-500">
            <div className="flex flex-row flex-none space-x-1">
                <IconBase icon="channel-outline" size={14} color={"currentColor"} />
                <span className="text-lmd"> {t("channel")}:  </span>
            </div>
            <FilterSelectEmployeeConversitionCare />
        </div> */}
        <div className="w-full flex space-x-2 px-3 items-center text-gray-500">
            <div className="flex flex-row flex-none space-x-1">
                <IconBase icon="takecare-outline" size={14} color={"currentColor"} />
                <span className="text-lmd"> {t("employee_care")}:  </span>
            </div>
            <FilterSelectEmployeeConversitionCare />
        </div>
        <div className="w-full p-2 flex justify-end border-y  space-x-3">
            <ButtonBase label={t("cancel")!} size="xs" />
            <ButtonBase template="ActionBlue" iconLeft="save" label={t("apply")!} size="xs" />
        </div>
    </div>
})