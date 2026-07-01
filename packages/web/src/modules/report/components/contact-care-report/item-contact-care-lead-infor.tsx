import { useContactCareReportContext } from "core-modules";
import { ContactCareReportByLeadCountModel, UserInContactCareCharModel } from "core-server";
import { observer } from "mobx-react";

import { useTranslation } from "react-i18next";
import { IconBase } from "web-components";

export const ItemContactCareLeadInformation = observer(() => {
    const { t, } = useTranslation("contact-care-report")
    const { data } = useContactCareReportContext();

    const getTotalLeadCount = (userObject) => {
        let user: UserInContactCareCharModel = {
            user_id: userObject.user_id,
            total_leads: 0,
            fullname: userObject.fullname
        }
        data.dataContactCareByLeadCount.forEach(item => {
            item.users.forEach(u => {
                if (u.user_id == user.user_id) {
                    user.total_leads += u.total_leads
                }
            })
        })
        return user.total_leads
    }

    const getUserInfor = (users: UserInContactCareCharModel[], id) => {
        let findTotal = users.find(el => el.user_id == id)
        return findTotal?.total_leads
    }

    return <div className="w-full p-3">
        <div className="w-full p-3 border-y  flex justify-start items-end text-end ">
            <IconBase icon="settings-outline" size={16} className="mr-3" />
            <span className="w-1/12 text-start">{t("date")}</span>
            {data.userRowHeader.map((el, index) =>
                <span key={el.user_id} className="line-clamp-1 text-center w-1/6">{el.fullname}</span>
            )}
        </div>
        <div className="w-full p-3 border-b shadow-lg  flex justify-start items-end text-end font-medium ">
            <div className="w-[30px]" />
            <span className="w-1/12 text-start">{t("total")}</span>
            {data.userRowHeader.map((el, index) =>
                <span key={el.user_id} className="text-center w-1/6">{getTotalLeadCount(el)}</span>
            )}
        </div>
        <div className="w-full">
            {data.getDataGroupByDateTime.map((item: ContactCareReportByLeadCountModel) =>
                <div key={Math.random()} className="w-full p-3 border-b  flex justify-start items-end text-end ">
                    <div className="w-[30px]" />
                    <span className="w-1/12 text-start">{item.report_date}</span>
                    {data.userRowHeader.map((el, index) =>
                        <span key={el.user_id} className="text-center w-1/6">{getUserInfor(item.users, el.user_id)}</span>
                    )}
                </div>)}
        </div>
    </div>
})