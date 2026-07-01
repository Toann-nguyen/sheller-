import { ApproveCareOfflineStatus, ApproveCareOfflineType, VerifiedMeetupModel } from "core-model"
import { CareOfflineTypeContext } from "core-modules"
import { observer } from "mobx-react"
import moment from "moment"
import { useContext, useState } from "react"
import { useTranslation } from "react-i18next"
import { PhotoProvider } from "react-photo-view"
import { CollapseExtend, IconBase } from "web-components"
import { ConfirmVeryfiedCareOffline } from "./confirm-veryfied-offline"

interface IProps {
    context: any
    item: VerifiedMeetupModel;
}
export const ItemCareOffline = observer(({ context, item }: IProps) => {
    const { dataSelect, setDataSelect, onRefresh } = useContext(context) as CareOfflineTypeContext
    const [t,] = useTranslation("approve-care-offline");
    const [open, setOpen] = useState(false);

    return <PhotoProvider>
        <div className="w-full">
            <div onClick={() => setOpen(!open)} className="w-full p-4 flex ">
                <div className="w-1/3 flex flex-col space-y-1">
                    <div className="flex space-x-1 items-center">
                        <span className="font-medium text-lmd">{item.meetup!.name}</span>
                        <span className="text-lmd">({moment(item.meetup!.created_at).format('DD/MM/YYYY')})</span>
                    </div>
                    <div className="flex space-x-1 items-start">
                        <IconBase icon="location-outline" size={"16px"} />
                        <span className="text-lmd">{item.meetup?.address_specific}, {item.meetup!.ward}, {item.meetup!.district}, {item.meetup?.province}</span>
                    </div>
                    <div className="flex space-x-1 items-center">
                        <IconBase icon="saler-outline" size={"16px"} />
                        <span className="text-lmd">{item.meetup!.created_by_name}</span>
                    </div>
                </div>
                <div className=" w-1/3 ml-5 flex flex-col space-y-1">
                    <span className="text-lmd text-gray-500">{t("exchange")}</span>
                    <span className="text-lmd">{item.notes}</span>
                </div>

                <div className="w-1/5 flex flex-col  justify-center items-center">
                    {item.verification_status === ApproveCareOfflineStatus.NEW && <span className="text-gray-900">{t("not_verified")}</span>}
                    {item.verification_status === ApproveCareOfflineStatus.DOING && <span className="text-orange-400">{t("verifing")}</span>}
                    {item.verification_status === ApproveCareOfflineStatus.DONE && item.verification_result === ApproveCareOfflineType.VERIFICATION_STATUS_CORRECT && <span className="text-green-400">{t("exact")}</span>}
                    {item.verification_status === ApproveCareOfflineStatus.DONE && item.verification_result === ApproveCareOfflineType.VERIFICATION_STATUS_INCORRECT && <span className="text-red-400">{t("cheat")}</span>}

                    <div className="p-1 border rounded-lg flex justify-center text-gray-500 space-x-1">
                        <IconBase icon="call-outline" size={"24px"} color={"currentColor"} />
                        <span className="">{t("call_verified")}</span>
                        <IconBase icon="arrowdown" size={"22px"} color={"currentColor"} />
                    </div>
                </div>
                <div className="w-1/6 flex flex-col text-blue-600 font-medium justify-center items-center"> {item.meetup?.status === 1 ? <> {t("meet")}</> : <>{t("not_meet")}</>} </div>
            </div>
            <CollapseExtend isOpen={open}>
                <ConfirmVeryfiedCareOffline item={item} open={open} close={() => setOpen(false)} />
            </CollapseExtend>
        </div>
    </PhotoProvider >
})