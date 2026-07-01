import classNames from "classnames";
import { useCreateRFIDContext } from "core-modules";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";

export const CodeStepAddRFID = observer(() => {
    const [t] = useTranslation("tag-rfid", { keyPrefix: "add" });
    const { data } = useCreateRFIDContext();
    return <div className="px-3 py-1 flex flex-row items-center flex-none justify-between">
        <span className="text-lxl font-medium ">#{data.code}</span>
        <div className="flex flex-row items-center space-x-2">
            <div className="flex flex-row space-x-2 items-center">
                <div className="w-4 h-4 flex-none items-center justify-center flex rounded-full border border-blue-600 bg-blue-600 text-white">
                    <span className="text-lsm">1</span>
                </div>
                <span>{t("step_1")}</span>
            </div>
            <div className={classNames("h-[1px] w-[18px] flex-none ",
                Number(data.step) > 1 ? "bg-blue-600" : "bg-gray-500"
            )} />
            <div className="flex flex-row space-x-2 items-center">
                <div className={classNames("w-4 h-4  flex-none items-center justify-center flex rounded-full border ",
                    Number(data.step) > 1 ? "bg-blue-600 text-white border-blue-600" : "bg-transparent border-gray-400 text-gray-700"
                )}>
                    <span className="text-lsm">2</span>
                </div>
                <span>{t("step_2")}</span>
            </div>
            <div className={classNames("h-[1px] w-[18px] flex-none ",
                Number(data.step) > 2 ? "bg-blue-600" : "bg-gray-500"
            )} />
            <div className="flex flex-row space-x-2 items-center">
                <div className={classNames("w-4 h-4  flex-none items-center justify-center flex rounded-full border ",
                    Number(data.step) > 2 ? "bg-blue-600 text-white border-blue-600" : "bg-transparent border-gray-400 text-gray-700"
                )}>
                    <span className="text-lsm">3</span>
                </div>
                <span>{t("step_3")}</span>
            </div>
        </div>
    </div>
})