import { Dropdown, Spin } from "antd";
import classNames from "classnames";
import { getColorFromId } from "core-common";
import { IUser, SpendingPlanModel } from "core-model";
import { ListEmployeeProvider } from "core-modules";
import { debounce } from "lodash";
import { observer } from "mobx-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import InfiniteScroll from "react-infinite-scroll-component";
import { IconBase, ImageView } from "web-components";
interface IProps {
  onSelect?: (item: IUser) => void;
  data?: any;
  isFirstSearch?: boolean;
  showButtonAdd?: boolean;
  value?: any;
  onBlur?: () => void;
  placeholder: string;
  context?: any;
  key?: number;
  exclude_ids?: number[];
}

export const DropdownSelectUserProject = observer(({ onSelect, value, placeholder, showButtonAdd, isFirstSearch, data, key, exclude_ids }: IProps) => {
  const [t, i18n, ready] = useTranslation('real_estate', { keyPrefix: 'detail' })
  const [isActiveDropdown, setActiveDropdown] = useState(false);
  const inputRef = useRef<any>();
  const [keyword, setKeyword] = useState('');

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
      <SelectUserProject
        onSelect={(item) => {
          onSelect && onSelect(item)
          setActiveDropdown(false)
        }}
        keyword={keyword}
        key={key}
        exclude_ids={exclude_ids}
        placeholder={placeholder}
        data={data}
      />
    }
    open={isActiveDropdown}
    placement='bottom'
    trigger={['click']}
    onOpenChange={(value) => setActiveDropdown(value)}
  >
    {
      !isActiveDropdown ?
        <div className="w-full flex-none flex flex-col gap-0.5">
          {showButtonAdd ?
            <div className="h-5 flex items-start gap-2 group">
              <div className="invisible group-hover:visible">
                <button className="flex items-center gap-1 text-blue-400 outline-none text-lmd">
                  <IconBase icon="add-outline" size={12} color="currentColor" />
                  <span>{t('add')}</span>
                </button>
              </div>
            </div>
            :
            <div className={classNames("w-full flex items-center gap-3 cursor-pointer group",
              { 'border-b border-gray-100': !value }
            )}>
              <span className={classNames("h-5 w-full", { 'text-gray-500': !value })}>
                {`${value ? `${value?.name}` : placeholder}`}
              </span>

              <button className={classNames("h-5 w-5 rounded-full hover:bg-gray-50 hover:text-green-500 group-hover:visible", {
                "invisible": value
              })}>
                <IconBase icon="arrowdown" size={16} color={"currentColor"} />
              </button>
            </div>
          }
        </div>
        :
        <div className="w-full flex-none flex items-center border-b border-gray-100 focus:border-blue-600">
          <input className="outline-none w-full placeholder:text-gray-500"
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

interface IProps2 {
  onSelect?: (item: SpendingPlanModel) => void;
  keyword?: string;
  isCreate?: boolean;
  key?: number;
  exclude_ids?: number[];
  placeholder?: string;
  data?: any;
}
const SelectUserProject = observer(({ onSelect, keyword, isCreate, key, exclude_ids, placeholder, data }: IProps2) => {
  const [t, i18n, ready] = useTranslation('common')

  let provider = useMemo(() => {
    let result = new ListEmployeeProvider();
    result.setFilter({
      sort: "-created_at",
    })
    result.pageSize = 9;
    return result;
  }, [])

  useEffect(() => {
    provider.refreshData();
  }, [])

  useEffect(() => {
    provider?.setFilter({
      ...provider.filter,
      query: keyword,
      exclude_ids: exclude_ids
    })
    provider?.refreshData();
  }, [keyword, exclude_ids?.length])

  useMemo(async () => {
    await provider.refreshData()
    provider.data = provider.data.filter(x => !exclude_ids?.includes(x.id))
  }, [exclude_ids?.length])

  const onSelectItem = (item: any) => {
    onSelect && onSelect(item)
  }

  return (
    <div className="w-full flex-none h-[336px] bg-white shadow-lg shadow-cyan-500/50 border">
      <div className="w-full h-[336px] flex-col flex space-x-1 ">
        <div id={`scrollableSelectUserProject${key}`} className="z-20 w-full flex rounded-b flex-col overflow-y-auto"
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
              scrollableTarget={`scrollableSelectUserProject${key}`}
            >
              {provider.data.map((item, index) =>
                <button
                  onClick={() => onSelectItem(item)}
                  key={index} className="text-ellipsis overflow-hidden items-center
                 w-full flex flex-row py-2.5 px-3 border-b border-gray-100 hover:bg-gray-100 space-x-1.5">
                  <div className="flex flex-col items-start space-y-1 w-full ">
                    <div className="flex flex-row space-x-2 items-center">
                      {item.avatar_image_id ? <ImageView
                        id={item.avatar_image_id}
                        className="w-10 h-10 border rounded-full"
                      />
                        :
                        <div style={{ background: getColorFromId(item?.id) }}
                          className="w-10 h-10 text-[28px] leading-[36px] font-medium rounded-full flex flex-row items-center justify-center text-white"
                        >
                          {item.fullname[0]?.toUpperCase()}
                        </div>
                      }
                      <div className="flex flex-col text-lmd items-start space-y-0.5">
                        <span className='font-medium'>
                          {item.fullname}
                        </span>
                        <span className="text-gray-500">{item.username}</span>
                      </div>
                    </div>
                  </div>
                </button>
              )}
            </InfiniteScroll>
          }
          {provider?.isFetchData &&
            <div className={classNames("w-full items-center justify-center flex ", { "h-[336px]": provider.data.length === 0 })}>
              <Spin />
            </div>
          }
          {!provider.isFetchData && provider.data?.length === 0 &&
            <div className={classNames("w-full items-center justify-center flex flex-col h-[336px] gap-1")}>
              <span className="text-lmd text-gray-500">{t('no_data')}</span>
            </div>
          }
        </div>
      </div >
    </div>

  );
})
