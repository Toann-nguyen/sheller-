
import { makeObservable, observable } from 'mobx';
import { observer } from 'mobx-react';
import moment from 'moment';
import * as React from 'react';
import { StatusSortrOrderProcess, TYPE_DATE } from '../../../based/assets';
import { IBaseContextType, IContextFilter, useBaseContextProvider } from '../../../based/context';
import { IOrder } from '../../../based/servers';
import { ContactModel, CustomerModel } from '../../../models';
import { MeetupUseCase } from '../usecase/meetup-usecase';
import { useManagementMeetupContext } from './management-meetup-context';

export enum LIST_CARE_TYPE {
  ALL = 0,
  TYPE_UPCOMING = 1,
  TYPE_PASSED = 2,
}
class StatusFilterType {
  @observable start?: string;
  @observable end?: string;
  @observable type!: StatusSortrOrderProcess;
  @observable typeTime?: TYPE_DATE;
  constructor() {
    makeObservable(this);
  }
}
export class ListCareOffilneFilterType extends IContextFilter {
  @observable users_contact?: ContactModel[] = []
  @observable users_customer?: CustomerModel[] = []
  @observable customer_id?: string = undefined
  @observable lead_id?: string = undefined
  @observable sort: string = '-' + StatusSortrOrderProcess.created_at;
  @observable status?: number[] = [0, 1]; // 0: chua gap, 1: da gap;
  @observable created_at?: moment.Moment = moment();
  @observable types: StatusFilterType[] = [
    {
      type: StatusSortrOrderProcess.created_at,
      start: moment().startOf("month").format('YYYY-MM-DD'),
      end: moment().endOf('month').format('YYYY-MM-DD')
    },
    // {
    //   type: StatusSortrOrderProcess.callback_at,
    //   start: moment().add('year', -2).format('DD-MM-YYYY'),
    //   end: moment().add('year', 2).format('DD-MM-YYYY'),
    //   typeTime: TYPE_DATE.ALL
    // }
  ]
  constructor() {
    super();
    makeObservable(this);
  }
};

export class ListMeetupContextType extends IBaseContextType<IOrder, ListCareOffilneFilterType> {

};

export const ListMeetupContext = React.createContext<ListMeetupContextType | null>(null);

interface IProviderProps {
  children: React.ReactNode,
  type?: LIST_CARE_TYPE;
  leadId?: number;
  customerId?: number;

}

const ListMeetupProvider = observer(({ children, type, leadId, customerId }: IProviderProps) => {
  const context = useBaseContextProvider<ListCareOffilneFilterType, IOrder>(
    new ListCareOffilneFilterType(),
    request);
  const managerContext = useManagementMeetupContext();

  React.useMemo(() => {
    context.onRefresh();
  }, [])

  React.useMemo(() => {
    context.onRefresh();
  }, [managerContext.isRefreshing])

  React.useEffect(() => {
    if (managerContext.filter?.start && managerContext.filter?.end) {
      context.filter.types[0].start = managerContext.filter?.start.format('YYYY-MM-DD');
      context.filter.types[0].end = managerContext.filter?.end.format('YYYY-MM-DD');
      context.onRefresh()
    }
  }, [managerContext.filter?.start, managerContext.filter?.end])

  async function request(
    filter: ListCareOffilneFilterType,
    index: number,
    pageSize: number
  ): Promise<{ count: number, list: IOrder[], offset: number }> {
    const uc = new MeetupUseCase();
    const newFilter = JSON.parse(JSON.stringify(filter));
    if (newFilter.types[0].typeTime !== TYPE_DATE.ALL) {
      newFilter[newFilter.types[0].type] = `${newFilter.types[0].start}${String(",")}${newFilter.types[0].end}`
    }
    else {
      newFilter[newFilter.types[0].type] = undefined;
    }
    if (type != LIST_CARE_TYPE.ALL) {
      newFilter.type = type;
    }
    if (newFilter.status) {
      newFilter.status = newFilter.status.join(",") as any;
    }

    if (newFilter.status == "0,1" || newFilter.status == "1,0") {
      newFilter.status = '';
    }

    if (leadId) {
      newFilter.lead_id = leadId;
    }
    if (customerId) {
      newFilter.customer_id = customerId;
    }


    return await uc.process({
      ...newFilter,
      [newFilter.types[0].type]: `${newFilter.types[0].start}${String(",")}${newFilter.types[0].end}`,
    }, index, pageSize);
  }



  return <ListMeetupContext.Provider value={{
    ...context,
  }}>
    {children}
  </ListMeetupContext.Provider >
})
export { ListMeetupProvider };

