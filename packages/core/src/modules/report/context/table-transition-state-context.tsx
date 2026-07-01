
import { observer } from 'mobx-react'
import * as React from 'react'
import { createContext, useContext, useState } from "react"
import { ContactAPI, DataTableLevelTransition, ReportAPI } from "../../../based/servers"

export type TableTransitionStateContextType = {
  data: DataTableLevelTransition;
  onReFresh: () => void
}

export const TableTransitionStateContext = createContext<TableTransitionStateContextType>(
  {
    data: new DataTableLevelTransition(),
    onReFresh: () => { }
  }
)

export function useTableTransitionStateContext(): TableTransitionStateContextType {
  return useContext(TableTransitionStateContext)
}

interface Iprop {
  children?: React.ReactNode;
}

export const TableTransitionStateProvider = observer(({ children }: Iprop) => {
  const value = useProviderTableTransitionStateContext()

  return <TableTransitionStateContext.Provider value={value}>
    {children}
  </TableTransitionStateContext.Provider>
})

const useProviderTableTransitionStateContext = (): TableTransitionStateContextType => {
  const [data] = useState<DataTableLevelTransition>(new DataTableLevelTransition())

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
      listing_date_type: data.filter.listing_date_type
    }
    const res = await ReportAPI.reportTableTransition(param);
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
      data.tableheader = data.dataGroupTrackers.find(x => x.id === data.filter?.tracker_id)?.levels?.slice()?.sort((a, b) => { return a.sort_order - b.sort_order });
    }

  }, [data.filter.tracker_id, data.filter.start, data.filter.end, data.filter.type, data.filter.listing_date_type])

  return {
    data: data,
    onReFresh: getData
  }
}

