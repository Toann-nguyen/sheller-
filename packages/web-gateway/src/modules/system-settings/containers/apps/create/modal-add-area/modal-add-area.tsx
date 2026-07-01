import classNames from "classnames"
import { observer } from "mobx-react"
import { useTranslation } from "react-i18next"
import { SelectMultiDropdown } from "src/base/base-temp/select-multi-dropdown"
import { useCreateAppContext } from "src/context/systerm/app/create-app-context"
import { GROUD_TYPE } from "src/model/camera-model"
import { ButtonBase, IconBase } from "web-components"
import './style.css'
interface IProps {
    onCloseModal: (value: boolean) => void
}
export const ModalAddAreaContainer = observer(({ onCloseModal }: IProps) => {
    const [t,] = useTranslation("app");
    const { data, onAddArea } = useCreateAppContext();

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
    const onSubmit = () => {
        console.log("errr", data.errNameArea);
        onAddArea()
        onClose()
    }

    const onClose = () => {
        data.errNameArea = false
        data.name_area = ""
        onCloseModal(false)
    }

    return <div className=" flex flex-col w-full bg-white">
        <div className="px-6 py-5 border-b  w-full flex flex-row justify-between">
            <span className=" font-medium text-lxl ">{t("add_area")}</span>
            <button
                className=" "
                onClick={() => onCloseModal(false)}
            >
                <IconBase icon="close-outline" size={20} />
            </button>
        </div>
        <div className=" border-b py-6 space-y-6 px-6">
            <div className=" relative flex flex-col">
                <input className={classNames(" w-full caret-green-300 focus:border-green-300 outline-none p-2  text-md border rounded")}
                    placeholder={t("enter_area") || ""}
                    onChange={(e) => data.name_area = (e.target.value)}
                    value={data.name_area}
                />
                {data.errNameArea && <span className=" absolute top-10 text-lxs text-red-300">{t("err_area")}</span>}
            </div>
            <div>
                <span className="">{t("Tags")}</span>
                <SelectMultiDropdown
                    data={dataTags}
                    items={data.tags_area!}
                />
            </div>
        </div>
        <div className="px-6 py-5 border-b gap-x-2  w-full flex flex-row justify-end">
            <ButtonBase onClick={onClose} label={t("cancel")!} size="small" />
            <ButtonBase onClick={onSubmit}
                iconLeft="add-outline" template="ActionGreen" label={t("add_area")!} size="small" />
        </div>
    </div>
})