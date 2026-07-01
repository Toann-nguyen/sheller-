
import { makeObservable, observable } from 'mobx';
import { observer } from 'mobx-react';
import * as React from 'react';
import { } from '../../../based/assets';
import { IBaseContextType, IContextFilter, useBaseContextProvider } from '../../../based/context';
import { NotificationAAPI } from '../../../based/servers';
import { ACTION_MARK_READALL, NOTIFICATION_STATUS, NOTIFICATION_TYPE, NotificationModel, ORDER_TYPE, ResponseUseCase } from '../../../models';
import { NotificationUseCase } from '../usecase';

export class NotificationFilterType extends IContextFilter {
  @observable type?: ORDER_TYPE = undefined;
  constructor() {
    super();
    makeObservable(this);
  }
};

export class NotificationContextType extends IBaseContextType<NotificationModel, NotificationFilterType> {
  updateNotificationStatus!: (readAllType: ACTION_MARK_READALL) => Promise<ResponseUseCase<any>>;
  constructor() {
    super()
    makeObservable(this)
  }
};

export const NotificationContext = React.createContext<NotificationContextType | null>(null);


export function useNotificationContext(): NotificationContextType {
  return React.useContext(NotificationContext) as NotificationContextType
}

interface IProviderProps {
  children: React.ReactNode,
  type: NOTIFICATION_TYPE;
}

export const NotificationProvider = observer(({ children, type }: IProviderProps) => {
  const context = useBaseContextProvider<NotificationFilterType, NotificationModel>(
    new NotificationFilterType(),
    request
  );

  React.useMemo(() => {
    context.onRefresh();
  }, [])

  const updateNotificationStatus = async (type,) => {
    let res: ResponseUseCase<any> = {
      status: false,
      data: undefined,
      message: "",
    }
    let param = {
      "is_read_all": type,
      "status": context.dataSelect[0].status == NOTIFICATION_STATUS.READ ? NOTIFICATION_STATUS.UNREAD : NOTIFICATION_STATUS.READ,
      "ids": context.dataSelect.map((item) => item.id)
    }

    let resApi = await NotificationAAPI.updateNotification(param)
    if (resApi.Status) {
      res.message = resApi.Message
      res.status = true
    }
    res.message = resApi.Message
    return res
  }

  async function request(
    filter: NotificationFilterType,
    index,
    pageSize
  ): Promise<{ count: number; offset: number; list: NotificationModel[] }> {
    const uc = new NotificationUseCase()

    return await uc.fetchInternal(
      {
        ...filter,
      },
      index,
      pageSize
    )
  }
  return <NotificationContext.Provider value={{
    ...context,
    updateNotificationStatus
  }}>
    {children}
  </NotificationContext.Provider >
})
