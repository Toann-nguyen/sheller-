import classNames from "classnames";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { useCreateCameraContext } from "src/context/systerm/camera/create-camera-context";
import { STEP_CAMERA } from "src/model/camera-model";
import { Colors } from "web-assets";
import { IconBase } from "web-components";

export const StepsContainer = observer(() => {
    const [t, i18n, ready] = useTranslation("camera");
    const { data } = useCreateCameraContext();
    const dataStep = [
        { key: STEP_CAMERA.ADD_CAMERA_STEP1, title: t("add_camera") },
        { key: STEP_CAMERA.SELECT_ADDRESS_STEP2, title: t("select_address") },
        { key: STEP_CAMERA.SET_COORDINATES_STEP3, title: t("set_coordinate") },
        { key: STEP_CAMERA.MASK_STEP4, title: t("mask") },
    ]

    return <div className=" w-full bg-white py-4 flex flex-col items-center justify-center">
        <div className=" relative justify-between w-[80%] flex flex-row">
            {dataStep.map((item, index) => (
                <div key={index} className="  flex flex-row items-center relative">
                    <div className=" flex flex-col">
                        <button className={classNames(" z-20 text-white self-center  rounded-full bg-gray-400",
                            { " bg-green-400": data.step >= item.key },
                            { " px-1.5": data.step <= item.key },
                            { "px-[3px]": data.step > item.key },
                        )}>
                            {data.step <= item.key ? item.key : <IconBase icon="done-outline" className={"p-0 "} color={Colors.white} size={14} />}
                        </button>
                        <span className=' pt-[9px] font-medium md:text-md text-lxs'> {item.title} </span>
                    </div>
                </div>
            ))}
            <div className={classNames(" ml-[4%] w-[94%] absolute top-[20%] transition duration-500  h-0.5 bg-gray-300",)} >
                <div
                    className={classNames(
                        'flex  transition transform  duration-300',
                        'bg-green-400',
                        {
                            'w-[0%]': data.step == STEP_CAMERA.ADD_CAMERA_STEP1,
                            'w-[34%]': data.step === STEP_CAMERA.SELECT_ADDRESS_STEP2,
                            'w-[68%]': data.step === STEP_CAMERA.SET_COORDINATES_STEP3,
                            'w-[99%]': data.step === STEP_CAMERA.MASK_STEP4,
                        },
                        'duration-[1500ms]'
                    )}
                >
                    <div className=' h-0.5' />
                </div>
            </div>
        </div>
    </div>
})