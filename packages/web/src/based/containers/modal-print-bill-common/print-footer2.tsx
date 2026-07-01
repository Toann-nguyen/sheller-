import { useCoreStores } from "core-store";
import { useTranslation } from "react-i18next";
import { ImageView } from "web-components";

export const PrintFooter2 = () => {
    const [t, i18n, ready] = useTranslation("common");
    const { cacheStore } = useCoreStores()
    let { infoCompany } = cacheStore
    return (
        <div className="w-full px-6 py-4 h-[56px] h-p78 px-p8 py-p4 border-b flex flex-row justify-between items-center border-t border-gray-100 bg-white">
            <div className=" flex flex-row items-center space-x-2">
                <div className="w-[65.8px] h-[28px] w-p78 h-p40 rounded-[2px] border-gray-200 flex justify-center items-center">
                    {infoCompany.image_ids ?
                        <ImageView id={infoCompany.image_ids[0]} className="w-full h-full aspect-[16/9] object-contain flex-none" />
                        :
                        <div className="w-full h-full object-contain flex justify-center items-center flex-none">
                            <img src={"/images/logo.png"} />
                        </div>
                    }
                </div>
                <div className={`flex-1 flex flex-col space-y-0.5 gap-p1`}>
                    <span className="text-[9px] leading-[14px] font-medium text-black text-p11">{infoCompany.name}</span>
                    <span className="text-[7px] leading-[9px] text-gray-700 text-p11">{infoCompany.address} {infoCompany.ward} {infoCompany.district} {infoCompany.province}</span>
                </div>
            </div>
            <div className={`flex flex-col items-end space-y-0.5 gap-p1`}>
                <div className="w-[53px] h-[16px] rounded-[2px] border-gray-200 flex justify-center items-center">
                    <ImageView src="/images/logo2.png" className="h-full w-full object-contain flex-none" />
                </div>
                <span className="text-[7px] leading-[12px] text-gray-500 text-p11">
                    {t('released_by_ores_software')}
                </span>
            </div>
        </div>
    )
}