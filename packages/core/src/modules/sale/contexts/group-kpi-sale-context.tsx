
import { makeObservable, observable } from 'mobx';
import { observer } from 'mobx-react';
import * as React from 'react';
import { StatusSortrOrderProcess } from '../../../based/assets';
import { IBaseContextType, IContextFilter, useBaseContextProvider } from '../../../based/context';
import { AllocateKPIModel, GroupKPISaleModel } from '../../../models';
import { GroupKPIUseCase, KPIUseCase } from '../usecase/kpi-usecase';

export class GroupKPISaleFilterType extends IContextFilter {
  @observable status?: string = undefined;
  @observable sort: string = '-' + StatusSortrOrderProcess.created_at;
  constructor() {
    super();
    makeObservable(this);
  }
};

export class GroupKPISalesContextType extends IBaseContextType<GroupKPISaleModel, GroupKPISaleFilterType> {
  @observable dataUsers: AllocateKPIModel[] = [];
  @observable userSelected: AllocateKPIModel[] = [];
  setUserSelected: (data: AllocateKPIModel[]) => void = () => { };
  onRefreshUser: () => void = () => { };
};

export const GroupKPISalesContext = React.createContext<GroupKPISalesContextType | null>(null);

interface IProviderProps {
  children: React.ReactNode,
}

const GroupKPISalesProvider = observer(({ children }: IProviderProps) => {
  const context = useBaseContextProvider<GroupKPISaleFilterType, GroupKPISaleModel>(new GroupKPISaleFilterType(), request);
  const [dataUsers, setDataUsers] = React.useState<AllocateKPIModel[]>([]);
  const [userSelected, setUserSelected] = React.useState<AllocateKPIModel[]>([]);
  const getUser = () => {
    let uc = new KPIUseCase();
    uc.fetchInternal({}, 1, 10000).then(res => {
      setDataUsers(res.list);
    });
  }
  React.useEffect(() => {
    getUser()
  }, [])

  React.useEffect(() => {
    context.onRefresh()
  }, [])

  const onRefreshUser = () => {
    getUser();
    setUserSelected([]);
  }

  const onRefresh = () => {
    context.onRefresh()
    getUser();
  }

  async function request(filter: GroupKPISaleFilterType, index: number, pageSize: number): Promise<{ count: number, list: GroupKPISaleModel[], offset: number }> {
    const uc = new GroupKPIUseCase();
    return await uc.fetchInternal({
      ...filter,
    }, index, pageSize);
  }

  return <GroupKPISalesContext.Provider value={{
    ...context,
    dataUsers,
    userSelected,
    setUserSelected,
    onRefresh,
    onRefreshUser,
  }}>
    {children}
  </GroupKPISalesContext.Provider >
})
export { GroupKPISalesProvider };

