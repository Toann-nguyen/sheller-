import { makeObservable, observable, runInAction } from 'mobx';
import * as React from 'react';

class DataContextLocalType<T> {
    @observable data: T[] = []
    @observable indexPage: number = 1;
    @observable pageSize: number = 15;
    @observable total: number = 0;
    @observable loading?: boolean = false;
    @observable isCreate?: boolean = false;
    @observable dataView: T[] = [];
    @observable isSetting: boolean = false;

    constructor(data?: T[]) {
        this.data = data || [];
        makeObservable(this);
    }
}

export class IBaseContextLocalType<T> {
    data!: T[];
    setData!: (value: T[]) => void;
    indexPage!: number;
    pageSize!: number;
    total!: number;
    loading?: boolean
    onRefresh!: () => void;
    onPrev!: () => void;
    onNext!: () => void;
    dataView!: T[];
    setDataView!: (value: T[]) => void;
    setPageSize!: (value: number) => void;
}
export const useBaseContextLocalProvider = <T, S>(data: T[]) => {
    const [stateContext] = React.useState<DataContextLocalType<T>>(
        new DataContextLocalType<T>(data)
    )

    const indexPageRef = React.useRef<number>(1);
    const pageSizeRef = React.useRef<number>(10);

    React.useEffect(() => {
        stateContext.data = data;
        stateContext.total = data.length;
        onRefresh();
    }, [data])

    const onRefresh = React.useCallback(async () => {
        indexPageRef.current = 1
        await fetchLocal()
    }, [])

    const onPrev = React.useCallback(async () => {
        if (indexPageRef.current === 1) return;
        indexPageRef.current--;
        await fetchLocal()
    }, [])

    const onNext = React.useCallback(async () => {
        if (indexPageRef.current * pageSizeRef.current >= stateContext.total) return;
        indexPageRef.current++;
        await fetchLocal()
    }, [])

    const setData = (value: T[]) => {
        runInAction(() => {
            stateContext.data = [...value]
        })
    }

    // React.useEffect(() => {
    //     setDataView(stateContext.data);
    // }, [stateContext.data])

    const setDataView = (value: T[]) => {
        runInAction(() => {
            stateContext.dataView = value
        })
    }

    const setPageSize = (value: number) => {
        pageSizeRef.current = value;
        onRefresh();
    }

    const fetchLocal = async () => {
        // const listData = stateContext.data.splice(0, pageSizeRef.current);
        let listData: any = [];
        let indexStart = indexPageRef.current * pageSizeRef.current - pageSizeRef.current;
        let indexEnd = indexPageRef.current * pageSizeRef.current;
        for (let index = indexStart; index < indexEnd; index++) {
            if (stateContext.data[index] !== undefined) {
                const element = stateContext.data[index];
                listData = [...listData, element];
            }
        }
        setDataView([...listData]);
    };

    return {
        data: stateContext.data,
        indexPage: indexPageRef.current,
        pageSize: pageSizeRef.current,
        total: stateContext.total,
        loading: stateContext.loading,
        dataView: stateContext.dataView,
        isCreate: stateContext.isCreate,
        isSetting: stateContext.isSetting,
        onRefresh, onPrev, onNext, setPageSize, setDataView, setData
    } as IBaseContextLocalType<T>;
}
