import classNames from "classnames";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { SelectMultiDropdown } from "src/base/base-temp/select-multi-dropdown";
import { useCreateAppContext } from "src/context/systerm/app/create-app-context";
import { GROUD_TYPE } from "src/model/camera-model";
import { Colors } from "web-assets";
import { IconBase } from "web-components";

export const SettingAppStep4Container = observer(() => {
    const [t,] = useTranslation("app");
    const { data } = useCreateAppContext()
    const dataTags = [
        {
            id: GROUD_TYPE.SYSTEM,
            label: t("Outdoor")
        },
        {
            id: GROUD_TYPE.SECURILITY,
            label: t("Test")
        },
        {
            id: GROUD_TYPE.INTERNAL_ONE,
            label: t("Station")
        },
        {
            id: GROUD_TYPE.INTERNAL_TWO,
            label: t("Airport")
        },

    ]

    return <div className=" w-[400px] flex flex-col">
        <span className=" font-medium text-lxl">{t("setting_app")}</span>
        <span className="pt-5">{t("name_app")}</span>
        <input className={classNames(" w-full caret-green-300 focus:border-green-300 outline-none p-2  text-md border rounded")}
            placeholder={t("enter_name_app") || ""}
            onChange={(e) => data.name = (e.target.value)}
            value={data.name}
        />
        <span className="pt-5">{t("Tags")}</span>
        <SelectMultiDropdown
            data={dataTags}
            items={data.tags!}
        />
        <button
            className=" mt-5 hover:bg-green-400 py-[9px] rounded text-white w-full flex flex-row bg-green-500 justify-center items-center gap-x-2">
            <IconBase icon="save-outline" color={Colors.white} size={16} />
            <span>{t("create_app")!}</span>
        </button>
        <button
            className=" hover:bg-gray-50 border mt-2  py-[9px] rounded w-full flex flex-row  justify-center items-center gap-x-2">
            <IconBase icon="show-outline" size={16} />
            <span>{t("create_app")!}</span>
        </button>
    </div>
})