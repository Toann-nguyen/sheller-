import { Dropdown } from "antd";
import classNames from "classnames";
import { DASHBOARD_WAREHOUSE_HOUSE_CHART_VIEWMODE_TYPE, useDashboardContext } from "core-modules";
import { observer } from "mobx-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { IconBase } from "web-components";

export const DropdownImportExportTimes = observer(() => {
    const [t,] = useTranslation("dashboard");
    const [isActiveDropdonw, setActiveDropdonw] = useState(false);
    const { data } = useDashboardContext()

    let dataDropDown = [
        {
            key: DASHBOARD_WAREHOUSE_HOUSE_CHART_VIEWMODE_TYPE.VIEW_MODE_TIME_COUNT,
            name: t("imp_and_exp_times")
        },
        {
            key: DASHBOARD_WAREHOUSE_HOUSE_CHART_VIEWMODE_TYPE.VIEW_MODE_VALUE,
            name: t("imp_and_exp_value")
        }
    ]

    const renderDropdown = () => {
        return (
            <div className="z-[999999] flex rounded-b flex-col bg-white border shadow-lg shadow-cyan-500/50"        >
                {dataDropDown.map((item, index) => (
                    <button key={index}
                        onClick={() => {
                            data.warehouse_chart_viewmode_type = item.key
                            setActiveDropdonw(false)
                        }}
                        className={classNames("h-[32px] border-b border-gray-100 flex flex-rơư items-center px-2",
                            { "bg-gray-50": data.warehouse_chart_viewmode_type == item.key }
                            ,)}>
                        <span className="text-lmd">{item.name}</span>
                    </button>
                ))}
            </div>
        )
    }

    return (
        <div className="relative flex-col flex">
            <Dropdown
                overlayStyle={{ zIndex: 99999 }}
                placement='bottomRight'
                trigger={['click']}
                dropdownRender={() => renderDropdown()}
                open={isActiveDropdonw}
                onOpenChange={(value) => {
                    setActiveDropdonw(value)
                }}
            >
                <button className="flex flex-row justify-between flex-none items-center border border-gray-100 px-2 py-2 space-x-1">
                    {data.warehouse_chart_viewmode_type == DASHBOARD_WAREHOUSE_HOUSE_CHART_VIEWMODE_TYPE.VIEW_MODE_TIME_COUNT && <span className="text-md text-gray-500">{t("imp_and_exp_times")}</span>}
                    {data.warehouse_chart_viewmode_type == DASHBOARD_WAREHOUSE_HOUSE_CHART_VIEWMODE_TYPE.VIEW_MODE_VALUE && <span className="text-md text-gray-500">{t("imp_and_exp_value")}</span>}
                    <IconBase icon="arrowdown" size={16} color={Colors.gray[500]} />
                </button>
            </Dropdown>
        </div >
    )
})