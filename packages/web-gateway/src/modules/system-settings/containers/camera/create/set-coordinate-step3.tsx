import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { useCreateCameraContext } from "src/context/systerm/camera/create-camera-context";
import { STEP_CAMERA } from "src/model/camera-model";
import { ButtonBase } from "web-components";

export const SetCoordinateStep3 = observer(() => {
    const [t, i18n, ready] = useTranslation("camera");
    const { data } = useCreateCameraContext();
    const onEnd = () => {
        data.step = STEP_CAMERA.MASK_STEP4
    }

    return (
        <div className=" flex flex-col mt-5 w-full bg-white p-6">
            <span className=" text-lxl font-medium">{t("address")}</span>
            <span className=" pt-2.5 text-gray-500">{t("desc2_step2_camera")}</span>
            <div className=" pt-[20px] flex flex-row gap-x-5">
                <div className=" w-1/2  ">
                    <div className=" w-full h-[339px] bg-green-50"></div>
                    <ButtonBase className=" mt-[17px] hover:bg-orange-300" label={t("add_region")!} iconLeft="show-outline" template="ActionOrange" />
                </div>
                <div className=" w-1/2">
                    <div className=" w-full h-[340px] bg-green-50"></div>
                    <div className=" mt-5 flex-row flex gap-[12px] flex-wrap">
                        <input disabled
                            placeholder={t("latitude")!}
                            className=" w-[132px] rounded self-start px-4 py-[9px] border focus:outline-none" />
                        <input disabled
                            placeholder={t("latitude")!}
                            className=" w-[132px] rounded self-start px-4 py-[9px] border focus:outline-none" />
                        <input disabled
                            placeholder={t("latitude")!}
                            className=" w-[132px] rounded self-start px-4 py-[9px] border focus:outline-none" />
                        <input disabled
                            placeholder={t("latitude")!}
                            className=" w-[132px] rounded self-start px-4 py-[9px] border focus:outline-none" />
                    </div>
                    <div className=" mt-4 flex-row flex gap-[12px] flex-wrap">
                        <input disabled
                            placeholder={t("longitude")!}
                            className=" w-[132px] rounded self-start px-4 py-[9px] border focus:outline-none" />
                        <input disabled
                            placeholder={t("longitude")!}
                            className=" w-[132px] rounded self-start px-4 py-[9px] border focus:outline-none" />
                        <input disabled
                            placeholder={t("longitude")!}
                            className=" w-[132px] rounded self-start px-4 py-[9px] border focus:outline-none" />
                        <input disabled
                            placeholder={t("longitude")!}
                            className=" w-[132px] rounded self-start px-4 py-[9px] border focus:outline-none" />
                    </div>
                </div>


            </div>
            <div className="pt-[78px] flex flex-row gap-x-4">
                <ButtonBase iconLeft="location-outline" label={t("save_location")!} template="ActionGreen" />
                <ButtonBase iconLeft="refresh-outline" className="" label={t("refetch_location")!} template="ActionGray" />
                <ButtonBase onClick={onEnd} iconLeft="done-outline" label={t("end_not_location")!} template="ActionBaseBorder" />
            </div>

        </div>
    )

})