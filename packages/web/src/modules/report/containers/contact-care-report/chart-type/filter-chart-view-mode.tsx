import { Dropdown } from "antd";
import { useContactCareReportContext } from "core-modules";
import { CONTACT_CARE_CHART_VIEWMODE_TYPE } from "core-server";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { IconBase } from "web-components";

export const FilterChartView = observer(() => {
    const { t, } = useTranslation("contact-care-report")
    const { data, onRefresh } = useContactCareReportContext();

    const dataChartType = [
        {
            key: CONTACT_CARE_CHART_VIEWMODE_TYPE.CALL_COUNT,
            label: t("call_number")
        },
        {
            key: CONTACT_CARE_CHART_VIEWMODE_TYPE.LEAD_COUNT,
            label: t("contact_number")
        },
    ]

    return (
        <div className="w-full justify-between flex p-3 font-medium">
            <Dropdown
                trigger={["click"]}
                menu={{
                    style: { minWidth: 100 },
                    selectable: true,
                    defaultSelectedKeys: [dataChartType[0].label],
                    items: dataChartType,
                    onClick: (selected) => {
                        data.swithViewMode = selected.key as any
                        onRefresh();
                    },
                }}>
                <button className="space-x-1  p-1 rounded-sm" >
                    <span className="text-lmd font-medium">  {data.swithViewMode ? dataChartType.filter(x => x.key == data.swithViewMode).map((item => item.label)) : dataChartType[0].label}</span>
                    <IconBase icon="arrowdown" size={"16px"} />
                </button>
            </Dropdown>
            {data.swithViewMode == CONTACT_CARE_CHART_VIEWMODE_TYPE.CALL_COUNT && <span>{t("call_minutes")}</span>}
        </div>
    )
})