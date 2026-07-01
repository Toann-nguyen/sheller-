import { Tooltip } from "antd"
import { useDashboardContext } from "core-modules"
import { observer } from "mobx-react"
import { useTranslation } from "react-i18next"
import { Colors } from "web-assets"
import { IconBase } from "web-components"
import { ItemEmployeeDashboard } from "./item-employee-dashboard"

export const RatingEmployeeDashboard = observer(() => {
    const [t,] = useTranslation("dashboard")
    const { data } = useDashboardContext()

    return <div className="w-[375px] h-[410px] border rounded-md flex-none " >
        <div className=' font-medium text-llg p-3 flex items-center space-x-1'>
            <span> {t("conversion_rate_by_employee")}</span>
        </div>
        <div className=" px-3 flex flex-row w-full ">
            <span className="w-2/4">{t("employee_name")}</span>
            <div className="w-1/4 flex justify-center items-center space-x-1">
                <span>{t("contact")}</span>
                <Tooltip title={t("contact_is_assign")}>
                    <span>
                        <IconBase icon="infor-outline" color={Colors.blue[500]} size={"16px"} />
                    </span>
                </Tooltip>
            </div>
            <div className="w-1/4 flex justify-center items-center space-x-1">
                <span>{t("rate")}</span>
                <Tooltip title={t("contact_to_customer")}>
                    <span>
                        <IconBase icon="infor-outline" color={Colors.blue[500]} size={"16px"} />
                    </span>
                </Tooltip>
            </div>
        </div>
        <div className="w-full h-[340px] overflow-y-auto">
            {data.dataLeadCareConvertionByStaff.length > 0 &&
                <div className="w-full h-full flex flex-col overflow-y-auto">
                    {data.dataLeadCareConvertionByStaff?.map((item, index) =>
                        <ItemEmployeeDashboard key={index} item={item} />
                    )}
                </div>
            }
            {data.dataLeadCareConvertionByStaff && data.dataLeadCareConvertionByStaff.length == 0 &&
                <img src='/images/app/not-found.jpg' className='w-[150px] h-[150px] object-cover' />
            }
        </div>
    </div>
})