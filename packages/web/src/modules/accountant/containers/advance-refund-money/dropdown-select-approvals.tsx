import { Dropdown, Spin } from "antd";
import classNames from "classnames";
import { ROLE } from "core-assets";
import { getColorFromId } from "core-common";
import { IUser } from "core-model";
import { ListStaffProvider } from "core-modules";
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
  data?: any;
  isFirstSearch?: boolean;
  showButtonAdd?: boolean;
  value?: any;
  placeholder: string;
  context?: any;
  exclude_ids?: number[]
}

export const DropdownSelectApprovals = observer(({ onSelect, value, placeholder, context, data, exclude_ids }: IProps) => {
  const [t, i18n, ready] = useTranslation('accountant', { keyPrefix: 'advance_refund_money' })
  const [isActiveDropdown, setActiveDropdown] = useState(false);
  const [isActiveSearch, setActiveSearch] = useState(false);
  const inputRef = useRef<any>();
  const [keyword, setKeyword] = useState("");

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
  }, [isActiveDropdown]);
  return <Dropdown
    dropdownRender={() =>
      <SelectApprovals
        onSelect={(item) => {
          onSelect && onSelect(item)
          setActiveDropdown(false)
          setActiveSearch(false)
        }}
        keyword={keyword}
        exclude_ids={exclude_ids}
      />
    }
    open={isActiveDropdown}
    placement='bottom'
    trigger={['click']}
    arrow={{ pointAtCenter: true }}
    onOpenChange={(value) => {
      setActiveDropdown(value)
      setActiveSearch(value)
    }}
  // onClick={(e) => {
  //     e.stopPropagation()

  //     setActiveDropdown(true);
  // }}
  >
    {
      !isActiveDropdown ? <div
        className="flex items-center gap-0.5 cursor-pointer"
      >
        <button className="text-blue-400 h-5 w-5 hover:bg-gray-50 cursor-pointer rounded-full flex items-center justify-center">
          <IconBase icon="add-outline" size={12} color={"currentColor"} />
        </button>
        <span className="text-md text-blue-400">{t('add')}</span>
      </div>
        : (
          isActiveSearch ?
            <div className=" w-[calc(100%-150px)] flex flex-col gap-0.5">
              <div className={classNames("w-full flex items-center border-b border-gray-100 focus:border-blue-600")}>
                <input
                  ref={inputRef}

                  onBlur={onBlurChange}
                  onChange={(e) => {
                    onChangeKeyword(e.target.value)
                    setActiveDropdown(true)
                  }}
                  className="outline-none w-full "
                  placeholder={(placeholder)!} />
                <IconBase icon="arrowdown" size={16} color={Colors.gray[500]}
                />
              </div>
            </div>
            : <div className="h-5 w-[calc(100%-150px)] flex items-center border-b border-gray-100 focus:border-blue-600">
              <input
                placeholder={(placeholder)!}
                ref={inputRef}
                onBlur={onBlurChange}
                onChange={(e) => {
                  onChangeKeyword(e.target.value)
                  setActiveDropdown(true)
                }}
                className={`focus:outline-none bg-transparent focus:ring-2 focus:ring-transparent text-black text-md h-6 w-full hover:none`}
              />
              <IconBase icon="arrowdown" size={16} color={Colors.gray[500]} />
            </div>
        )
    }
    {/* {
      data?.approvals?.length === 0 ?
        <div className=" w-[calc(100%-150px)] flex flex-col gap-0.5">
          <div className={classNames("w-full flex items-center border-b border-gray-100 focus:border-blue-600")}>
            <input
              ref={inputRef}

              onBlur={onBlurChange}
              onChange={(e) => {
                onChangeKeyword(e.target.value)
                setActiveDropdown(true)
              }}
              className="outline-none w-full "
              placeholder={t(placeholder)!} />
            <IconBase icon="arrowdown" size={16} color={Colors.gray[500]}
            />
          </div>
          {data?.err_approval_user && <span className="text-red-300 text-lxs">{t(data?.err_approval_user)}</span>}
        </div>
        :
        (isActiveSearch ?
          <div className="h-5 w-[calc(100%-150px)] flex items-center border-b border-gray-100 focus:border-blue-600">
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
            <IconBase icon="arrowdown" size={16} color={Colors.gray[500]} />
          </div>
          :
          <div
            className="flex items-center gap-0.5 cursor-pointer"
          >
            <button className="text-blue-400 h-5 w-5 hover:bg-gray-50 cursor-pointer rounded-full flex items-center justify-center">
              <IconBase icon="add-outline" size={12} color={"currentColor"} />
            </button>
            <span className="text-md text-blue-400">{t('add')}</span>
          </div>)
    } */}

  </Dropdown>
})

interface ICustomerProps {
  onSelect?: (item: IBill) => void;
  keyword?: string;
  exclude_ids?: number[]
}
const SelectApprovals = observer(({ onSelect, keyword, exclude_ids }: ICustomerProps) => {

  const [t, i18n, ready] = useTranslation('accountant', { keyPrefix: 'advance_refund_money' })
  let role_ids =
    [
      ROLE.ROLE_TYPE_ADMIN,
      ROLE.ROLE_TYPE_OWS_SALE_MANAGER,
      ROLE.ROLE_TYPE_OWS_ACCOUNTANT,
    ].join(",")


  let provider = useMemo(() => {
    let result = new ListStaffProvider();
    result.setFilter({
      sort: "-created_at",
      role_ids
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
      role_ids,
      query: keyword
    })
    provider?.refreshData();
  }, [keyword])

  const onSelectItem = (item: any) => {
    onSelect && onSelect(item)
  }

  return (
    <div className="w-full h-[230px] bg-white shadow-lg shadow-cyan-500/50 border">
      <div className="w-full h-full flex-col flex space-x-1 ">
        <div id={"scrollableSelectApprovalss"} className="z-20 w-full flex rounded-b flex-col overflow-y-auto"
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
              scrollableTarget="scrollableSelectApprovalss"
            >
              {provider.data.filter(el => !exclude_ids?.includes(el.id))?.map((item, index) =>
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
