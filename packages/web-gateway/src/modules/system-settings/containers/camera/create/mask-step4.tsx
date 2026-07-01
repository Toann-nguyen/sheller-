import { observer } from "mobx-react"
import { useTranslation } from "react-i18next"
import { useNavigate } from "react-router-dom"
import { useCreateCameraContext } from "src/context/systerm/camera/create-camera-context"
import { STEP_CAMERA } from "src/model/camera-model"
import { Colors } from "web-assets"
import { ButtonBase, IconBase } from "web-components"

export const MaskStep4 = observer(() => {
    const [t,] = useTranslation("camera");
    const { data } = useCreateCameraContext();
    const navigate = useNavigate();

    const onEnd = () => {
        data.step = STEP_CAMERA.ADD_CAMERA_STEP1
        navigate("/system/camera")
    }
    return <div className="  mt-5 w-full bg-white px-6 pt-6 pb-[113px]">
        <div className="gap-x-6 flex flex-row ">
            <div className=" relative">
                <div className=" w-[816px] h-[489px] bg-green-50">

                </div>
                <button className=" absolute bottom-6 right-6 p-2 px-2.5 bg-green-400 rounded-full hover:bg-green-300 "><IconBase icon="add-outline" size={16} color={Colors.white} /></button>
            </div>

            <div className="flex-col flex">
                <span className=" text-lxl font-medium">{t("config_mask")}</span>
                <button className=" whitespace-nowrap px-[95px] mt-6 text-green-300 w-full py-[9px] border rounded border-green-400 hover:bg-green-400 hover:text-white ">{t('config_object')}</button>
            </div>
        </div>
        <div className=" pt-5 gap-x-4 flex flex-row ">
            <ButtonBase iconLeft="location-outline" label={t("save_config")!} template="ActionGreen" />
            <ButtonBase onClick={onEnd} iconLeft="done-outline" label={t("end")!} template="ActionBaseBorder" />
        </div>
    </div>
})