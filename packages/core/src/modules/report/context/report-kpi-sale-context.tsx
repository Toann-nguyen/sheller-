
import { makeObservable, observable } from "mobx";
import { observer } from "mobx-react";
import moment from "moment";
import { createContext, useContext, useEffect, useState } from "react";
import { ReportAPI } from "../../../based/servers";
import { CriteriaKPIModel, ReportKPISaleGroupModel, ReportKPISalePersonalModel } from "../../../models";
import { useManagementReportKPISaleContext } from "./management-report-kpi-sale-context";


class ReportKPISaleChartFilter {
    @observable frequency: number = 1;
    @observable start_date: string = moment().startOf('isoWeek').format('YYYY-MM-DD');
    @observable end_date: string = moment().endOf('isoWeek').format('YYYY-MM-DD');
    constructor() {
        makeObservable(this);
    }
}
class ReportKPISaleChartDataModel {
    @observable filter: ReportKPISaleChartFilter = new ReportKPISaleChartFilter();
    @observable criterias: CriteriaKPIModel[] = [];
    @observable dataPersonal: ReportKPISalePersonalModel[] = [];
    @observable dataGroup: ReportKPISaleGroupModel[] = [];
    @observable dataTimeColumn: any[] = [];
    @observable isLoadingPersonal: boolean = false;
    @observable isLoadingGroup: boolean = false;
    constructor() {
        makeObservable(this);
    }
}
export type ReportKPISaleContextType = {
    data: ReportKPISaleChartDataModel;
    onRefreshPersonal: () => void
    onRefreshGroup: () => void
}

export const ReportKPISaleContext = createContext<ReportKPISaleContextType>({
    data: new ReportKPISaleChartDataModel(),
    onRefreshPersonal: () => { },
    onRefreshGroup: () => { }
});

export function useReportKPISaleContext(): ReportKPISaleContextType {
    return useContext(ReportKPISaleContext);
}

interface Iprop {
    children: React.ReactNode;
    type: "personal" | "group"
}

export const ReportKPISaleContextProvider = observer(({ children, type }: Iprop) => {
    const value = useProviderReportKPISaleContext();

    return <ReportKPISaleContext.Provider value={value}>
        {children}
    </ReportKPISaleContext.Provider>;
});

const useProviderReportKPISaleContext = (): ReportKPISaleContextType => {
    const [data, setData] = useState<ReportKPISaleChartDataModel>(new ReportKPISaleChartDataModel());
    const managementContext = useManagementReportKPISaleContext();
    useEffect(() => {
        data.criterias = managementContext.criterias;
    }, [managementContext.criterias])

    useEffect(() => {
        initDataPersonal();
        initDataGroup();
    }, []);

    useEffect(() => {
        if (data.filter.frequency === 1) {
            let weeks = generateWeeks(data.filter.start_date, data.filter.end_date);
            data.dataTimeColumn = weeks;
        }
        if (data.filter.frequency === 2) {
            let months = generateMonths(data.filter.start_date, data.filter.end_date);
            data.dataTimeColumn = months;
        }
        if (data.filter.frequency === 3) {
            let quarters = generateQuarters(data.filter.start_date, data.filter.end_date);
            data.dataTimeColumn = quarters;
        }
        if (data.filter.frequency === 4) {
            let years = generateYears(data.filter.start_date, data.filter.end_date);
            data.dataTimeColumn = years;
        }

    }, [data.filter.frequency, data.filter.start_date, data.filter.end_date]);

    const initDataPersonal = async () => {
        data.isLoadingPersonal = true;
        let res = await ReportAPI.reportKPISalePersonal({
            start_date: data.filter.start_date,
            end_date: data.filter.end_date,
            frequency: data.filter.frequency
        });
        data.isLoadingPersonal = false;
        data.dataPersonal = res.Data.data;
    }

    const initDataGroup = async () => {
        data.isLoadingGroup = true;
        let res = await ReportAPI.reportKPISaleGroup({
            start_date: data.filter.start_date,
            end_date: data.filter.end_date,
            frequency: data.filter.frequency
        });
        data.isLoadingGroup = false;
        data.dataGroup = convertDataGroup(res.Data.data);
    }

    return {
        data: data,
        onRefreshPersonal: initDataPersonal,
        onRefreshGroup: initDataGroup
    };
}



const generateWeeks = (startDate, endDate) => {
    const weeks: any = [];
    let current = moment(startDate).startOf('isoWeek');
    const end = moment(endDate).endOf('isoWeek');

    while (current.isBefore(end)) {
        const weekNumber = current.isoWeek();
        const weekStart = current.clone().startOf('isoWeek').format('YYYY-MM-DD');
        const weekEnd = current.clone().endOf('isoWeek').format('YYYY-MM-DD');

        weeks.push({
            weekNumber,
            start: weekStart,
            end: weekEnd
        });

        current.add(1, 'weeks');
    }

    return weeks;
};

const generateMonths = (startDate, endDate) => {
    const months: any = [];
    let current = moment(startDate).startOf('month');
    const end = moment(endDate).endOf('month');

    while (current.isBefore(end)) {
        const monthNumber = current.month() + 1; // Tháng bắt đầu từ 0
        const monthStart = current.clone().startOf('month').format('YYYY-MM-DD');
        const monthEnd = current.clone().endOf('month').format('YYYY-MM-DD');

        months.push({
            monthNumber,
            monthName: current.format('MMMM'),
            start: monthStart,
            end: monthEnd
        });

        current.add(1, 'months');
    }

    return months;
};

const generateQuarters = (startDate, endDate) => {
    const quarters: any = [];
    let current = moment(startDate).startOf('quarter');
    const end = moment(endDate).endOf('quarter');

    while (current.isBefore(end)) {
        const quarterNumber = Math.floor((current.month() / 3)) + 1;
        const quarterStart = current.clone().startOf('quarter').format('YYYY-MM-DD');
        const quarterEnd = current.clone().endOf('quarter').format('YYYY-MM-DD');

        quarters.push({
            quarterNumber,
            year: current.year(),
            start: quarterStart,
            end: quarterEnd
        });

        current.add(1, 'quarters');
    }

    return quarters;
};


const generateYears = (startDate, endDate) => {
    const years: any = [];
    let current = moment(startDate).startOf('year');
    const end = moment(endDate).endOf('year');

    while (current.isBefore(end)) {
        const yearNumber = current.year();
        const yearStart = current.clone().startOf('year').format('YYYY-MM-DD');
        const yearEnd = current.clone().endOf('year').format('YYYY-MM-DD');

        years.push({
            yearNumber,
            start: yearStart,
            end: yearEnd
        });

        current.add(1, 'years');
    }

    return years;
};

function convertDataGroup(input): ReportKPISaleGroupModel[] {
    return input.flatMap(group =>
        group.kpis.flatMap(kpi =>
            kpi.users.map(user => ({
                group_id: group.id,
                group_name: group.name,
                user_id: user.user_id,
                fullname: user.fullname,
                times: user.times.map(time => ({
                    start_date: time.start_date,
                    end_date: time.end_date,
                    criterias: time.criterias.map(criteria => ({
                        id: criteria.id,
                        criteria_name: criteria.criteria_name,
                        proportion: criteria.proportion,
                        target_mark: criteria.target_mark,
                        total_quantity: criteria.total_quantity
                    }))
                })),
                id: kpi.id,
                name: kpi.name,
                start_date: kpi.start_date,
                end_date: kpi.end_date,
                percent_time: kpi.percent_time
            }))
        )
    );
}
