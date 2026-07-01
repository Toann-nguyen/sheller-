import { Dropdown, Spin, Tooltip } from "antd";
import classNames from "classnames";
import { dataRentalPurposeProject } from "core-assets";
import { ProjectRealEstateModel, ProjectSurveyModel } from "core-model";
import { ListProjectRealEstateProvider } from "core-modules";
import { PROJECT_REAL_ESTATE_STATUS } from "core-server";
import { debounce } from "lodash";
import { observer } from "mobx-react";
import moment from "moment";
import { useEffect, useMemo, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import InfiniteScroll from "react-infinite-scroll-component";
import { DropdownInformationSurvey } from "src/modules/real-estate/components/mining-approsal/common/dropdown-information-survey";
import { Colors } from "web-assets";
import { IconBase, ImageView } from "web-components";
interface IProps {
  onSelect?: (item: ProjectRealEstateModel) => void;
  isFirstSearch?: boolean;
  showButtonAdd?: boolean;
  value?: ProjectRealEstateModel;
  onBlur?: () => void;
  placeholder: string;
  context?: any;
  isDisabled?: boolean;
}

export const DropdownSelectProject = observer(({ onSelect, value, placeholder, isFirstSearch, isDisabled }: IProps) => {
  const [t, i18n, ready] = useTranslation('real_estate', { keyPrefix: 'detail' })
  const [isActiveDropdown, setActiveDropdown] = useState(false);
  const [lastServey, setLastServey] = useState<ProjectSurveyModel>();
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

  const convertLabelRentalPurposeProject = (rental_purpose: number[]) => {
    if (rental_purpose?.length > 0) {
      const selectedNames = dataRentalPurposeProject
        .filter(purpose => rental_purpose.includes(purpose.id))
        .map(purpose => t(purpose.label));

      return selectedNames?.join(', ')
    }
    return t('no_information')
  }

  const getThelastServey = (data: ProjectSurveyModel) => {
    setLastServey(data)
  }

  return <Dropdown
    dropdownRender={() =>
      <SelectProjectProperty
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
        (value ? <div className="w-full flex gap-3 text-lmd text-gray-700">
          <div className="w-[196px] h-[110px] flex-none">
            <ImageView src="/images/building.png" className="w-full h-full flex-none object-cover" />
          </div>
          <div className="w-full flex justify-between">
            <div className="flex flex-col gap-1">
              <div className="flex items-center gap-3">
                <span className="text-llg text-gray-900 font-medium">
                  ({value?.code}) {value?.name}
                </span>

              </div>
              <div className="flex gap-1">
                <IconBase icon="star-outline" size={16} color={"currentColor"} />
                <span className="line-clamp-1">{t("formality")}: {convertLabelRentalPurposeProject(value?.rental_purpose || [])}</span>
              </div>
              <div className="flex gap-1">
                <IconBase icon="profile-outline" size={16} color={"currentColor"} />
                <span className="line-clamp-1">{t("invester")}: {value?.investors?.[0]?.name}</span>
              </div>
              <div className="flex gap-1">
                <IconBase icon="location-outline" size={16} color={"currentColor"} />
                <span className="line-clamp-1">{t("address")}: {value?.address ? `${value?.address}, ${value?.ward}, ${value?.district}, ${value?.province}` : t("no_information_address")}</span>
              </div>
              <div className="flex items-center gap-4">
                <div className="flex gap-1 text-gray-500 items-center">
                  <Tooltip title={t("room_number")}>
                    <span>
                      <IconBase icon="bed" size={16} color={"currentColor"} />
                    </span>
                  </Tooltip>
                  <span className="line-clamp-1">{t("no_information")}</span>
                </div>
                <div className="flex gap-1 text-gray-500">
                  <span className="flex-none">{t("final_survey")}:</span>
                  <span className="line-clamp-1">{lastServey?.id ? moment(lastServey?.created_at).format("DD/MM/YYYY") : t("no_information")}</span>
                  <DropdownInformationSurvey getThelastServey={getThelastServey} project_id={value?.id} />
                </div>
              </div>
            </div>
            {!isDisabled && <button className="w-7 h-7 flex items-center justify-center flex-none text-gray-500 hover:text-green-500 hover:bg-gray-100 rounded-full">
              <IconBase size={16} icon="reload1-outline" color="currentColor" />
            </button>}
          </div>
        </div> :
          <div className="flex items-center justify-center cursor-pointer w-[360px] h-[56px] flex-none border border-dashed border-gray-200 gap-2 text-gray-500">
            <IconBase icon="profile-outline" size={20} color="currentColor" />
            <span>{t('select_project')}</span>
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
  onSelect?: (item: ProjectRealEstateModel) => void;
  keyword?: string;
  isCreate?: boolean;
}
const SelectProjectProperty = observer(({ onSelect, keyword, isCreate }: ICustomerProps) => {
  const [t, i18n, ready] = useTranslation('real_estate', { keyPrefix: 'detail' })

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

  const onSelectItem = (item: any) => {
    onSelect && onSelect(item)
  }

  return (
    <div className="min-w-[450px] w-full overflow-hidden h-[256px] bg-white shadow-lg shadow-cyan-500/50 border">
      <div className="w-full h-full flex-col flex space-x-1 ">
        <div id={"scrollableSelectPropProject"} className="z-20 w-full flex rounded-b flex-col overflow-y-auto"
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
              scrollableTarget="scrollableSelectPropProject"
            >
              {provider.data.map((item, index) =>
                <button
                  onClick={() => onSelectItem(item)}
                  key={index} className="h-[64px] text-ellipsis overflow-hidden items-center w-full flex py-2.5 px-3 hover:bg-gray-50 space-x-1.5 border-b border-gray-100 text-lmd">
                  <div className="flex flex-col gap-1 items-start w-full ">
                    <span className='text-llg font-medium line-clamp-1 text-start text-gray-900'>
                      {`(${item?.code}) ${item?.name}`}
                    </span>
                    <div className="flex items-center gap-1 text-gray-500">
                      <span className="line-clamp-1 text-start">{`${item?.address}, ${item?.ward}, ${item?.district}, ${item?.province}`}</span>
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
