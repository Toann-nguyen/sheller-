import { useCoreStores } from "core-store";
import { useTranslation } from "react-i18next";
import { ImageView } from "web-components";

export const PrintFooter = () => {
    const [t, i18n, ready] = useTranslation("warehouse-print-modal");
    const { cacheStore } = useCoreStores()
    let { infoCompany } = cacheStore
    return (
        <div className="w-full px-8 pt-4 pb-[36px] h-[90px] border-b flex flex-row justify-between items-center border-t border-gray-100 bg-white">
            <div className=" flex flex-row items-start space-x-3">
                <div className="w-[100px] h-[46px]  rounded-[2px] border-gray-200 flex justify-center items-center">
                    {infoCompany.image_ids ?
                        <ImageView id={infoCompany.image_ids} className="w-full h-full aspect-[16/9] object-fill flex-none" />
                        :
                        <div className="w-full h-full object-contain flex justify-center items-center flex-none">
                            <img src={"/images/logo.png"} />
                        </div>
                    }
                </div>
                <div className={`flex-1 flex flex-col space-y-0.5`}>
                    <span className="font-medium  text-black">{infoCompany.name}</span>
                    <span className="">{infoCompany.address} {infoCompany.ward} {infoCompany.district} {infoCompany.province}</span>
                </div>
            </div>
            <div className={`w-1/4 flex flex-col items-end space-y-0.5`}>
                <div className={`flex flex-col items-end space-y-0.5 gap-p1`}>
                    <div className="w-[53px] h-[16px] rounded-[2px] border-gray-200 flex justify-center items-center">
                        <ImageView src="/images/logo2.png" className="h-full w-full object-contain flex-none" />
                    </div>
                    <span className="text-[7px] leading-[12px] text-gray-500 text-p11">
                        {t('released_by_ores_software')}
                    </span>
                </div>
            </div>
        </div>
    )
}