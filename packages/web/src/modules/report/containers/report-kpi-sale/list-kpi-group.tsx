
import { useReportKPISaleContext } from 'core-modules';
import DataGrid, {
    Column,
    DataGridTypes,
    Grouping,
    Pager,
    Paging,
    Scrolling
} from 'devextreme-react/data-grid';

import { observer } from "mobx-react";
import moment from 'moment';
import { useTranslation } from 'react-i18next';
import { IconBase } from 'web-components';
import { ItemKPIRevenue } from '../../components/report-kpi-sale/item-kpi-revenue';
import { ItemRealRevenueGroup } from '../../components/report-kpi-sale/item-real-revenue-group';
import "./datagrid-header.css";
import { FilterKPIReport } from './filter-kpi-report';

export const ListKPIGroup = observer(() => {
    const [t] = useTranslation("report-kpi-sale");
    const { data } = useReportKPISaleContext();


    const renderWeekHeader = (item) => {
        return <div className="w-full flex px-3 items-center justify-center">
            <span className="text-lmd text-center font-medium">{t("week")} {item.weekNumber}</span>
            <span className='text-lmd text-gray-500 font-normal'>({moment(item.start).format('DD/MM/YYYY')} - {moment(item.end).format('DD/MM/YYYY')})</span>
        </div>
    }

    const renderMonthHeader = (item) => {
        return <div className="w-full flex px-3 items-center justify-center">
            <span className="text-lmd text-center font-medium">{t("month")} {item.monthNumber}</span>
            <span className='text-lmd text-gray-500 font-normal'>({moment(item.start).format('DD/MM/YYYY')} - {moment(item.end).format('DD/MM/YYYY')})</span>
        </div>
    }

    const renderQuarterHeader = (item) => {
        return <div className="w-full flex px-3 items-center justify-center">
            <span className="text-lmd text-center font-medium">{t("quarter")} {item.quarterNumber}</span>
            <span className='text-lmd text-gray-500 font-normal'>({moment(item.start).format('DD/MM/YYYY')} - {moment(item.end).format('DD/MM/YYYY')})</span>
        </div>
    }

    const renderYearHeader = (item) => {
        return <div className="w-full flex px-3 items-center justify-center">
            <span className="text-lmd text-center font-medium">{t("year")} {item.yearNumber}</span>
            <span className='text-lmd text-gray-500 font-normal'>({moment(item.start).format('DD/MM/YYYY')} - {moment(item.end).format('DD/MM/YYYY')})</span>
        </div>
    }

    return <div className="w-full h-full flex flex-col space-y-2">
        <FilterKPIReport type={"group"} />
        <div className='flex flex-col overflow-y-auto'>
            <DataGrid
                id="dataGridContainer"
                dataSource={data.dataGroup}
                className="w-full h-full"
                height={"100%"}
                width={"100%"}
                columnAutoWidth={true}
                allowColumnReordering={false}
                sorting={{ mode: "none" }}
                showBorders={true}
                allowColumnResizing={true}
                rowAlternationEnabled={true}
                keyExpr={"user_id"}
                loadPanel={{ enabled: false }}
            >
                <Grouping autoExpandAll={true}
                    allowCollapsing={false}
                />
                <Column
                    groupIndex={0}
                    dataField="group_id"
                    alignment='left'
                    width={215}
                    // headerCellRender={() =>
                    //     <div className="px-3 flex items-center justify-center w-full h-[100px]">
                    //         <span className="text-lmd text-center font-medium">{t("group")}</span>
                    //     </div>
                    // }
                    groupCellRender={(cellData: DataGridTypes.ColumnCellTemplateData) => {
                        let group = data.dataGroup.find(x => x.group_id === cellData.data.key);
                        return <div className="h-[40px] flex-none flex flex-row items-center justify-start px-3">{group?.group_name}</div>
                    }}
                />
                <Column
                    groupIndex={1}
                    dataField="id"
                    alignment='left'
                    width={215}
                    groupCellRender={(cellData: DataGridTypes.ColumnCellTemplateData) => {
                        let kpi = data.dataGroup.find(x => x.id === cellData.row.key[1] && x.group_id == cellData.row.key[0]);
                        return <div className="h-[40px] flex-none flex flex-col px-3">
                            <span>{kpi?.name}</span>
                            {kpi?.start_date &&
                                <div className="flex flex-row justify-between w-[215px]">
                                    <span className="text-gray-500 text-lxs">({moment(kpi?.start_date).format("DD/MM")} - {moment(kpi?.end_date).format("DD/MM")})</span>
                                    <div className="flex flex-row items-center text-lime-400">
                                        <IconBase icon="clock-outline" size={14} color={"currentColor"} />
                                        <span className="text-lxs">{kpi?.percent_time}%</span>
                                    </div>
                                </div>
                            }
                        </div>
                    }}
                />
                <Column
                    fixed
                    fixedPosition='left'
                    dataField="fullname"
                    alignment='left'
                    width={215}
                    headerCellRender={() =>
                        <div className="px-3 flex items-center justify-center w-full h-[100px]">
                            <span className="text-lmd text-center font-medium">{t("staff")}</span>
                        </div>
                    }
                    cellRender={(cellData: DataGridTypes.ColumnCellTemplateData) => {
                        return <div className="h-[40px] flex-none flex flex-row items-center justify-start px-3">{cellData.data.fullname}</div>
                    }}
                />

                {data.dataTimeColumn.map((item, index) =>
                    <Column key={index}
                        headerCellRender={() => {
                            if (data.filter.frequency === 1) {
                                return renderWeekHeader(item);
                            }
                            if (data.filter.frequency === 2) {
                                return renderMonthHeader(item);
                            }
                            if (data.filter.frequency === 3) {
                                return renderQuarterHeader(item);
                            }
                            if (data.filter.frequency === 4) {
                                return renderYearHeader(item);
                            }
                            return <div />
                        }}
                        dataField="time"
                    >
                        {data.criterias.map((criteria, i) =>
                            <Column
                                key={i}
                                minWidth={300}
                                alignment="center"
                                headerCellRender={() =>
                                    <div className="w-full flex px-3 items-center justify-center">
                                        <span className="text-lmd text-center font-medium">{criteria.criteria_name}</span>
                                    </div>
                                }
                            >
                                <Column
                                    alignment='center'
                                    dataField="fullname"
                                    minWidth={108}
                                    headerCellRender={() =>
                                        <div className="w-full flex px-3 items-center justify-center">
                                            <span className="text-lmd text-center font-medium">{t("real_total")}</span>
                                        </div>
                                    }
                                    cellRender={(cellData: DataGridTypes.ColumnCellTemplateData) => {
                                        return <ItemRealRevenueGroup cellData={cellData} criteria_id={criteria.id} time={item} />
                                    }}
                                />
                                <Column
                                    alignment='center'
                                    dataField="fullname"
                                    minWidth={108}
                                    headerCellRender={() =>
                                        <div className="w-full flex px-3 items-center justify-center">
                                            <span className="text-lmd text-center font-medium">{t("kpi")}</span>
                                        </div>
                                    }
                                    cellRender={(cellData: DataGridTypes.ColumnCellTemplateData) => {
                                        return <ItemKPIRevenue cellData={cellData} criteria_id={criteria.id} time={item} />
                                    }}
                                />
                            </Column>
                        )}
                    </Column>
                )}

                <Scrolling mode="virtual" />
                <Paging defaultPageSize={10} />
                <Pager
                    showPageSizeSelector={true}
                    allowedPageSizes={[5, 10, 20]}
                    showInfo={true}
                />
            </DataGrid>
        </div>
    </div >
})