import { useContactCareReportContext } from "core-modules";
import { observer } from "mobx-react";
import moment from "moment";

import { useTranslation } from "react-i18next";
import { IconBase } from "web-components";

export const ItemContactCareCallInformation = observer(() => {
    const { t, } = useTranslation("contact-care-report")
    const { data } = useContactCareReportContext();
    const totalTime = () => {
        let sum = 0;
        data.dataContactCareByCallCount.forEach(item =>
            sum += item.total_duration_minutes || 0)
        return sum
    }
    const totalAnswer = () => {
        let sum = 0;
        data.dataContactCareByCallCount.forEach(item =>
            sum += item.answered_calls || 0)
        return sum
    }
    const totalNoAnswer = () => {
        let sum = 0;
        data.dataContactCareByCallCount.forEach(item =>
            sum += item.unanswered_calls || 0)
        return sum
    }
    const totalError = () => {
        let sum = 0;
        data.dataContactCareByCallCount.forEach(item =>
            sum += item.error_calls || 0)
        return sum
    }

    const totalCall = () => {
        let sum = 0;
        data.dataContactCareByCallCount.forEach(item =>
            sum += item.total_calls || 0)
        return sum
    }


    return <div className="w-full p-3">
        <div className="w-full p-3 border-y  flex justify-start items-end text-end ">
            <IconBase icon="settings-outline" size={16} className="mr-3" />
            <span className="w-1/12 text-start">{t("date")}</span>
            <span className="w-1/6"> {t("real_minutes")}</span>
            <span className="w-1/6">{t("reply")}</span>
            <span className="w-1/6"> {t("no_reply")}</span>
            <span className="w-1/6">{t("err")}</span>
            <span className="w-1/6">{t("total_call")}</span>
        </div>
        <div className="w-full p-3 border-b shadow-lg  flex justify-start items-end text-end font-medium ">
            <div className="w-[30px]" />
            <span className="w-1/12 text-start">{t("total")}</span>
            <span className="w-1/6">{totalTime()}</span>
            <span className="w-1/6">{totalAnswer()}</span>
            <span className="w-1/6">{totalNoAnswer()}</span>
            <span className="w-1/6">{totalError()}</span>
            <span className="w-1/6">{totalCall()}</span>
        </div>
        <div className="w-full">
            {data.getDataGroupByDateTime.slice().sort((a, b) => moment(b.report_date, "DD/MM").valueOf() - moment(a.report_date, "DD/MM").valueOf()).map((item, index) => <div key={index} className="w-full p-3 border-b  flex justify-start items-end text-end ">
                <div className="w-[30px]" />
                <span className="w-1/12 text-start">{item.report_date}</span>
                <span className="w-1/6"> {item.total_duration_minutes}</span>
                <span className="w-1/6">{item.answered_calls}</span>
                <span className="w-1/6"> {item.unanswered_calls}</span>
                <span className="w-1/6">{item.error_calls}</span>
                <span className="w-1/6">{item.total_calls}</span>
            </div>)}
        </div>
    </div>
})