import { makeObservable, observable } from "mobx";
import { observer } from "mobx-react";
import moment from "moment";
import { createContext, useContext, useEffect, useState } from "react";
import { ChatReportModel, ReportAPI } from "../../../based/servers";


export class FilterChatReportType {
    @observable start?: moment.Moment = moment().startOf('week')
    @observable end?: moment.Moment = moment().endOf('week')
    @observable userId?: string = undefined;
    @observable itemSelection: number = 1;
    constructor() {
        makeObservable(this);
    }
}

export class DataChatReportContext {
    @observable data: ChatReportModel[] = [];
    @observable filter?: FilterChatReportType = new FilterChatReportType();
    @observable dateTimeType: "day" | "month" | "year" = "day"
    constructor() {
        makeObservable(this);
    }

    get getDataChatContactGroupByDatetime() {
        let data: ChatReportModel[] = []
        data = this.aggregateDataChatContacttByDatetime(this.data, this.dateTimeType)
        return data
    }


    aggregateDataChatContacttByDatetime(data: ChatReportModel[], type: "day" | "month" | "year"): ChatReportModel[] {
        const aggregatedData: { [datetimeType: string]: ChatReportModel } = {};
        data.forEach((item) => {
            let sliceDateTime: string = ""
            if (type === "day") {
                sliceDateTime = moment(item.report_date).format("DD/MM/YYYY"); // Extract YYYY-MM-DD from created_at
            }
            if (type === "month") {
                sliceDateTime = moment(item.report_date).format("YYYY/MM") // Extract YYYY-MM from created_at
            }
            if (type === "year") {
                sliceDateTime = moment(item.report_date).format("YYYY"); // Extract YYYY from created_at
            }
            if (!aggregatedData[sliceDateTime]) {
                aggregatedData[sliceDateTime] = {
                    report_date: sliceDateTime,
                    total_contacts: item.total_contacts,
                    total_time: item.total_time,
                };
            } else {
                // Accumulate values
                aggregatedData[sliceDateTime].total_contacts += item.total_contacts;
                aggregatedData[sliceDateTime].total_time += item.total_time;
            }
        });
        return Object.values(aggregatedData);
    }
}

export type ChatReportContextType = {
    data: DataChatReportContext;
    onRefresh: () => void
}

export const ChatReportContext = createContext<ChatReportContextType>(
    {
        data: new DataChatReportContext(),
        onRefresh: () => { }
    }
)

export function useChatReportContext(): ChatReportContextType {
    return useContext(ChatReportContext)
}

interface Iprop {
    children?: React.ReactNode;

}

export const ChatReportContextProvider = observer(({ children }: Iprop) => {
    const value = useProviderChatReportContext()

    return <ChatReportContext.Provider value={value}>
        {children}
    </ChatReportContext.Provider>
})

const useProviderChatReportContext = (): ChatReportContextType => {
    const [data] = useState<DataChatReportContext>(new DataChatReportContext())
    const getListChat = async () => {
        let param = {
            start_date: data.filter?.start?.format('YYYY-MM-DD'),
            end_date: data.filter?.end?.format('YYYY-MM-DD'),
            user_id: data.filter?.userId,
        }
        let res = await ReportAPI.listChat(param);
        if (res.Status) {
            data.data = res.Data.data.map(item => {
                let p = new ChatReportModel();
                p.total_contacts = Number(item.total_contacts);
                p.total_time = Math.round(Number(item.total_time));
                p.report_date = item.report_date;
                return p
            })
        }
    }



    useEffect(() => {
        getListChat()
    }, [])

    return {
        data: data,
        onRefresh: getListChat,
    }
}