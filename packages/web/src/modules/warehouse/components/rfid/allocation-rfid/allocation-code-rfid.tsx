import { useAllocationRFIDContext } from "core-modules";
import { observer } from "mobx-react";
import Barcode from "react-barcode";
import { useTranslation } from "react-i18next";

export const AllocationCodeRFID = observer(() => {
    const [t] = useTranslation("tag-rfid", { keyPrefix: "allocation" });
    const { data } = useAllocationRFIDContext();
    console.log('data', data.step)
    return <div className="px-3 h-[92px] flex flex-row items-center flex-none justify-between border-b border-dashed">
        <div className="flex flex-col items-start space-y-1 w-1/3">
            <Barcode value={data.code || ""} displayValue={false} height={42} margin={0} />
            <span className="text-lxs">#{data.code}</span>
        </div>
        <div className="w-1/3 flex items-center justify-center">
            <span className="text-lxl font-medium ">{t('title')}</span>
        </div>
        <div className="w-1/3 flex flex-col items-end">
            {/* <div className="flex flex-row items-center space-x-2">
                <div className="flex flex-row space-x-2 items-center">
                    <div className="w-4 h-4 flex-none items-center justify-center flex rounded-full border border-blue-600 bg-blue-600 text-white">
                        <span className="text-lsm">1</span>
                    </div>
                    <span className="text-lxs">{t("step_1")}</span>
                </div>
                <div className={classNames("h-[1px] w-[18px] flex-none ",
                    Number(data.step) > 1 ? "bg-blue-600" : "bg-gray-500"
                )} />
                <div className="flex flex-row space-x-2 items-center">
                    <div className={classNames("w-4 h-4 flex-none items-center justify-center flex rounded-full border ",
                        Number(data.step) > 1 ? "bg-blue-600 text-white border-blue-600" : "bg-transparent border-gray-400 text-gray-700"
                    )}>
                        <span className="text-lsm">2</span>
                    </div>
                    <span className="text-lxs">{t("step_2")}</span>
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
                    <span className="text-lxs">{t("step_3")}</span>
                </div>
            </div> */}
        </div>
        {data.step === 3 &&
            <div className="w-[183px] h-[52px] py-[2px] px-[2px] absolute top-16 right-1/3 border-2 border-red-300 rounded-[2px] origin-bottom -rotate-12">
                <div className="w-full h-full flex justify-center items-center border border-red-300 rounded-[2px]">
                    <span className="font-medium text-xl text-red-300 uppercase">{t('completed')}</span>
                </div>
            </div>
        }
    </div>
})