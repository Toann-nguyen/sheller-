
import { observer } from 'mobx-react'
import * as React from 'react'
import { createContext, useContext, useState } from "react"
import { ContactAPI, DataConversitionRateReport, ReportAPI } from "../../../based/servers"

export type ConversitionRateContextType = {
  data: DataConversitionRateReport;
  onRefresh: () => void
}

export const ConversitionRateContext = createContext<ConversitionRateContextType>(
  {
    data: new DataConversitionRateReport(),
    onRefresh: () => { }
  }
)

export function useConversitionRateContext(): ConversitionRateContextType {
  return useContext(ConversitionRateContext)
}

interface Iprop {
  children?: React.ReactNode;
}

export const ConversitionRateProvider = observer(({ children }: Iprop) => {
  const value = useProviderConversitionRateContext()

  return <ConversitionRateContext.Provider value={value}>
    {children}
  </ConversitionRateContext.Provider>
})

const useProviderConversitionRateContext = (): ConversitionRateContextType => {
  const [data] = useState<DataConversitionRateReport>(new DataConversitionRateReport())

  React.useMemo(async () => {
    let res = await ContactAPI.listStatusContact({ is_active: 1 });
    data.dataGroupTrackers = res.Data.data;
    if (res.Status && res.Data.data.length > 0) {
      data.filter.tracker_id = res.Data.data[0].id;
    }
  }, [])

  const getData = async () => {
    data.isLoading = true;
    let param = {
      data_filter_type: data.filter.type,
      start_date: data.filter.start?.format('YYYY-MM-DD'),
      end_date: data.filter.end?.format('YYYY-MM-DD'),
      tracker_id: data.filter.tracker_id,
      periods: data.viewType.join(','),
      source: data.filter.sources.map(x => x.id).join(','),
      user_id: data.filter.users.map(x => x.id).join(','),
      listing_date_type: data.filter.listing_date_type
    }
    const res = await ReportAPI.lisConversitionrate(param);
    data.isLoading = false;
    if (res.Status) {
      data.rowData = res.Data.data;
    } else {
      data.rowData = []
    }
  }

  React.useEffect(() => {
    if (data.filter.tracker_id) {
      getData();
      data.tableheader = data.dataGroupTrackers.find(x => x.id === data.filter?.tracker_id)?.levels;
    }

  }, [data.filter.tracker_id, data.filter.start, data.filter.end, data.filter.type, data.filter.sources, data.filter.users,
  data.filter.listing_date_type,])

  return {
    data: data,
    onRefresh: getData
  }
}

