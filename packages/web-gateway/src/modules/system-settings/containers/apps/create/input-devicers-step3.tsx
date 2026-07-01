import { observer } from "mobx-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { BaseInputSearch } from "src/base/base-temp/base-InputSearch";
import { BaseFilterDropdown } from "src/base/base-temp/base-filter-dropdown";
import { useCreateAppContext } from "src/context/systerm/app/create-app-context";
import { STEP_APPLICATION } from "src/model/app-model";

export const InputDevicersStep3Container = observer(() => {
    const [t,] = useTranslation("app");
    const [selectDropdown, setSelectDropdown] = useState<string>("1");
    const { data } = useCreateAppContext()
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

    return <div className=" w-full">
        <div className=" py-5 space-x-5 flex flex-row">
            <BaseInputSearch value={""} onChange={() => { }} />
            <BaseFilterDropdown data={dataSort} select={selectDropdown} setSelect={setSelectDropdown} />
        </div>
        <div className=" flex-wrap w-full flex flex-row gap-5">
            <ItemCamera />
        </div>

    </div>
})


const ItemCamera = observer(() => {
    const { data } = useCreateAppContext()
    return <div onClick={() => data.step = STEP_APPLICATION.CONFIG_STEP4}
        className="w-[285px] h-[294px] bg-green-100 opacity-60 ">

    </div>

})
