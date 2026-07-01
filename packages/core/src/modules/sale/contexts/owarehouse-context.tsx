import { makeObservable, observable } from "mobx";
import { observer } from "mobx-react";
import { createContext, useContext, useEffect, useRef, useState } from "react";
import { PermissionShareWarehouseModel, TargetObjectType, WarehouseModel, WarehouseModelCreate } from "../../../models";
import { WarehouseUseCase } from "../usecase";




export type OWarehouseType = {
    createWarehouseContext?: CreateWarehouseTemplateContext;
    listWarehouseContext?: ListWarehouseContext;
}

const OWarehouseContext = createContext<OWarehouseType>({
    createWarehouseContext: undefined,
    listWarehouseContext: undefined,
})

export function useWarehouseContext(): OWarehouseType {
    return useContext(OWarehouseContext)
}
interface IProps {
    children: React.ReactNode;
}
export const OWarehouseProvider = observer(({ children }: IProps) => {
    const createWarehouseContext = useCreateOWarehouseContext();
    const listWarehouseContext = useListOWarehouseContext();
    useEffect(() => {
        listWarehouseContext.onRefresh()
    }, [])
    return <OWarehouseContext.Provider value={{ createWarehouseContext, listWarehouseContext }}>{children}</OWarehouseContext.Provider>
})

export type ListWarehouseContext = {
    data: WarehouseModel[];
    total: number;
    pageIndex: number;
    pageSize: number;
    onRefresh: () => void;
}

class ListWarehouseData {
    @observable data: WarehouseModel[] = [];
    constructor() {
        makeObservable(this)
    }
}

const useListOWarehouseContext = (): ListWarehouseContext => {
    const [stateContext] = useState<ListWarehouseData>(new ListWarehouseData())
    const indexPageRef = useRef<number>(1);
    const pageSizeRef = useRef<number>(200);
    const totalRef = useRef<number>(0);
    const [filter, setFilter] = useState();

    const fetchData = async () => {
        const uc = new WarehouseUseCase();
        const res = await uc.fetchInternal(filter, indexPageRef.current, pageSizeRef.current);
        totalRef.current = res.count;
        stateContext.data = res.list

    };

    const onRefresh = async () => {
        stateContext.data = [];
        indexPageRef.current = 1;
        await fetchData();
    }


    return {
        data: stateContext.data,
        total: totalRef.current,
        pageSize: pageSizeRef.current,
        pageIndex: indexPageRef.current,
        onRefresh,
    }
}

export type CreateWarehouseTemplateContext = {
    name: string;
    onChangeName: (value: string) => void;
    onAddWarehouse: () => void,
    permission: PermissionShareWarehouseModel[];
    setPermission: (value: PermissionShareWarehouseModel[]) => void;
    owarehouse?: WarehouseModel,
    onChangeOwarehouse: (value: WarehouseModel) => void;
    clearData: () => void;
}

function useCreateOWarehouseContext(): CreateWarehouseTemplateContext {
    const [name, setName] = useState<string>('')
    const [owarehouse, setOwarehouse] = useState<WarehouseModel>()
    const [permission, setPermission] = useState<PermissionShareWarehouseModel[]>([])
    const { onRefresh } = useListOWarehouseContext();
    const onChangeName = (value: string) => {
        setName(value)
    }

    const onChangeOwarehouse = (value) => {
        setOwarehouse(value)
    }

    const clearData = () => {
        setName("");
        setOwarehouse(undefined);
        setPermission([]);
    }

    const onAddWarehouse = async () => {
        let usersView: number[] = permission.filter(x => x.user_role === 'view_only').map(x => x.user?.id!);
        let usersEdit: number[] = permission.filter(x => x.user_role === 'view_edit').map(x => x.user?.id!);
        let usersManager: number[] = permission.filter(x => x.user_role === 'manage').map(x => x.user?.id!);
        let param: WarehouseModelCreate = {
            name: name,
            target_object: TargetObjectType.LEAD,
            parent_id: owarehouse?.id,
            permissions: {
                view_only: usersView,
                view_edit: usersEdit,
                manage: usersManager
            }
        }
        const warehouseUC = new WarehouseUseCase();
        await warehouseUC.createInternal(param)
        onRefresh()
        clearData()
    }
    return {
        clearData,
        name: name,
        onChangeName: onChangeName,
        onChangeOwarehouse,
        owarehouse,
        onAddWarehouse: onAddWarehouse,
        permission, setPermission
    }
}