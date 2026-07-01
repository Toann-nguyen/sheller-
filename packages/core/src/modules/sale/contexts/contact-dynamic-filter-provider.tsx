
import { makeObservable, observable } from 'mobx';
import { observer } from 'mobx-react';
import * as React from 'react';
import { BaseResponse, ContactAPI } from '../../../based/servers';
import { DynamicFilterService } from '../../../based/services';
import { ContactDynamicFilterKey, LeadDynamicFilter, SocialPlatform } from '../../../models';
import { useCoreStores } from '../../../stores';


interface IProviderProps {
  children: React.ReactChild
}

export interface ContactDynamicFilterType {
  httpClientsLocal?: DynamicFilterService
  dataDynamicFilter: LeadDynamicFilter[]
  setDataDynamicFilter: (data: LeadDynamicFilter[]) => void
  loading?: boolean
  primariesSource?: SocialPlatform[]
  leadSourceFilter?: LeadDynamicFilter
  fetchingWithUrl: (url: string, param) => Promise<BaseResponse>
}

export class CreateLeadSourceV2 {
  @observable name: string = ""
  @observable description: string = ""
  @observable code: string = ""
  @observable url: string = ""
  @observable logo_image_id?: number = undefined

  @observable error_name?: boolean = undefined
  @observable error_code?: boolean = undefined
  @observable eror_iamge?: boolean = undefined

  constructor() {
    makeObservable(this)
  }
}

export const useDinamicFilterContact = () => {
  return React.useContext(ContactDynamicFilterContext) as ContactDynamicFilterType
}

export const ContactDynamicFilterContext = React.createContext<ContactDynamicFilterType | null>(null);

const ContactDynamicFilterProvider = observer(({ children }: IProviderProps) => {
  const [httpClientsLocal, __] = React.useState(new DynamicFilterService())

  const [fetchingData, setFetchingData] = React.useState(false);
  const [dataDynamicFilter, setDataDynamicFilter] = React.useState<LeadDynamicFilter[]>([]);

  const { sessionStore } = useCoreStores();

  const primariesSource = React.useMemo(() => {
    return undefined
  }, [dataDynamicFilter])

  const leadSourceFilter = React.useMemo(() => {
    return dataDynamicFilter.find(el => el.type == ContactDynamicFilterKey.FILTER_TYPE_LEAD_SOURCE)
  }, [dataDynamicFilter])

  const fetchingAndMappipKeydata = async (data: LeadDynamicFilter[]) => {
    const promises = data.map(async el => {
      if (el.type === ContactDynamicFilterKey.FILTER_TYPE_LEAD_SOURCE) {
        if (el.filter_option_source?.source_url) {
          let resApi = await fetchingWithUrl(el.filter_option_source.source_url, {
            page_size: 5
          });
          if (resApi.Status) {
            el.filter_options = resApi.Data.data.map(sourceKey => {
              let object: Record<string, any> = { ...sourceKey };
              sourceKey?.source_filter_options_key_mapping?.forEach(element => {
                object[element] = sourceKey[element];
              });
              return object;
            });
          }
        }
      }
    });

    await Promise.all(promises); // Wait for all promises to resolve
    setDataDynamicFilter(data); // 
  }

  // const mappignKKeyData = 


  const fetchingDataDynamicFilter = async () => {
    try {
      setFetchingData(true)
      let resApi = await ContactAPI.listFilterDynamicVariable();
      if (resApi.Status) {
        fetchingAndMappipKeydata(resApi.Data.data)

      }
      setFetchingData(false)
    } catch (error) {
    }
  }

  const fetchingWithUrl = async (url: string, param) => {
    try {
      let resApi = await httpClientsLocal.get(url, param);
      return resApi
    } catch (error) {
      return new BaseResponse();
    }
  }

  const initService = () => {
    httpClientsLocal.setToken(sessionStore.session?.token);
  }

  React.useEffect(() => {
    initService()
  }, [sessionStore.session?.token])

  React.useEffect(() => {
    initService()
    fetchingDataDynamicFilter()
  }, [])

  return <ContactDynamicFilterContext.Provider value={{
    loading: fetchingData,
    primariesSource,
    httpClientsLocal: httpClientsLocal,
    dataDynamicFilter,
    setDataDynamicFilter,
    leadSourceFilter,
    fetchingWithUrl,
  }}>
    {children}
  </ContactDynamicFilterContext.Provider >
})
export { ContactDynamicFilterProvider };

