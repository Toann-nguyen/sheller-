
import { Spin } from "antd"
import classNames from "classnames"
import { useDashboardContext } from "core-modules"
import { ASIGN_CHART_PERIOD_TYPE } from "core-server"
import { observer } from "mobx-react"
import { useTranslation } from "react-i18next"
import { Colors } from "web-assets"
import { CheckBox, IconBase } from "web-components"
import { ChartHandOverDashboard } from "./chart-handover-dashboard"

export const HandOverRatingDashboard = observer(() => {
    const [t,] = useTranslation("dashboard")
    const { data } = useDashboardContext()

    const dataCheckBox = [
        {
            key: ASIGN_CHART_PERIOD_TYPE.three_day,
            label: t("three_day_period"),
        },
        {
            key: ASIGN_CHART_PERIOD_TYPE.sevent_day,
            label: t("seven_day_period"),
        },
        {
            key: ASIGN_CHART_PERIOD_TYPE.fourteen_day,
            label: t("fourteen_day_period"),
        },
    ]

    const handleCheck = (key) => {
        let isInClude = data.periodConvertion.includes(key)
        if (isInClude) {
            data.periodConvertion = data.periodConvertion.filter(el => el != key)
        }
        if (!isInClude) {
            data.periodConvertion.push(key)
        }
    }

    return <div className="p-3 w-full relative min-w-0 h-[410px] border rounded-md" >
        <div className='font-medium text-llg pb-3 flex items-center space-x-1'>
            <span> {t("handover&conversion_rate")}</span>
            <IconBase icon="infor-outline" color={Colors.blue[500]} size={"16px"} />
        </div>
        <div className=" w-full flex flex-row items-center">
            <span className="font-medium">{t("convert_later")}:</span>
            <div className=" ml-3 flex items-center space-x-5 ">
                {dataCheckBox.map((item, index) => (
                    <CheckBox key={index}
                        className={classNames("border-b-2",
                            { "border-blue-600": item.key == 1 },
                            { "border-blue-400": item.key == 2 },
                            { "border-blue-200": item.key == 3 },
                        )}
                        label={t(item.label) || ""}
                        size="xs"
                        checked={data.periodConvertion.includes(item.key)}
                        onChange={(value) => handleCheck(item.key)} primary />
                ))}
            </div>
        </div>
        <div className='w-full  flex justify-between py-3'>
            <span>{t('so_contact')}</span>
            <span>{t('rate_conversion')} (%)</span>
        </div>
        <ChartHandOverDashboard />
        {data.loadingConvert &&
            <div className="absolute w-full h-full justify-center items-center flex">
                <Spin />
            </div>
        }
    </div>
})