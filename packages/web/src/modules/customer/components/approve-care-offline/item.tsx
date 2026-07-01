import { ApproveCareOfflineContactModel, ApproveCareOfflineStatus, ApproveCareOfflineType } from "core-model"
import { ApproveCareOfflineContactContextType } from "core-modules"
import { observer } from "mobx-react"
import moment from "moment"
import { useContext, useState } from "react"
import { useTranslation } from "react-i18next"
import { PhotoProvider } from "react-photo-view"
import { TextIcon } from "src/based/components/common/text-icon"
import { CollapseExtend, IconBase } from "web-components"
import { ConfirmVeryfiedOffline } from "./confirm-veryfied-offline"

interface IProps {
    context: any
    item: ApproveCareOfflineContactModel
}
export const ItemApproveCareOffline = observer(({ context, item }: IProps) => {
    const { dataSelect, setDataSelect, onRefresh } = useContext(context) as ApproveCareOfflineContactContextType
    const [t,] = useTranslation("approve-care-offline");
    const [open, setOpen] = useState(false);
    return <PhotoProvider>
        <div className="w-full">
            <div onClick={() => setOpen(!open)} className="w-full p-4 flex ">
                <div className="w-1/5 flex flex-col">
                    <div className="flex space-x-1">
                        <span className="font-medium">{item.customer_name}</span>
                        <span>({moment(item.created_at).format('DD/MM/YYYY')})</span>
                    </div>
                    <div className="flex space-x-1 items-start">
                        <IconBase icon="location-outline" size={"16px"} />
                        <div className="w-full flex flex-col">
                            <span>{item.care_content?.address?.address}, {item.care_content?.address?.ward}, {item.care_content?.address?.district}, {item.care_content?.address?.province}</span>
                        </div>
                    </div>
                </div>
                <div className="w-1/6 flex justify-center items-center space-x-2">
                    {/* <IconBase icon="saler-outline" size={20} />
                <span className="font-medium">{item.customer_name}</span> */}
                </div>
                <div className="w-1/4 flex flex-col">
                    <div className="flex text-lxs space-x-1 truncate text-ellipsis ">
                        <span>
                            <span className="font-medium">{item.care_by_name} </span>
                            {t("in_visit")}
                            <span className="font-medium"> {item.customer_name} - {item.care_content?.address?.address}, {item.care_content?.address?.ward}, {item.care_content?.address?.district}, {item.care_content?.address?.province} </span>
                            {t("at_time")}
                            <span className="font-medium"> {item.care_content!.time} </span>
                            {t("date")}
                            <span className="font-medium"> {moment(item.care_content!.date).format('DD/MM/YYYY')}</span>
                        </span>
                    </div>
                    <span className="truncate text-ellipsis"> <span className="text-gray-500 text-lxs flex-none">{t("exchange")}:</span> {item.care_content!.content_in_call! && item.care_content!.content_in_call!.length > 130 ? (<div>{item.care_content!.content_in_call!.slice(0, 130)} ... <span className="text-blue-400">({t("detail")})</span></div>) : item.care_content!.content_in_call!}</span>
                    <span className="truncate text-ellipsis"> <span className="text-gray-500 text-lxs flex-none">{t("content")}:</span> {item.care_content!.purpose && item.care_content!.purpose!.length > 130 ? (<div>{item.care_content!.purpose!.slice(0, 130)} ... <span className="text-blue-400">({t("content")})</span></div>) : item.care_content!.purpose!}</span>
                </div>
                <div className="w-1/5 flex flex-col  justify-center items-center">
                    {item.lastest_update_by_name &&
                        <TextIcon icon="profile-outline" label={item.lastest_update_by_name || ""} />
                    }
                    {item.verification_status === ApproveCareOfflineStatus.NEW && <span className="text-blue-500">{t("not_verified")}</span>}
                    {item.verification_status === ApproveCareOfflineStatus.DOING && <span className="text-orange-400">{t("verifing")}</span>}
                    {item.verification_status === ApproveCareOfflineStatus.DONE && item.verification_result === ApproveCareOfflineType.VERIFICATION_STATUS_CORRECT && <span className="text-green-400">{t("exact")}</span>}
                    {item.verification_status === ApproveCareOfflineStatus.DONE && item.verification_result === ApproveCareOfflineType.VERIFICATION_STATUS_INCORRECT && <span className="text-red-400">{t("cheat")}</span>}

                    {/* <div className="p-1 border rounded-lg flex justify-center text-gray-500 space-x-1">
                        <IconBase icon="call-outline" size={"24px"} color={"currentColor"} />
                        <span className="">{t("call_verified")}</span>
                        <IconBase icon="arrowdown" size={"22px"} color={"currentColor"} />
                    </div> */}
                </div>
                <div className="w-1/6 flex flex-col text-blue-600 font-medium justify-center items-center"> {item.care_content?.status === 1 ? <> {t("meet")}</> : <>{t("not_meet")}</>} </div>
            </div>
            <CollapseExtend isOpen={open}>
                <ConfirmVeryfiedOffline item={item} open={open} close={() => setOpen(false)} />
            </CollapseExtend>
        </div>
    </PhotoProvider >
})