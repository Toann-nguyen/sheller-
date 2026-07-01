import { useImportContactReportContext } from 'core-modules';
import {
    Chart,
    CommonAxisSettings,
    Legend,
    Series,
    Tooltip,
    ValueAxis
} from 'devextreme-react/chart';
import { observer } from 'mobx-react';
import { useTranslation } from 'react-i18next';
import { DropdownSelectDatetimeType, DropdownSelectEmployeeDetailInfor } from 'web-container';

export const ChartContactImportFilter = observer(() => {
    const { data } = useImportContactReportContext()
    const { t, } = useTranslation("import-contact-report");

    const customizeTooltip = (arg) => {
        return {
            text: `${arg.seriesName} : ${arg.valueText}`,
        };
    }

    const onClearSelectUser = () => {
        data.filter!.userId = undefined
    }

    return (
        <div className="w-full flex flex-col justify-center items-center">
            <div className='w-full h-[56px] px-3 flex flex-row justify-between items-center border-b border-gray-100 '>
                <DropdownSelectEmployeeDetailInfor
                    onSelect={user => data.filter!.userId = user.id}
                    userId={data.filter!.userId}
                    // roles={[
                    //     ROLE.ROLE_TYPE_OWS_SALE_MANAGER,
                    //     ROLE.ROLE_TYPE_OWS_SALE_STAFF,
                    // ]}
                    clear={onClearSelectUser}
                />
                <DropdownSelectDatetimeType
                    type={data.dateTimeType}
                    onSelectTypeFilter={type => data.dateTimeType = type}
                />
            </div>
            <div className='w-full pb-10 pt-5 px-6 border-b border-gray-100'>
                <div className='w-full flex flex-row justify-between pb-6'>
                    <span className='text-lmd font-medium'>{t("contact_import_quantities")}</span>
                    <span className='text-lmd font-medium'>{t("import_times")}</span>
                </div>
                <Chart
                    id="chart"
                    dataSource={data.getDataImportContactGroupByDatetime}
                    size={{ height: 240 }}
                >
                    <CommonAxisSettings
                        discreteAxisDivisionMode="crossLabels"
                    >
                    </CommonAxisSettings>
                    <ValueAxis grid={{ visible: true }} name="valueAxis1" position="left" />
                    <ValueAxis grid={{ visible: true }} name="valueAxis2" position="right" />
                    <Series
                        argumentField='import_date'
                        valueField="lead_import_count"
                        name={t("contact_import_quantities")!}
                        color="#C2DBFF"
                        barWidth={20}
                        type='stackedbar'
                        axis="valueAxis1"
                    />
                    <Series
                        argumentField='import_date'
                        valueField="lead_duplication_count"
                        name={t("contact_quantity_duplicate")!}
                        color="#FABDA5"
                        barWidth={20}
                        type='stackedbar'
                        axis="valueAxis1"
                    />
                    <Series
                        point={{
                            size: 8
                        }}
                        argumentField='import_date'
                        type='line'
                        valueField="lead_import_time"
                        name={t("import_times")!}
                        color="#03582F"
                        axis="valueAxis2"
                    />

                    <Legend
                        margin={{ top: 20 }}
                        verticalAlignment="bottom"
                        horizontalAlignment="center"
                        itemTextPosition="right"
                    />
                    <Tooltip
                        enabled={true}
                        location="edge"
                        customizeTooltip={customizeTooltip}
                    />
                </Chart>
            </div>
        </div>
    )

})