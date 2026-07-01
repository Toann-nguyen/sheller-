import { Dropdown, Spin } from "antd";
import classNames from "classnames";
import { getColorFromId } from "core-common";
import { IUser } from "core-model";
import { ListCompanylProvider, ListStaffProvider, useCreateTransferWithdrawalMoneyContext } from "core-modules";
import { IBill } from "core-server";
import { debounce } from "lodash";
import { observer } from "mobx-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import InfiniteScroll from "react-infinite-scroll-component";
import { Colors } from "web-assets";
import { IconBase, ImageView } from "web-components";
interface IProps {
  onSelect?: (item: IUser) => void;
  data?: IUser;
  value?: number;
  placeholder: string;
  context?: any;
}

export const DropdownSelectAgencyDistribution = observer(({ onSelect, value, placeholder, context }: IProps) => {
  const [t, i18n, ready] = useTranslation('distribution-agency')
  const [isActiveDropdown, setActiveDropdown] = useState(false);
  const [keyword, setKeyword] = useState("");
  const inputRef = useRef<any>();
  const [isActiveSearch, setActiveSearch] = useState(true)

  const onChangeKeyword = debounce((value) => {
    setKeyword(value)
  }, 500)

  const onBlurChange = () => {
    setTimeout(() => {
      setKeyword("")
    }, 300)
  }

  useEffect(() => {
    if (isActiveDropdown && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isActiveDropdown])

  return <Dropdown
    dropdownRender={()=>
      <SelectAgency
        onSelect={(item) => {
          onSelect && onSelect(item)
          setActiveDropdown(false)
        }}
        keyword={keyword}
        setKeyword={setKeyword}
        setActiveSearch={setActiveSearch}
      />
    }
    open={isActiveDropdown}
    placement='bottom'
    trigger={['click']}
    arrow={{ pointAtCenter: true }}
    onOpenChange={(value) => {
      setActiveDropdown(value)
      setActiveSearch(true)
    }}
  >
    {
      !isActiveDropdown ?
        <div className="border-b border-gray-100 w-full flex items-center gap-3">
          <span className={classNames("h-5 w-full", { 'text-gray-400': !value })}>
            {value ? value : t(placeholder)}
          </span>
          <button className="h-5 w-5 rounded-full hover:bg-gray-50 hover:text-green-500">
            <IconBase icon="arrowdown" size={16} color={"currentColor"} />
          </button>
        </div>
        : (
          <div className="h-5 w-full flex items-center border-b border-gray-100 focus:border-blue-600">
            <input
              placeholder={t(placeholder)!}
              ref={inputRef}
              onBlur={onBlurChange}
              onChange={(e) => {
                onChangeKeyword(e.target.value)
                setActiveDropdown(true)
              }}
              className={`focus:outline-none bg-transparent focus:ring-2 focus:ring-transparent text-black text-md h-6 w-full hover:none`}
            />
            <button className="h-5 w-5 rounded-full hover:bg-gray-50 hover:text-green-500">
              <IconBase icon="arrowdown" size={16} color={"currentColor"} />
            </button>
          </div>
        )
    }
  </Dropdown>
})

interface ICustomerProps {
  onSelect?: (item: IBill) => void;
  keyword?: string;
  setKeyword?: (value: string) => void;
  setActiveSearch?: (value: boolean) => void;
}
const SelectAgency = observer(({ onSelect, keyword, setKeyword, setActiveSearch }: ICustomerProps) => {
  // const { data, onClear } = useCreateCompanyContext();
  const { data } = useCreateTransferWithdrawalMoneyContext();

  const [t, i18n, ready] = useTranslation('accountant', { keyPrefix: 'advance_refund_money' })
  let provider = useMemo(() => {
    // TODO: LIST AGENCY PROVIDER
    let result = new ListCompanylProvider();
    result.setFilter({
      sort: "-created_at",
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

  const onSelectItem = (item: any) => {
    onSelect && onSelect(item)
    setActiveSearch && setActiveSearch(false)
  }

  return (
    <div className="w-full h-[230px] bg-white shadow-lg shadow-cyan-500/50 border">
      <div className="w-full h-full flex-col flex space-x-1 ">
        <div id={"scrollableSelectAgencys"} className="z-20 w-full flex rounded-b flex-col overflow-y-auto"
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
              scrollableTarget="scrollableSelectAgencys"
            >
              {provider.data.map((item, index) =>
                <button
                  onClick={() => onSelectItem(item)}
                  key={index} className="text-ellipsis overflow-hidden items-center w-full flex flex-row py-2.5 px-3 hover:bg-gray-50 space-x-1.5 border-b border-gray-100">
                  <div className="flex flex-row items-center w-full gap-2">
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
                      <span className="text-gray-700">{item?.position}</span>
                    </div>
                  </div>
                </button>
              )}
            </InfiniteScroll>
          }
          {provider?.isFetchData &&
            <div className={classNames("w-full items-center justify-center flex ", { "h-[230px]": provider.data.length === 0 })}>
              <Spin />
            </div>
          }
          {!provider.isFetchData && provider.data?.length === 0 &&
            <div className={classNames("w-full items-center justify-center flex flex-col h-[230px] gap-1")}>
              <IconBase icon="profile-outline" size={48} color={Colors.gray[300]} />
              <span className="text-lmd text-gray-500">{t('there_are_no_proponent_yet')}</span>
            </div>
          }
        </div>
      </div >
    </div>

  );
})
