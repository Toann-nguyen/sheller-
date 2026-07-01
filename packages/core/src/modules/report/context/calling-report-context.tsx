
import { makeObservable, observable } from "mobx";
import { observer } from "mobx-react";
import moment from "moment";
import { createContext, useContext, useEffect, useState } from "react";
import { ReportAPI } from "../../../based/servers";
export class CallingReportFilter {
    @observable start_date: string = moment().startOf('month').format('YYYY-MM-DD')
    @observable end_date: string = moment().endOf('month').format('YYYY-MM-DD')
    @observable viewType: number = 1;
    constructor() {
        makeObservable(this);
    }
}

class CallingReportData {
    @observable name: string = '';

    constructor() {
        makeObservable(this);
    }
}

export class CallingReportModel {
    @observable filter: CallingReportFilter = new CallingReportFilter();
    @observable data: CallingReportData[] = [];
    @observable dataColumn: any[] = [];
    @observable isLoading: boolean = false;
    constructor() {
        makeObservable(this);
    }
}
export type CallingReportContextType = {
    data: CallingReportModel;
    onRefresh: () => void
}

export const CallingReportContext = createContext<CallingReportContextType>({
    data: new CallingReportModel(),
    onRefresh: () => { }
});

export function useCallingReportContext(): CallingReportContextType {
    return useContext(CallingReportContext);
}

interface Iprop {
    children?: React.ReactNode;
}

export const CallingReportProvider = observer(({ children }: Iprop) => {
    const value = useProviderCallingContext();

    return <CallingReportContext.Provider value={value}>
        {children}
    </CallingReportContext.Provider>;
});

const useProviderCallingContext = (): CallingReportContextType => {
    const [data, setData] = useState<CallingReportModel>(new CallingReportModel());

    useEffect(() => {
        if (data.filter.viewType === 1) {
            data.dataColumn = generateDay(data.filter.start_date, data.filter.end_date);
        }
        if (data.filter.viewType === 2) {
            data.dataColumn = generateWeeks(data.filter.start_date, data.filter.end_date);
        }
        if (data.filter.viewType === 3) {
            data.dataColumn = generateMonths(data.filter.start_date, data.filter.end_date);
        }
    }, [data.filter.start_date, data.filter.end_date, data.filter.viewType]);

    useEffect(() => {
        getData();
    }, []);

    const getData = async () => {
        let param = {
            start_date: data.filter.start_date,
            end_date: data.filter.end_date
        }
        data.isLoading = true;
        let res = await ReportAPI.getCallingReport(param);
        data.isLoading = false;
        if (res.Status) {
            const flatList = flattenFields(res.Data.data);
            data.data = flatList;
        }
    }

    return {
        data: data,
        onRefresh: getData
    };
}

const generateDay = (startDate, endDate) => {
    const days: any = [];
    let current = moment(startDate);
    const end = moment(endDate);
    

    while (current <= end) {
        days.push({
            title: current.format('YYYY-MM-DD'),
            start: current.format('YYYY-MM-DD'),
            end: current.format('YYYY-MM-DD')
        });

        current.add(1, 'days');
    }
    return days;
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
            title: weekNumber,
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
            title: monthNumber,
            monthName: current.format('MMMM'),
            start: monthStart,
            end: monthEnd
        });

        current.add(1, 'months');
    }

    return months;
};

const flattenFields = (data: UserData[]): FlatFieldData[] => {
    let flatList: FlatFieldData[] = [];
    data.forEach(item => {
        ["total_discussed", "total_waiting_time", "total_call", "total_answer", "no_answer", "error_call"].forEach(field_name => {
            const temp: FlatFieldData = {
                user_id: item.user_id,
                name: item.name,
                field_name: field_name,
                call_data: item.call_data,

            }
            flatList = flatList.concat(temp);
        });
    });
    return flatList;
};

interface CallData {

    user_id: number;
    name: string;
    date: string;
    total_discussed: number;
    total_waiting_time: number;
    total_call: number;
    total_answer: number;
    no_answer: number;
    error_call: number;
}

interface UserData {
    user_id: number;
    name: string;
    call_data: CallData[];
}

interface FlatFieldData {
    user_id: number;
    name: string;
    field_name: string;
    call_data: CallData[];
}