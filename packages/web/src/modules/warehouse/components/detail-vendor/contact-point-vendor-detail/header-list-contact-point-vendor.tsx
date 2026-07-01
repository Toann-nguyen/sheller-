import { ContactPointVendorContextType } from "core-modules";
import { observer } from "mobx-react";
import { useContext } from "react";
import { useTranslation } from "react-i18next";

interface Iprops {
    context: any

}

export const HeaderListContactPointVendor = observer(({ context }: Iprops) => {
    const [t] = useTranslation('vendor', { keyPrefix: 'detail' });
    const { isCreate, setCreate } = useContext(context) as ContactPointVendorContextType;

    return (
        <>
            <div className='flex flex-row w-full h-10 items-center font-medium border-b text-gray-900 px-3'>
                <span className='w-[53px] flex-none'>{t("stt")}</span>
                <span className='w-[15%] flex-none px-3'>{t("name")}</span>
                <span className='w-[15%] flex-none px-3'>{t("phone")}</span>
                <span className='w-[15%] flex-none px-3'>{t("email")}</span>
                <span className='w-full px-3'>{t("address")}</span>
                <span className='w-[15%] flex-none px-3'>{t("position")}</span>
                <div className="w-[28px] flex-none ">
                </div>
            </div>
        </>
    )
})