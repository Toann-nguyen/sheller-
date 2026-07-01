import { useChatReportContext } from "core-modules"
import { observer } from "mobx-react"
import { useTranslation } from "react-i18next"
import { IconBase } from "web-components"

export const InfoTableChat = observer(() => {
    const { t, } = useTranslation("chat-report")
    const { data } = useChatReportContext()
    const totalSMS = () => {
        let sum = 0;
        data.data && data.data.forEach(item =>
            sum += Number(item.total_time))
        return sum
    }
    const totalContact = () => {
        let sum = 0;
        data.data && data.data.forEach(item =>
            sum += Number(item.total_contacts))
        return sum
    }

    console.log(data.data, "dataContact")

    return <div className="w-full flex flex-col p-3">
        <div className="w-full flex flex-row border-y  p-3">
            <div className="w-1/6 flex items-start">
                <IconBase icon="settings-outline" size={16} className="mr-3" />
                <span> {t("time")}</span>
            </div>
            <div className="w-1/6 flex flex-col items-start">
                <span className=""> {t("sl_minutes")}</span>
            </div>
            <div className="w-1/6 flex flex-col items-start">
                <span>{t("sl_contact_care")}</span>
            </div>
        </div>
        <div className="w-full p-3 border-b flex shadow font-medium">
            <div className="w-1/6 flex justify-start items-start">
                <span className="pl-7"> {t("total")}</span>
            </div>
            <div className="w-1/6 flex flex-col items-start">
                <span>{totalSMS()}</span>
            </div>
            <div className="w-1/6 flex flex-col items-start">
                <span>{totalContact()}</span>
            </div>
        </div>

        <div className="w-full h-[400px] overflow-y-auto">
            {data.getDataChatContactGroupByDatetime && data.getDataChatContactGroupByDatetime?.map((item, index) =>
                <div key={index} className="w-full p-3 border-b flex">
                    <div className="w-1/6 flex justify-start items-start pl-7">
                        <span> {item.report_date}</span>
                    </div>
                    <div className="w-1/6 flex flex-col items-start">
                        <span className="" >{item.total_time} </span>
                    </div>
                    <div className="w-1/6 items-start flex flex-col">
                        <span>{item.total_contacts}</span>
                    </div>
                </div>
            )}
        </div>
    </div>
})