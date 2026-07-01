
import { makeObservable, observable } from 'mobx';
import { observer } from 'mobx-react';
import moment from 'moment';
import * as React from 'react';
import { ROLE, StatusFilterContact, StatusSortContact, TYPE_DATE } from '../../../based/assets';
import { checkPermissionRole } from '../../../based/common';
import { IBaseContextType, IContextFilter, useBaseContextProvider } from '../../../based/context';
import { CustomerModel, LeadLevelSetModel, WarehouseModel } from '../../../models';
import { CustomerUsecase } from '../usecase/customer-usecase';

class CustomerStatusFilterType {
  @observable type!: StatusFilterContact;
  @observable start?: string;
  @observable end?: string;
  @observable typeTime?: TYPE_DATE;
  constructor() {
    makeObservable(this);
  }
}

export class CustomerContextType extends IBaseContextType<CustomerModel, CustomerFilterType> {
  onViewLayout!: (item: CustomerModel) => void;
  onRemoveItemView!: (item: CustomerModel) => void;
  activeTab?: string;
  setActiveTab!: (value) => void;
  onRefreshCustom!: () => void;
  activeActionCare?: { action: "call" | "email" | "cart", id?: number };
  onActiveActionCare!: (value: "call" | "email" | "cart", id?: number) => void;
  onUpdateContact!: (id, value) => Promise<any>;
  onUpdateContactLocal!: (id: number, value: CustomerModel) => void;
  trackerSelected?: LeadLevelSetModel;
  setTrackerSelected!: (value: LeadLevelSetModel) => void;
};

export class CustomerFilterType extends IContextFilter {
  @observable owarehouse_id?: string = "";
  @observable owarehouse?: WarehouseModel;
  @observable level_ids?: string; // join ","
  @observable wishlist_product_ids?: string;
  @observable sort?: string = '-' + StatusSortContact.created_at; // "+"/"-" +  StatusSortContact
  @observable types: CustomerStatusFilterType[] = [
    {
      type: StatusFilterContact.created_at,
      start: moment().subtract(30, 'days').format('DD-MM-YYYY'),
      end: moment().format('DD-MM-YYYY'),
    },
    {
      type: StatusFilterContact.callback_at,
      start: moment().subtract(30, 'days').format('DD-MM-YYYY'),
      end: moment().format('DD-MM-YYYY'),
      typeTime: TYPE_DATE.ALL,
    },
  ]
  constructor() {
    super();
    makeObservable(this);
  }
};

interface IProviderProps {
  children: React.ReactChild
}

export const useHookCustomer = () => {
  return React.useContext(CustomerContext) as CustomerContextType;
}

export const CustomerContext = React.createContext<CustomerContextType | null>(null);

const CustomerProvider = observer(({ children }: IProviderProps) => {
  const context = useBaseContextProvider<CustomerFilterType, CustomerModel>(new CustomerFilterType(), request);
  const [activeTab, setActiveTab] = React.useState<string>();
  const [activeActionCare, setActiveActionCare] = React.useState<{ action: "call" | "email" | "cart", id?: number }>();
  const [trackerSelected, setTrackerSelected] = React.useState<LeadLevelSetModel>();
  const controllerRef = React.useRef<any>(new AbortController()); // Holds the current AbortController

  React.useMemo(() => {
    if (checkPermissionRole(ROLE.ROLE_TYPE_OWS_SALE_STAFF) && context.filter.types[0].type === StatusFilterContact.created_at) {
      context.filter.types[0].type = StatusFilterContact.assign_date;
    }
    context.onRefresh();
  }, [])

  const onViewLayout = React.useCallback((item: CustomerModel) => {
    if (context.dataView.length === 0) {
      context.setDataView([item])
    }
    if (!context.dataView.find(x => String(x.id) === String(item.id))) {
      context.setDataView([...context.dataView, item])
    }
  }, [context.dataView])

  const onRemoveItemView = React.useCallback((item: CustomerModel) => {
    context.setDataView(context.dataView.filter(x => x !== item))
  }, [context.dataView])


  const onRefreshCustom = React.useCallback(async () => {
    // Abort the previous request if it exists
    if (controllerRef.current) {
      controllerRef.current.abort();
    }
    controllerRef.current = new AbortController();
    context.onRefresh();
    try {
   
    } catch (error) {
        console.error("Failed to fetch data:", error);
      }
  }, []);

  async function request(filter: CustomerFilterType, index, pageSize): Promise<{ count: number, list: CustomerModel[], offset: number }> {
    if (filter.types[1].typeTime !== TYPE_DATE.ALL)
      filter[filter.types[1].type] = `${filter.types[1].start}${String(",")}${filter.types[1].end}`
    else {
      filter[filter.types[1].type] = undefined;
    }
    let newFilter = {
      ...filter,
      [filter.types[0].type]: `${filter.types[0].start}${String(",")}${filter.types[0].end}`,
    }

    if (newFilter.types) {
      // @ts-ignore
      delete newFilter.types;
    }
    if (newFilter.owarehouse) {
      // @ts-ignore
      delete newFilter.owarehouse;
    }

    const uc = new CustomerUsecase();
    return await uc.processListSync({
      ...newFilter,
    }, index, pageSize, {
      signal: controllerRef.current?.signal
    });
  }

  const onUpdateContact = async (id: number, param) => {
    // const uc = new CustomerUsecase();
    // const res = await uc.updateInternal(id, param)
    // if (res.status) {
    //   onUpdateContactLocal(id, param)
    // }
    // return res;
  }

  const onUpdateContactLocal = (id, param) => {
    let indexUpdate = context.data.findIndex(x => x.id === id);
    if (indexUpdate >= 0)
      context.data[indexUpdate] = Object.assign(context.data[indexUpdate], param);
  }

  const onActiveActionCare = React.useCallback((value: "email" | "call" | "cart", id?: number) => {
    setActiveActionCare({ action: value, id })
    setTimeout(() => {
      setActiveActionCare(undefined)
    }, 3000)
  }, [activeActionCare])

  return <CustomerContext.Provider value={{
    ...context,
    onViewLayout,
    onRefreshCustom,
    onRemoveItemView,
    trackerSelected,
    setTrackerSelected,
    activeTab,
    setActiveTab,
    activeActionCare,
    onActiveActionCare,
    onUpdateContact,
    onUpdateContactLocal
  }}>
    {children}
  </CustomerContext.Provider >
})
export { CustomerProvider };

