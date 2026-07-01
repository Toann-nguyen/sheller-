
import { makeObservable, observable } from "mobx";
import { observer } from "mobx-react";
import moment from "moment";
import { createContext, useContext, useEffect, useState } from "react";
import { KPI_API } from "../../../based/servers";
import { CriteriaKPIModel, GroupKPIWithFollowModel, OptionKPIModel } from "../../../models";
import { useManagementFollowKPISaleContext } from "./management-follow-kpi-sale-context";

class FollowKPISaleChartFilter {
    @observable types = [
        {
            frequency: 1,
            start_date: moment().startOf('isoWeek').format('YYYY-MM-DD'),
            end_date: moment().endOf('isoWeek').format('YYYY-MM-DD'),
        },
        {
            frequency: 2,
            start_date: moment().startOf('month').format('YYYY-MM-DD'),
            end_date: moment().endOf('month').format('YYYY-MM-DD'),
        },
        {
            frequency: 3,
            start_date: moment().startOf('quarter').format('YYYY-MM-DD'),
            end_date: moment().endOf('quarter').format('YYYY-MM-DD'),
        },
        {
            frequency: 4,
            start_date: moment().startOf('year').format('YYYY-MM-DD'),
            end_date: moment().endOf('year').format('YYYY-MM-DD'),
        }
    ]



    constructor() {
        makeObservable(this);
    }
}
class FollowKPISaleChartDataModel {
    @observable filter: FollowKPISaleChartFilter = new FollowKPISaleChartFilter();
    @observable criterias: CriteriaKPIModel[] = [];
    @observable dataTimeColumn: any[] = [];
    @observable isLoadingPersonal: boolean = false;
    @observable isLoadingGroup: boolean = false;
    @observable dataKPIs: OptionKPIModel[] = [];
    @observable dataGroupKPIs: GroupKPIWithFollowModel[] = [];
    constructor() {
        makeObservable(this);
    }
}
export type FollowKPISaleContextType = {
    data: FollowKPISaleChartDataModel;
    getDataPersonal: (id: number) => Promise<any>;
    getDataGroup: (id: number) => Promise<any>;
    // onRefreshPersonal: () => void;
    // onRefreshGroup: () => void;
}

export const FollowKPISaleContext = createContext<FollowKPISaleContextType>({
    data: new FollowKPISaleChartDataModel(),
    getDataPersonal: () => new Promise<any>(() => { }),
    getDataGroup: () => new Promise<any>(() => { }),
    // onRefreshPersonal: () => { },
    // onRefreshGroup: () => { }
});

export function useFollowKPISaleContext(): FollowKPISaleContextType {
    return useContext(FollowKPISaleContext);
}

interface Iprop {
    children: React.ReactNode;
    type: "personal" | "group";
    frequency?: number;
}

export const FollowKPISaleContextProvider = observer(({ children, type, frequency }: Iprop) => {
    const value = useProviderFollowKPISaleContext({ frequency, type });

    return <FollowKPISaleContext.Provider value={value}>
        {children}
    </FollowKPISaleContext.Provider>;
});

const useProviderFollowKPISaleContext = ({ frequency, type }): FollowKPISaleContextType => {
    const [data, setData] = useState<FollowKPISaleChartDataModel>(new FollowKPISaleChartDataModel());
    const managementContext = useManagementFollowKPISaleContext();
    useEffect(() => {
        data.criterias = managementContext.criterias;
    }, [managementContext.criterias])

    useEffect(() => {
        if (frequency && type === "personal") {
            KPI_API.getKPIs({ status: 1, frequency, type: type === "group" ? 2 : 1 }).then(res => {
                if (res.Status) {
                    data.dataKPIs = res.Data.data;
                }
            })
        }
    }, [frequency, type])

    useEffect(() => {
        if (frequency && type === "group") {
            const date = data.filter.types.find(item => item.frequency === frequency);
            KPI_API.getGroupKPIsWithRange({ frequency, start_date: date?.start_date, end_date: date?.end_date }).then(res => {
                if (res.Status) {
                    data.dataGroupKPIs = res.Data.data;
                }
            })
        }
    }, [frequency, type])

    const getDataPersonal = async (id: number) => {
        const date = data.filter.types.find(item => item.frequency === frequency);
        let res = await KPI_API.getFollowPersonalKPIs(id, {
            start_date: date?.start_date,
            end_date: date?.end_date,
            frequency: frequency,
        });
        return res;
    }

    const getDataGroup = async (id: number) => {
        const date = data.filter.types.find(item => item.frequency === frequency);
        let res = await KPI_API.getFollowGroupKPIs(id, {
            start_date: date?.start_date,
            end_date: date?.end_date,
            frequency: frequency
        });
        return res;
    }

    useEffect(() => {
        let date = data.filter.types.find(item => item.frequency === frequency);
        if (frequency === 1) {
            let weeks = generateWeeks(date?.start_date, date?.end_date);
            data.dataTimeColumn = weeks;
        }
        if (frequency === 2) {
            let months = generateMonths(date?.start_date, date?.end_date);
            data.dataTimeColumn = months;
        }
        if (frequency === 3) {
            let quarters = generateQuarters(date?.start_date, date?.end_date);
            data.dataTimeColumn = quarters;
        }
        if (frequency === 4) {
            let years = generateYears(date?.start_date, date?.end_date);
            data.dataTimeColumn = years;
        }
    }, [frequency, JSON.stringify(data.filter.types)]);

    return {
        data: data,
        getDataPersonal,
        getDataGroup
        // onRefreshPersonal: initDataPersonal,
        // onRefreshGroup: initDataGroup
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
