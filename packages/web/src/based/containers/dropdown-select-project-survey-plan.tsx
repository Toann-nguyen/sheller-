import { Dropdown, Spin } from "antd";
import classNames from "classnames";
import { ProjectSurveyModel } from "core-model";
import { ListProjectSurveyPlanProvider } from "core-modules";
import { debounce } from "lodash";
import { observer } from "mobx-react";
import moment from "moment";
import { useEffect, useMemo, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import InfiniteScroll from "react-infinite-scroll-component";
import { data } from "src/modules/dashboard/containers/dashboard/data";
import { Colors } from "web-assets";
import { IconBase } from "web-components";
interface IProps {
  onSelect?: (item: ProjectSurveyModel) => void;
  isFirstSearch?: boolean;
  showButtonAdd?: boolean;
  value?: ProjectSurveyModel;
  onBlur?: () => void;
  placeholder: string;
  context?: any;
  isDisabled?: boolean;
}

export const DropdownSelectProjectSurveyPlan = observer(({ onSelect, value, placeholder, isFirstSearch, isDisabled }: IProps) => {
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
      <SelectProjectSurveyPlan
        onSelect={(item) => {
          onSelect && onSelect(item)
          setActiveDropdown(false)
        }}
        keyword={keyword}
      />
    }
    overlayClassName="max-w-[450px] overflow-hidden"
    open={isActiveDropdown}
    placement='bottom'
    trigger={['click']}
    arrow={{ pointAtCenter: true }}
    onOpenChange={(value) => {
      !isDisabled && setActiveDropdown(value)
    }}
  >
    {
      !isActiveDropdown ?
        (value ? 
        <div className="w-[304px] px-1.5 flex items-center gap-3 text-lmd text-gray-700  bg-gray-50 rounded-sm">
          <div className="w-full h-[64px] flex flex-col px-1.5 py-2.5 gap-1">
            <span>{t('plan')}: <span className="text-llg text-gray-900 font-medium">{value?.code || t('no_information')}</span></span>
            <span>{t('expected_implementation')}: {value?.survey_expected_date ? moment(value?.survey_expected_date).format("DD/MM/YYYY") : t('no_information')}</span>
          </div>
          <button className="h-7 w-7 flex-none flex items-center justify-center hover:text-green-500 hover:bg-gray-200 rounded-full">
            <IconBase icon="reload1-outline" size={16} color={"currentColor"} />
          </button>
        </div> :
          <div className="flex items-center justify-center cursor-pointer w-[304px] h-[56px] flex-none border border-dashed border-gray-200 gap-2 text-gray-500">
            <IconBase icon="estateplanning-outline" size={20} color="currentColor" />
            <span>{t('select_plan')}</span>
          </div>
        )
        :
        <div className="min-w-[450px] w-[90%] h-[22px] flex items-center border-b border-blue-300">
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
  onSelect?: (item: ProjectSurveyModel) => void;
  keyword?: string;
  isCreate?: boolean;
}
const SelectProjectSurveyPlan = observer(({ onSelect, keyword, isCreate }: ICustomerProps) => {
  const [t, i18n, ready] = useTranslation('real_estate', { keyPrefix: 'detail' })

  let provider = useMemo(() => {
    let result = new ListProjectSurveyPlanProvider();
    result.setFilter({
      include: "project",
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
  }

  const isOverDue = (date?: string) => {
    if (!data) return true;
    return moment(date).isBefore(moment());
  }

  return (
    <div className="min-w-[450px] w-full overflow-hidden h-[256px] bg-white shadow-lg shadow-cyan-500/50 border">
      <div className="w-full h-full flex-col flex space-x-1 ">
        <div id={"scrollableSelectProjectSurveyPlan"} className="z-20 w-full flex rounded-b flex-col overflow-y-auto"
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
              scrollableTarget="scrollableSelectProjectSurveyPlan"
            >
              {provider.data.map((item: ProjectSurveyModel, index) =>
                <button
                  onClick={() => onSelectItem(item)}
                  key={index} className="h-[72px] text-ellipsis overflow-hidden items-start w-full flex py-2.5 px-3 hover:bg-gray-50 border-b border-gray-100 text-lmd">
                  <div className="w-[190px] flex-none flex flex-col gap-1">
                    <span className="text-gray-900 text-lmd text-start font-medium">{item.code}</span>
                    <div className={classNames("flex items-center gap-1",
                      { "text-red-300": isOverDue(item?.survey_expected_date) },
                      { "text-gray-500": !isOverDue(item?.survey_expected_date) }
                    )}>
                      <IconBase icon="detail-3" size={16} color="currentColor" />
                      {item?.survey_expected_date ? <span className="flex-none">{t('expected')}: {moment(item?.survey_expected_date).format("DD/MM/YYYY")}</span> : t('no_information')}
                    </div>
                  </div>
                  <div className="w-full flex flex-col gap-1">
                    <span className="text-lmd text-start uppercase font-medium line-clamp-1">{item?.project?.name}</span>
                    <span className="text-gray-500 line-clamp-2 text-start">
                      {item?.address ? <span>{`${item?.address}, ${item?.ward}, ${item?.district}, ${item?.province}`}</span> : t('no_information_address')}
                    </span>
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
