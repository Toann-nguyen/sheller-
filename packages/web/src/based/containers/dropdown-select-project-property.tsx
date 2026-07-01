import { Dropdown, Spin } from "antd";
import classNames from "classnames";
import { ProjectRealEstateModel } from "core-model";
import { ListProjectRealEstateProvider } from "core-modules";
import { PROJECT_REAL_ESTATE_STATUS } from "core-server";
import { debounce } from "lodash";
import { observer } from "mobx-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import InfiniteScroll from "react-infinite-scroll-component";
import { Colors } from "web-assets";
import { IconBase } from "web-components";
interface IProps {
  onSelect?: (item: ProjectRealEstateModel) => void;
  data?: any;
  isFirstSearch?: boolean;
  showButtonAdd?: boolean;
  value?: ProjectRealEstateModel;
  onBlur?: () => void;
  placeholder: string;
  context?: any;
}

enum TAB_TYPE {
  PROJECT = 1,
  PROPERTY = 2
}

export const DropdownSelectProjectProperty = observer(({ onSelect, value, placeholder, isFirstSearch, data }: IProps) => {
  const [t, i18n, ready] = useTranslation('real_estate', { keyPrefix: 'detail' })
  const [isActiveDropdown, setActiveDropdown] = useState(false);
  const inputRef = useRef<any>();
  const [keyword, setKeyword] = useState('');

  console.log("dataaa", value)

  const onChangeKeyword = debounce((value) => {
    setKeyword(value)
  }, 500)

  useEffect(() => {
    if (isActiveDropdown && inputRef.current) {
      inputRef.current.focus();
      setKeyword('')
    }
  }, [isActiveDropdown]);

  const onBlurChange = () => {
    setTimeout(() => {
      setKeyword('')
    }, 300)
  }


  return <Dropdown
    overlay={
      <SelectProjectProperty
        onSelect={(item) => {
          onSelect && onSelect(item)
          setActiveDropdown(false)
        }}
        keyword={keyword}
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
        (value ? <div className="flex flex-col gap-2 text-lmd text-gray-900">
          <div className="flex items-center justify-between">
            <span className="font-medium">{t('project')}</span>
            <button className="text-blue-300">{t('change')}</button>
          </div>
          <div className="flex flex-col gap-1 items-start w-full border border-gray-100 rounded-sm px-3 py-2.5">
            <span className='text-llg font-medium line-clamp-1'>
              {`(${value?.code}) ${value?.name}`}
            </span>
            <div className="flex gap-1 mt-0.5 text-gray-500">
              <IconBase icon="profile-outline" size={16} color={"currentColor"} />
              <span className="flex-none">{t("invester")}:</span>
              <span className="line-clamp-1">{value?.investors?.[0]?.name || t('no_information_investor')}</span>
            </div>
            <div className="flex gap-1 text-gray-500">
              <IconBase icon="location-outline" size={16} color={"currentColor"} />
              <span className="flex-none">{t("address")}:</span>
              <span className="line-clamp-2">{value?.address ? `${value?.address}, ${value?.ward}, ${value?.district}, ${value?.province}` : t('no_information_address')}</span>
            </div>
          </div>
        </div> :
          <div className={classNames("flex items-center justify-center cursor-pointer w-[320px] h-[100px] flex-none border border-dashed border-gray-200 gap-2 text-gray-500 hover:text-blue-300 hover:border-blue-300")}>
            <IconBase icon="building-outline" size={20} color="currentColor" />
            <span>{t('project_per_property')}</span>
          </div>
        )
        :
        <div className="w-full h-[22px] flex items-center border-b border-blue-300">
          <input className="outline-none w-full "
            placeholder={placeholder}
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
  onSelect?: (item: ProjectRealEstateModel) => void;
  keyword?: string;
  isCreate?: boolean;
}
const SelectProjectProperty = observer(({ onSelect, keyword, isCreate }: ICustomerProps) => {
  const [t, i18n, ready] = useTranslation('real_estate', { keyPrefix: 'detail' })
  const [tab, setTab] = useState<TAB_TYPE>(TAB_TYPE.PROJECT)

  const dataTabs = [
    {
      id: TAB_TYPE.PROJECT,
      key: "project"
    },
    {
      id: TAB_TYPE.PROPERTY,
      key: "property"
    }
  ]
  let provider = useMemo(() => {
    let result = new ListProjectRealEstateProvider();
    result.setFilter({
      sort: "-created_at",
      status: PROJECT_REAL_ESTATE_STATUS.NEW,
    })
    result.pageSize = 6;
    return result;
  }, [])

  useEffect(() => {
    provider.refreshData();
  }, [])

  useEffect(() => {
    provider?.setFilter({
      ...provider.filter,
      query: keyword
    })
    provider?.refreshData();
  }, [keyword])

  const onSelectItem = (item: ProjectRealEstateModel) => {
    console.log(item)
    onSelect && onSelect(item)
  }


  return (
    <div className="w-full h-[356px] bg-white shadow-lg shadow-cyan-500/50 border">
      <div className="flex flex-none h-8 mt-1.5 bg-white">
        {dataTabs?.map(item => (
          <div
            onClick={() => setTab(item.id)}
            className={classNames("w-1/2 flex items-center justify-center text-lmd  font-medium border-b cursor-pointer",
              { "border-blue-600 text-blue-600": item.id === tab },
              { "border-gray-100 text-gray-500": item.id !== tab }
            )}
          >
            {t(item?.key)}</div>
        ))}
      </div>
      <div className="w-full h-[318px] flex-col flex space-x-1 ">
        <div id={"scrollableSelectProjectProperties"} className="z-20 w-full flex rounded-b flex-col overflow-y-auto"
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
              scrollableTarget="scrollableSelectProjectProperties"
            >
              {provider.data.map((item: ProjectRealEstateModel, index) =>
                <button
                  onClick={() => onSelectItem(item)}
                  key={index} className="h-auto text-ellipsis overflow-hidden items-center w-full flex py-2.5 px-3 hover:bg-gray-50 space-x-1.5 border-b border-gray-100 text-lmd">
                  <div className="flex flex-col gap-1 items-start w-full ">
                    <span className='text-llg font-medium line-clamp-1 text-start'>
                      {`(${item?.code}) ${item?.name}`}
                    </span>
                    <div className="flex items-center gap-1 mt-0.5 text-gray-500">
                      <IconBase icon="profile-outline" size={16} color={"currentColor"} />
                      <span className="flex-none">{t("invester")}:</span>
                      <span className="line-clamp-1 text-start">{item?.investors?.[0]?.name || t('no_information_investor')}</span>
                    </div>
                    <div className="flex items-center gap-1 text-gray-500">
                      <IconBase icon="location-outline" size={16} color={"currentColor"} />
                      <span className="flex-none">{t("address")}:</span>
                      <span className="line-clamp-1 text-start">{item?.address ? `${item?.address}, ${item?.ward}, ${item?.district}, ${item?.province}` : t('no_information_address')}</span>
                    </div>
                  </div>
                </button>
              )}
            </InfiniteScroll>
          }
          {provider?.isFetchData &&
            <div className={classNames("w-full items-center justify-center flex ", { "h-[318px]": provider.data.length === 0 })}>
              <Spin />
            </div>
          }
          {!provider.isFetchData && provider.data?.length === 0 &&
            <div className={classNames("w-full items-center justify-center flex flex-col h-[318px] gap-1")}>
              <IconBase icon="building-outline" size={48} color={Colors.gray[300]} />
              <span className="text-lmd text-gray-500">{t('no_data')}</span>
            </div>
          }
        </div>
      </div >
    </div>

  );
})
