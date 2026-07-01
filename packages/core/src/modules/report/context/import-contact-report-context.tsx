import { observer } from "mobx-react";
import { createContext, useContext, useEffect, useState } from "react";
import { DashboardAPI, DataImportContactReportModel } from "../../../based/servers";

export type ImportContactReportContextType = {
    data: DataImportContactReportModel;
}

export const ImportContactReportContext = createContext<ImportContactReportContextType>(
    {
        data: new DataImportContactReportModel(),
    }
)

export function useImportContactReportContext(): ImportContactReportContextType {
    return useContext(ImportContactReportContext)
}

interface Iprop {
    children?: React.ReactNode;

}

export const ImportContactReportContextProvider = observer(({ children }: Iprop) => {
    const value = useProviderImportContactReportContext()

    return <ImportContactReportContext.Provider value={value}>
        {children}
    </ImportContactReportContext.Provider>
})

const useProviderImportContactReportContext = (): ImportContactReportContextType => {
    const [data] = useState<DataImportContactReportModel>(new DataImportContactReportModel())

    const getDataLeadImportContactAll = async () => {
        let param = {
            start_date: data.filter?.start,
            end_date: data.filter?.end,
            user_id: data.filter.userId
        }
        let resApi = await DashboardAPI.listLeadImport(param)
        if (resApi.Status) {
            data.dataImportContactAll = resApi.Data.data
        }
    }

    const getLeadSorcePercentage = async () => {
        let param = {
            start_date: data.filter?.start,
            end_date: data.filter?.end,
        }
        let resApi = await DashboardAPI.listLeadSourcePercentage(param)
        if (resApi.Status) {
            data.dataLeadSourcePercentage = resApi.Data.data
        }
    }
    const getDataChanelPercentage = async () => {
        let param = {
            start_date: data.filter?.start,
            end_date: data.filter?.end,
        }
        let resApi = await DashboardAPI.listLeadChanelPercentage(param)
        if (resApi.Status) {
            data.dataContactChanelPercent = resApi.Data.data
        }
    }
    const getDataMarketerPercentage = async () => {
        let param = {
            start_date: data.filter?.start,
            end_date: data.filter?.end,
        }
        let resApi = await DashboardAPI.listLeadMaketerPercentage(param)
        if (resApi.Status) {
            data.dataMaketerPerformancePercent = resApi.Data.data
        }
    }

    useEffect(() => {
        getLeadSorcePercentage()
        getDataChanelPercentage()
        getDataMarketerPercentage()
    }, [data.filter.start, data.filter.end])


    useEffect(() => {
        getDataLeadImportContactAll()
    }, [data.filter.start, data.filter.end, data.filter.userId])

    return {
        data: data,
    }
}