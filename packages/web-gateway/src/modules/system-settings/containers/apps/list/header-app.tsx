import { observer } from "mobx-react"
import { useState } from "react"
import { useTranslation } from "react-i18next"
import { useNavigate } from "react-router-dom"
import { BaseInputSearch } from "src/base/base-temp/base-InputSearch"
import { BaseFilterDropdown } from "src/base/base-temp/base-filter-dropdown"
import { ButtonBase } from "web-components"

export const HeaderAppContainer = observer(() => {
    const [t,] = useTranslation("app");
    const [selectDropdown, setSelectDropdown] = useState<string>("1");
    const navigate = useNavigate();
    const dataSort = [
        {
            key: "1",
            label: t("sort_A_Z")
        },
        {
            key: "2",
            label: t("sort_Z_A")
        },
    ]

    return <div className=" w-full pb-[30px] flex flex-row">
        <div className=" w-full flex flex-row justify-between ">
            <div className=" space-x-5 flex flex-row">
                <BaseInputSearch value={""} onChange={() => { }} />
                <BaseFilterDropdown data={dataSort} select={selectDropdown} setSelect={setSelectDropdown} />
            </div>
            <ButtonBase onClick={() => navigate("create")} className=" hover:bg-orange-300" iconLeft="add-outline" label={t("create_app")!} size="small" template="ActionOrange" />
        </div>
    </div>
})