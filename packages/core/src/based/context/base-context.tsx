import { makeObservable, observable, runInAction } from 'mobx'
import * as React from 'react'
export class IContextFilter {
  sort?: string
  query?: string
}

class DataContextType<T, F> {
  @observable data: T[] = []
  @observable filter?: F = undefined
  @observable indexPage: number = 1
  @observable pageSize: number = 15
  @observable total: number = 0
  @observable loading?: boolean = false
  @observable dataSelect: T[] = []
  @observable isCreate?: boolean = false
  @observable isImport?: boolean = false
  @observable dataView: T[] = []
  @observable isShowFilter: boolean = false
  @observable isSetting: boolean = false
  @observable itemUpdate?: T = undefined;
  @observable openEmail: boolean = false;
  @observable isGrid: boolean = false;
  constructor(filter?: any) {
    if (filter) {
      this.filter = filter
    }
    makeObservable(this)
  }
}
export class IBaseContextType<T, F> {
  data!: T[]
  filter!: F extends IContextFilter ? F : never;
  indexPage!: number
  pageSize!: number
  total!: number
  onRefresh!: () => void
  onRefreshCurentPage!: () => void
  onPrev!: () => void
  onNext!: () => void
  onDelete?: (item?: T) => Promise<any>
  setFilter!: (value: F) => void
  setPageSize!: (value: number) => void;
  loading?: boolean
  dataSelect!: T[]
  setDataSelect!: (value: T[]) => void
  isCreate?: boolean
  setCreate!: (value: boolean) => void
  isImport?: boolean
  setImport!: (value: boolean) => void
  dataView!: T[]
  setDataView!: (value: T[]) => void
  setShowFilter!: (value: boolean) => void
  isShowFilter!: boolean
  isSetting!: boolean
  setShowSetting!: (value: boolean) => void;
  itemUpdate?: T;
  setItemUpdate!: (value?: T) => void;
  openEmail!: boolean
  setIsOpenEmail!: (value: boolean) => void;
  isGrid?: boolean
  setGrid!: (value: boolean) => void;
  setData!: (value: T[]) => void;
}
export const useBaseContextProvider = <ITypeFilter, T>(
  filterInit: ITypeFilter,
  request: (
    filter: ITypeFilter,
    indexPage: number,
    pageSize: number
  ) => Promise<{ count: number; list: T[]; offset: number }>,
  deleteRequest?: (dataDelete: T[]) => Promise<{ count: number; list: T[]; offset: number }>
) => {
  const [stateContext, setStateContext] = React.useState<DataContextType<T, ITypeFilter>>(
    new DataContextType<T, ITypeFilter>(filterInit)
  )
  const indexPageRef = React.useRef<number>(1)
  const pageSizeRef = React.useRef<number>(25)
  const totalRef = React.useRef<number>(0)
  const onRefresh = async () => {
    runInAction(async () => {
      stateContext.data = []
      indexPageRef.current = 1
      await fetchInternal()
    })
  }

  const onRefreshCurentPage = async () => {
    runInAction(async () => {
      await fetchInternalWithoutLoading()
    })
  }

  const onPrev = React.useCallback(async () => {
    if (indexPageRef.current === 1) return
    indexPageRef.current--;
    await fetchInternal()
  }, [])

  const onNext = React.useCallback(async () => {
    if (totalRef.current <= indexPageRef.current * pageSizeRef.current) return
    indexPageRef.current++
    await fetchInternal()
  }, [])

  const fetchInternal = React.useCallback(async () => {
    stateContext.loading = true
    runInAction(async () => {
      stateContext.dataSelect = []
      let res = await request(stateContext.filter!, indexPageRef.current, pageSizeRef.current)
      stateContext.loading = false
      totalRef.current = res.count
      stateContext.data = res.list
    })
  }, [])

  const fetchInternalWithoutLoading = React.useCallback(async () => {
    runInAction(async () => {
      stateContext.dataSelect = []
      let res = await request(stateContext.filter!, indexPageRef.current, pageSizeRef.current)
      totalRef.current = res.count
      stateContext.data = res.list
    })
  }, [])

  const onDelete = async (item?: T) => {
    stateContext.loading = true
    runInAction(async () => {
      stateContext.dataSelect = []
      if (!deleteRequest) return
      let data: T[] = []
      if (!item) data = stateContext.dataSelect
      else data = [item]
      let res = await deleteRequest(data)
      stateContext.loading = false
      return res;
    })
  }

  const setCreate = React.useCallback((value: boolean) => {
    runInAction(() => {
      if (value) {
        stateContext.isImport = !value
      } else {
        stateContext.isImport = value
      }
      stateContext.isCreate = value
    })
  }, [])
  const setImport = React.useCallback((value: boolean) => {
    runInAction(() => {
      if (value) {
        stateContext.isCreate = !value
      } else {
        stateContext.isCreate = value
      }
      stateContext.isImport = value
    })
  }, [])

  const setFilter = React.useCallback((filter: ITypeFilter) => {
    runInAction(() => {
      stateContext.filter = filter
    })
  }, [])

  const setDataView = React.useCallback((value: T[]) => {
    runInAction(() => {
      stateContext.dataView = value
    })
  }, [])
  const setShowSetting = React.useCallback((value: boolean) => {
    runInAction(() => {
      stateContext.isSetting = value
    })
  }, [])
  const setIsOpenEmail = React.useCallback((value: boolean) => {
    runInAction(() => {
      stateContext.openEmail = value
    })
  }, [])
  const setShowFilter = React.useCallback((value: boolean) => {
    runInAction(() => {
      stateContext.isShowFilter = value
    })
  }, [])
  const setDataSelect = React.useCallback((value: T[]) => {
    runInAction(() => {
      stateContext.dataSelect = value
    })
  }, [])

  const setItemUpdate = (value?: T) => {
    stateContext.itemUpdate = value;
  }

  const setPageSize = (pageSize: number) => {
    pageSizeRef.current = pageSize
  }

  const setGrid = (value: boolean) => {
    runInAction(() => {
      stateContext.isGrid = value
    })
  }

  const setData = (value: T[]) => {
    runInAction(() => {
      stateContext.data = value
    })
  }

  return {
    data: stateContext.data,
    filter: stateContext.filter,
    indexPage: indexPageRef.current,
    pageSize: pageSizeRef.current,
    total: totalRef.current,
    loading: stateContext.loading,
    dataSelect: stateContext.dataSelect,
    dataView: stateContext.dataView,
    isCreate: stateContext.isCreate,
    isShowFilter: stateContext.isShowFilter,
    isSetting: stateContext.isSetting,
    isImport: stateContext.isImport,
    itemUpdate: stateContext.itemUpdate,
    openEmail: stateContext.openEmail,
    isGrid: stateContext.isGrid,
    onRefreshCurentPage,
    setGrid,
    setIsOpenEmail,
    onRefresh,
    onPrev,
    onNext,
    setFilter,
    setPageSize,
    onDelete,
    setDataSelect,
    setCreate,
    setDataView,
    setShowFilter,
    setShowSetting,
    setImport,
    setItemUpdate,
    setData,
  } as IBaseContextType<T, ITypeFilter>
}
