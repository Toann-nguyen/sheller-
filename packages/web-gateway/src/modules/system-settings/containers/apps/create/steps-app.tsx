import classNames from "classnames";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { useCreateAppContext } from "src/context/systerm/app/create-app-context";
import { STEP_APPLICATION } from "src/model/app-model";
import { Colors } from "web-assets";
import { IconBase } from "web-components";

export const StepsAppContainer = observer(() => {
    const [t, i18n, ready] = useTranslation("app");
    const { data } = useCreateAppContext();
    const dataStep = [
        { key: STEP_APPLICATION.TYPE_APP_STEP1, title: t("type_app") },
        { key: STEP_APPLICATION.ENVIRONMENT_STEP2, title: t("envi") },
        { key: STEP_APPLICATION.INPUT_DEVICERS_STEP3, title: t("input_devicers") },
        { key: STEP_APPLICATION.CONFIG_STEP4, title: t("config") },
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
                            'w-[0%]': data.step == STEP_APPLICATION.TYPE_APP_STEP1,
                            'w-[34%]': data.step === STEP_APPLICATION.ENVIRONMENT_STEP2,
                            'w-[67%]': data.step === STEP_APPLICATION.INPUT_DEVICERS_STEP3,
                            'w-[99%]': data.step === STEP_APPLICATION.CONFIG_STEP4,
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