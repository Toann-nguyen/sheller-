import { Dropdown, Spin } from "antd";
import classNames from "classnames";
import { getColorFromId } from "core-common";
import { ADVANCE_REFUND_MONEY_RECEIVER_TYPE, LegalModel } from "core-model";
import { ListStaffProvider, ListVendorProvider } from "core-modules";
import { useCoreStores } from "core-store";
import { debounce } from "lodash";
import { observer } from "mobx-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import InfiniteScroll from "react-infinite-scroll-component";
import { Colors } from "web-assets";
import { IconBase, ImageView } from "web-components";
interface IProps {
  onSelect?: (item: any) => void;
  data?: any;
  isFirstSearch?: boolean;
  showButtonAdd?: boolean;
  value?: any;
  onBlur?: () => void;
  exclude_ids?: string;
  placeholder: string;
  context?: any;
}

const dataTabs = [
  {
    key: ADVANCE_REFUND_MONEY_RECEIVER_TYPE.STAFF,
    label: "staff"
  },
  {
    key: ADVANCE_REFUND_MONEY_RECEIVER_TYPE.VENDOR,
    label: "vendor"
  }
]

export const DropdownSelectBeneficiary = observer(({ onSelect, value, placeholder, context, data }: IProps) => {
  const [t, i18n, ready] = useTranslation('accountant', { keyPrefix: 'advance_refund_money' })
  const [isActiveDropdown, setActiveDropdown] = useState(false);
  const inputRef = useRef<any>();
  const { cacheStore } = useCoreStores();
  const [infoCompany, setInforCompany] = useState<LegalModel>(new LegalModel())
  const [keyword, setKeyword] = useState('');
  const onChangeKeyword = debounce((value) => {
    setKeyword(value)
  }, 500)

  useMemo(() => {
    setInforCompany(cacheStore.infoCompany)
  }, [])

  useEffect(() => {
    if (isActiveDropdown && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isActiveDropdown]);
  const onBlurChange = () => {
    setTimeout(() => {
      setKeyword('')
    }, 300)
  }
  
  return <Dropdown
    dropdownRender={() =>
      <SelectBeneficiary
        keyword={keyword}
        onSelect={(item) => {
          onSelect && onSelect(item)
          setActiveDropdown(false)
        }}
        data={data}
        infoCompany={infoCompany}
      />
    }
    open={isActiveDropdown}
    placement='bottom'
    trigger={['click']}
    arrow={{ pointAtCenter: true }}
    onOpenChange={(value) => setActiveDropdown(value)}
  >
    {
      !isActiveDropdown ?
        <div className="flex flex-col gap-0.5">
          <div className="border-b border-gray-100 w-full flex items-center gap-3 cursor-pointer">
            <span className={classNames("h-5 w-full", { 'text-gray-400': !value?.name && !value?.fullname })}>
              {value?.name || value?.fullname ? value?.name || value?.fullname : t(placeholder)}
            </span>
            <button className="h-5 w-5 rounded-full hover:bg-gray-50 hover:text-green-500">
              <IconBase icon="arrowdown" size={16} color={"currentColor"} />
            </button>
          </div>
          {data?.err_receiver_user && <span className="text-red-300 text-lxs">{t(data?.err_receiver_user)}</span>}
        </div>
        :
        <div className="w-full flex items-center border-b border-gray-100 focus:border-blue-600">
          <input className="outline-none w-full "
            placeholder={t(placeholder)!}
            ref={inputRef}
            onBeforeInput={() => {
              setActiveDropdown(true);
            }}
            onChange={(e) => {
              // setActiveDropdown(true);
              onChangeKeyword(e.target.value)
            }}
          />
          <button className="h-5 w-5 rounded-full hover:bg-gray-50 hover:text-green-500">
            <IconBase icon="arrowdown" size={16} color={"currentColor"} />
          </button>
        </div>
    }
  </Dropdown >
})

interface ICustomerProps {
  onSelect?: (item: any) => void;
  keyword?: string;
  isCreate?: boolean;
  data?: any;
  infoCompany?: LegalModel;
}
const SelectBeneficiary = observer(({ onSelect, keyword, isCreate, data, infoCompany }: ICustomerProps) => {
  // const {data, onClear} = useCreateCompanyContext();
  const [t, i18n, ready] = useTranslation('accountant', { keyPrefix: 'advance_refund_money' })

  const handleSelectTab = (key: number) => {
    setTab(key)
    data.receiver_type = key
  }

  const [tab, setTab] = useState(ADVANCE_REFUND_MONEY_RECEIVER_TYPE.STAFF);
  let provider = useMemo(() => {
    let result;
    if (tab === ADVANCE_REFUND_MONEY_RECEIVER_TYPE.STAFF) {
      result = new ListStaffProvider();
      result.setFilter({
        sort: "-created_at",
      })
      result.pageSize = 6;
    }
    if (tab === ADVANCE_REFUND_MONEY_RECEIVER_TYPE.VENDOR) {
      result = new ListVendorProvider();
      result.setFilter({
        sort: "-created_at",
      })
      result.pageSize = 6;
    }
    return result;
  }, [tab])

  useEffect(() => {
    data.receiver_type = tab;
    provider?.refreshData();
  }, [tab, isCreate])

  useEffect(() => {
    provider?.setFilter({
      ...provider.filter,
      query: keyword
    })
    provider?.refreshData();
  }, [tab, keyword])

  const onSelectItem = (item: any) => {
    let newItem = item;
    console.log(item)
    if (tab === ADVANCE_REFUND_MONEY_RECEIVER_TYPE.STAFF) {
      newItem = {
        ...item,
        address: infoCompany?.address,
        province: infoCompany?.province,
        district: infoCompany?.district,
        ward: infoCompany?.ward,
        province_gso_id: infoCompany?.province_gso_id,
        district_gso_id: infoCompany?.district_gso_id,
        ward_gso_id: infoCompany?.ward_gso_id,
      }
    }
    onSelect && onSelect(newItem)
  }

  return (
    <div className="w-full h-[222px] bg-white shadow-lg shadow-cyan-500/50 border">
      <div className="flex items-center text-gray-900">
        {dataTabs?.map(item => {
          return (
            <span
              key={item.key}
              onClick={() => {
                handleSelectTab(item.key)
              }}
              className={`w-1/2 text-center p-2 cursor-pointer ${tab === item.key ? "text-blue-600 border-b border-blue-600" : "border-b border-gray-200"}`}
            >
              {t(item?.label)}
            </span>
          )
        })}
      </div>
      <div className="max-w-[590px] w-full h-[183px] flex-col flex space-x-1 ">
        <div id={"scrollableSelectBeneficiarys"} className="z-20 w-full flex rounded-b flex-col overflow-y-auto"
        >
          {provider?.data?.length > 0 &&
            <InfiniteScroll
              dataLength={provider.data.length}
              next={() => {
                provider.fetchMore()
              }}
              scrollThreshold={-50}
              hasMore={provider.hasMore}
              // refreshFunction={provider.refreshData}
              loader={null}
              scrollableTarget="scrollableSelectBeneficiarys"
            >
              {provider.data.map((item, index) =>
                <button
                  onClick={() => onSelectItem(item)}
                  key={index} className="text-ellipsis overflow-hidden items-center w-full flex flex-row py-2.5 px-3 hover:bg-gray-50 space-x-1.5 border-b border-gray-100">
                  {tab === ADVANCE_REFUND_MONEY_RECEIVER_TYPE.STAFF && <div className="flex flex-row items-center w-full gap-2">
                    {item?.avatar_image_id ?
                      <ImageView id={item.avatar_image_id} className="w-10 h-10 flex-none object-cover rounded-full" />
                      :
                      <div style={{ backgroundColor: getColorFromId(item.id!) }}
                        className='w-10 h-10 text-white flex-none flex flex-row justify-center items-center rounded-full'>
                        <span className='text-[28px] leading-[36px]'>{item.fullname?.charAt(0).toLocaleUpperCase()}</span>
                      </div>
                    }
                    <div className="w-full items-start flex flex-col gap-1 text-lmd">
                      <span className="font-medium text-gray-900">{item?.fullname}</span>
                      <div className="flex items-center gap-1">
                        <IconBase icon="call-outline" size={16} color={Colors.gray[700]} />
                        <span className="text-gray-700">{item?.phone_number}</span>
                      </div>
                    </div>
                  </div>}
                  {
                    tab === ADVANCE_REFUND_MONEY_RECEIVER_TYPE.VENDOR && <div className="flex flex-row items-center w-full gap-2">
                      <div className="w-full items-start flex flex-col gap-1 text-lmd">
                        <span className="font-medium text-start text-gray-900 line-clamp-1">{item?.name}</span>
                        <div className="flex items-start text-start gap-1">
                          <IconBase icon="location-outline" size={16} color={Colors.gray[700]} />
                          <span className="text-gray-700">{`${t('address')}: ${item?.address}, ${item?.ward}, ${item?.district}, ${item?.province}`}</span>
                        </div>
                      </div>
                    </div>
                  }
                </button>
              )}
            </InfiniteScroll>
          }
          {provider?.isFetchData &&
            <div className={classNames("w-full items-center justify-center flex ", { "h-[183px]": provider.data.length === 0 })}>
              <Spin />
            </div>
          }
          {!provider.isFetchData && provider.data?.length === 0 &&
            <div className={classNames("w-full items-center justify-center flex flex-col h-[183px] gap-1")}>
              <IconBase icon="profile-outline" size={48} color={Colors.gray[300]} />
              <span className="text-lmd text-gray-500">
                {tab === 1 && t('there_are_no_staff_yet')}
                {tab === 2 && t('there_are_no_vendor_yet')}
              </span>
            </div>
          }
        </div>
      </div >
    </div>

  );
})
