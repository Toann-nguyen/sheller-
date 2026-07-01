
import { makeObservable, observable, runInAction } from 'mobx';
import { observer } from 'mobx-react';
import moment from 'moment';
import * as React from 'react';
import { ROLE, StatusFilterContact, StatusSortContact, TYPE_DATE } from '../../../based/assets';
import { checkPermissionRole } from '../../../based/common';
import { IBaseContextType, useBaseContextProvider } from '../../../based/context';
import { ContactAPI, IProduct } from '../../../based/servers';
import { ContactModel, LeadLevelSetModel, WarehouseModel } from '../../../models';
import { ContactUseCase } from '../usecase';

class ContactStatusFilterType {
  @observable type!: StatusFilterContact;
  @observable start?: string;
  @observable end?: string;
  @observable typeTime?: TYPE_DATE;
  constructor() {
    makeObservable(this);
  }
}

export class ContactsContextType extends IBaseContextType<ContactModel, FilterType> {
  onViewLayout!: (item: ContactModel) => void;
  onRemoveItemView!: (item: ContactModel) => void;
  activeTab?: string;
  setActiveTab!: (value) => void;
  activeActionCare?: { action: "call" | "email" | "cart", id?: number };
  onActiveActionCare!: (value: "call" | "email" | "cart", id?: number) => void;
  trackerSelected?: LeadLevelSetModel;
  setTrackerSelected!: (value: LeadLevelSetModel) => void;
  onUpdateContact!: (id, value) => Promise<any>;
  onRefreshCustom!: () => void;
  onUpdateContactLocal!: (id: number, value: ContactModel) => void;
};

class FilterType {
  @observable owarehouse_id?: string = "";
  @observable owarehouse?: WarehouseModel;
  // @observable callback_type?: number[] = [];
  // @observable age_group?: number[] = [];
  // @observable gender?: number[] = [];
  // @observable language?: number[] = [];
  // @observable source?: number[] = [];
  // @observable employee_ids?: number[] = [];
  // @observable state: number[] = [StatusAssign.STATE_WAITING_ASSIGNMENT, StatusAssign.STATE_WAITING_CARE, StatusAssign.STATE_REVOKED]
  @observable sort?: string = '-' + StatusSortContact.created_at; // "+"/"-" +  StatusSortContact
  @observable level_ids?: string = "";
  @observable products: IProduct[] = [];
  @observable wishlist_product_ids?: string;
  @observable types: ContactStatusFilterType[] = [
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
    makeObservable(this);
  }
};

interface IProviderProps {
  children: React.ReactNode;
}

export const useHookContacts = () => {
  return React.useContext(ContactsContext) as ContactsContextType;
}

export const ContactsContext = React.createContext<ContactsContextType | null>(null);

const ContactsProvider = observer(({ children }: IProviderProps) => {
  const context = useBaseContextProvider<FilterType, ContactModel>(new FilterType(), request);
  const [activeTab, setActiveTab] = React.useState<string>();
  const [activeActionCare, setActiveActionCare] = React.useState<{ action: "call" | "email" | "cart", id?: number }>();
  const [levelStatus, setLevelStatus] = React.useState<any[]>([])
  const [trackerSelected, setTrackerSelected] = React.useState<LeadLevelSetModel>();
  const controllerRef = React.useRef<any>(new AbortController()); // Holds the current AbortController

  React.useEffect(() => {
    ContactAPI.listStatusContact({ is_get_all: 1 }).then((res) => {
      if (res.Status)
        setLevelStatus(res.Data.data);
    })
  }, [])


  React.useEffect(() => {
    runInAction(() => {
      let lstItemStatus: any[] = [];
      levelStatus.forEach(element => {
        lstItemStatus = [...lstItemStatus, ...element.levels]
      });
      // context.filter.lead_level_id = lstItemStatus.map(x => x.id).join(',');
    })
  }, [levelStatus])

  // React.useEffect(() => {
  //   context.filter.source = cacheStore.sources.map(x => x.id).join(',')
  // }, [cacheStore.sources])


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

  React.useMemo(() => {
    if (checkPermissionRole(ROLE.ROLE_TYPE_OWS_SALE_STAFF) && context.filter.types[0].type === StatusFilterContact.created_at) {
      context.filter.types[0].type = StatusFilterContact.assign_date;
    }
    context.onRefresh();
  }, [])

  const onViewLayout = React.useCallback((item: ContactModel) => {
    if (context.dataView.length === 0) {
      context.setDataView([item])
    }
    if (!context.dataView.find(x => String(x.id) === String(item.id))) {
      context.setDataView([...context.dataView, item])
    }
  }, [context.dataView])

  const onRemoveItemView = React.useCallback((item: ContactModel) => {
    context.setDataView(context.dataView.filter(x => x !== item))
  }, [context.dataView])

  async function request(filter: FilterType, index, pageSize): Promise<{ count: number, list: ContactModel[], offset: number }> {
    // if (filter.types[1].typeTime !== TYPE_DATE.ALL)
    //   filter[filter.types[1].type] = `${filter.types[1].start}${String(",")}${filter.types[1].end}`
    // else {
    //   filter[filter.types[1].type] = undefined;
    // }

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

    const uc = new ContactUseCase();
    return await uc.fetchInternalSync({
      ...newFilter,
    }, index, pageSize, {
      signal: controllerRef.current?.signal
    });
  }

  const onUpdateContact = async (id: number, param) => {
    const uc = new ContactUseCase();
    const res = await uc.updateInternal(id, param)
    if (res.status) {
      onUpdateContactLocal(id, param)
    }
    return res;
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

  return <ContactsContext.Provider value={{
    ...context,
    onRefreshCustom,
    trackerSelected,
    setTrackerSelected,
    onViewLayout,
    onRemoveItemView,
    activeTab,
    setActiveTab,
    activeActionCare,
    onActiveActionCare,
    onUpdateContact,
    onUpdateContactLocal
  }}>
    {children}
  </ContactsContext.Provider >
})
export { ContactsProvider };

