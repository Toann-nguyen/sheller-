import { makeObservable, observable } from "mobx";
import { observer } from "mobx-react";
import moment from "moment";
import { createContext, useContext, useEffect, useState } from "react";
import { CONTACT_CARE_CHART_VIEWMODE_TYPE, ContactCareReportByCallCountModel, ContactCareReportByLeadCountModel, ReportAPI, UserInContactCareCharModel } from "../../../based/servers";

export class FilterContactCareReportType {
    @observable start?: moment.Moment = moment().add(-30, 'day')
    @observable end?: moment.Moment = moment().startOf('day')
    @observable userId?: string = undefined;
    @observable itemSelection: number = 1;
    constructor() {
        makeObservable(this);
    }
}
export class DataContactCareReportContext {
    @observable dataContactCareByCallCount: ContactCareReportByCallCountModel[] = [];
    @observable dataContactCareByLeadCount: ContactCareReportByLeadCountModel[] = [];
    @observable swithViewMode: CONTACT_CARE_CHART_VIEWMODE_TYPE = CONTACT_CARE_CHART_VIEWMODE_TYPE.CALL_COUNT
    @observable filter?: FilterContactCareReportType = new FilterContactCareReportType();
    @observable dateTimeType: "day" | "month" | "year" = "day"
    @observable userRowHeader: UserInContactCareCharModel[] = []
    constructor() {
        makeObservable(this);
    }

    get getDataGroupByDateTime() {
        let data: (ContactCareReportByCallCountModel & ContactCareReportByLeadCountModel)[] = []
        if (this.swithViewMode == CONTACT_CARE_CHART_VIEWMODE_TYPE.CALL_COUNT) {
            data = this.aggregateDataImportContactByDatetime(this.dataContactCareByCallCount, this.dateTimeType)
        }
        if (this.swithViewMode == CONTACT_CARE_CHART_VIEWMODE_TYPE.LEAD_COUNT) {
            data = this.aggregateDataImportContactByDatetime(this.dataContactCareByLeadCount, this.dateTimeType)
        }
        return data
    }

    aggregateDataImportContactByDatetime(data: any[], type: "day" | "month" | "year"): (ContactCareReportByCallCountModel & ContactCareReportByLeadCountModel)[] {
        const aggregatedData: { [datetimeType: string]: any } = {};
        let parttern = /01-01/

        data.forEach((item) => {
            let passText = parttern.test(item.report_date)
            let sliceDateTime: string = ""
            if (type === "day" && !passText) {
                sliceDateTime = moment(item.report_date).format("DD/MM"); // Extract YYYY-MM-DD from created_at
            }
            if (type === "day" && passText) {
                sliceDateTime = moment(item.report_date).format("DD/MM/YYYY"); // Extract YYYY-MM-DD from created_at
            }
            if (type === "month") {
                sliceDateTime = moment(item.report_date).format("YYYY/MM") // Extract YYYY-MM from created_at
            }
            if (type === "year") {
                sliceDateTime = moment(item.report_date).format("YYYY"); // Extract YYYY from created_at
            }
            if (this.swithViewMode == CONTACT_CARE_CHART_VIEWMODE_TYPE.CALL_COUNT) {
                if (!aggregatedData[sliceDateTime]) {
                    aggregatedData[sliceDateTime] = {
                        report_date: sliceDateTime,
                        total_duration_minutes: item.total_duration_minutes,
                        answered_calls: item.answered_calls,
                        unanswered_calls: item.unanswered_calls,
                        error_calls: item.error_calls,
                        total_calls: item.total_calls,
                    };
                } else {
                    aggregatedData[sliceDateTime].total_duration_minutes += item.total_duration_minutes;
                    aggregatedData[sliceDateTime].answered_calls += item.answered_calls;
                    aggregatedData[sliceDateTime].unanswered_calls += item.unanswered_calls;
                    aggregatedData[sliceDateTime].error_calls += item.error_calls;
                    aggregatedData[sliceDateTime].total_calls += item.total_calls;
                }
            }
            if (this.swithViewMode == CONTACT_CARE_CHART_VIEWMODE_TYPE.LEAD_COUNT) {
                if (!aggregatedData[sliceDateTime]) {
                    aggregatedData[sliceDateTime] = {
                        report_date: sliceDateTime,
                        total_lead_count: item.total_lead_count,
                        users: item.users
                    };
                } else {
                    aggregatedData[sliceDateTime].total_lead_count += item.total_lead_count;
                    aggregatedData[sliceDateTime].users.forEach(el => {
                        let findUser = item.users.find(u => u.user_id == el.user_id)
                        if (findUser) {
                            el.total_leads += findUser.total_leads
                        }
                    })
                }
            }
        });
        return Object.values(aggregatedData);
    }
}

export type ContactCareReportContextType = {
    data: DataContactCareReportContext;
    onRefresh: () => void
}

export const ContactCareReportContext = createContext<ContactCareReportContextType>(
    {
        data: new DataContactCareReportContext(),
        onRefresh: () => { }
    }
)

export function useContactCareReportContext(): ContactCareReportContextType {
    return useContext(ContactCareReportContext)
}

interface Iprop {
    children?: React.ReactNode;
}

export const ContactCareReportContextProvider = observer(({ children }: Iprop) => {
    const value = useProviderContactCareReportContext()

    return <ContactCareReportContext.Provider value={value}>
        {children}
    </ContactCareReportContext.Provider>
})

const useProviderContactCareReportContext = (): ContactCareReportContextType => {
    const [data] = useState<DataContactCareReportContext>(new DataContactCareReportContext())
    const getListContactCare = async () => {
        let param = {
            start_date: data.filter?.start?.format('YYYY-MM-DD'),
            end_date: data.filter?.end?.format('YYYY-MM-DD'),
            user_id: data.filter?.userId,
            view_mode: data.swithViewMode
        }
        let res = await ReportAPI.listContactCare(param);
        if (res.Status) {
            if (data.swithViewMode == CONTACT_CARE_CHART_VIEWMODE_TYPE.CALL_COUNT) {
                data.dataContactCareByCallCount = res.Data.data.map(item => {
                    return {
                        report_date: item.report_date,
                        total_duration_minutes: Math.round(Number(item.total_duration_minutes)),
                        answered_calls: Math.round(Number(item.answered_calls)),
                        unanswered_calls: Math.round(Number(item.unanswered_calls)),
                        error_calls: Math.round(Number(item.error_calls)),
                        total_calls: Math.round(Number(item.total_calls)),
                    }
                })
            }
            if (data.swithViewMode == CONTACT_CARE_CHART_VIEWMODE_TYPE.LEAD_COUNT) {
                data.dataContactCareByLeadCount = res.Data.data.map(item => {
                    let newLeadCount = new ContactCareReportByLeadCountModel()
                    newLeadCount.report_date = item.date
                    newLeadCount.users = item.users
                    newLeadCount.total = item.total
                    return newLeadCount
                })
                data.userRowHeader = data.dataContactCareByLeadCount[0]?.users
            }
        }
    }

    useEffect(() => {
        getListContactCare()
    }, [data.filter?.userId])

    return {
        data: data,
        onRefresh: getListContactCare,
    }
}