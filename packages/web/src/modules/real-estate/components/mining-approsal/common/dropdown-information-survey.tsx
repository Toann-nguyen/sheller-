import { Dropdown, Spin } from "antd";
import { ProjectSurveyModel } from "core-model";
import { PROJECT_SURVEY_SCREEN, PROJECT_SURVEY_STATUS, RealEstateAPI } from "core-server";
import { observer } from "mobx-react";
import moment from "moment";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { IconBase } from "web-components";

interface Iprops {
  project_id?: number
  getThelastServey?: (data: ProjectSurveyModel) => void
}

export const DropdownInformationSurvey = observer(({ project_id, getThelastServey }: Iprops) => {
  const [t] = useTranslation("real_estate", { keyPrefix: "list" });
  const [data, setData] = useState<ProjectSurveyModel[]>([])
  const [isFetching, setIsFetching] = useState(false)

  useEffect(() => {
    const fetchedData = async (project_id) => {
      if (!project_id) {
        return
      }
      try {
        let params = {
          page_size: 1000,
          project_id: project_id,
          sort: "-created_at",
          screen: PROJECT_SURVEY_SCREEN.RESULT
        }
        setIsFetching(true)
        const res = await RealEstateAPI.getListProjectSurveyResult(params)
        if (res.Status) {
          setData(res?.Data?.data)
          getThelastServey && getThelastServey(res?.Data?.data[0])
        }
        setIsFetching(false)
      } catch (error) {
        console.log(error)
        setIsFetching(false)
      }
    }
    fetchedData(project_id)

  }, [project_id])

  return <>
    <Dropdown
      trigger={['hover']}
      overlay={<ContentDropDown data={data} isFetching={isFetching} />}
      placement="bottomRight"
    >
      <button className="flex items-center justify-center hover:text-blue-300 ">
        <IconBase icon="infor-outline" size={16} color={"currentColor"} />
      </button>
    </Dropdown >
  </>
})


interface IpropsServey {
  data: ProjectSurveyModel[]
  isFetching: boolean
}

const ContentDropDown = observer(({ data, isFetching }: IpropsServey) => {
  const [t] = useTranslation("real_estate", { keyPrefix: "list" });

  const dataFilter = [
    {
      id: PROJECT_SURVEY_STATUS.DUE_DATE,
      label: t('coming_up'),
    },
    {
      id: PROJECT_SURVEY_STATUS.OVER_DUE,
      label: t('overdue'),
    },
    {
      id: PROJECT_SURVEY_STATUS.SUCCESS,
      label: t('success'),
    },
    {
      id: PROJECT_SURVEY_STATUS.INACCESSIBLE,
      label: t('inaccessible'),
    },
    {
      id: PROJECT_SURVEY_STATUS.REFUSE,
      label: t('refuse'),
    },
    {
      id: PROJECT_SURVEY_STATUS.FAILURE,
      label: t('failure'),
    },
    {
      id: PROJECT_SURVEY_STATUS.RENEW,
      label: t('reschedule'),
    },
    {
      id: PROJECT_SURVEY_STATUS.OTHER,
      label: t('other'),
    },
  ];


  return <div className="flex flex-col overflow-y-auto py-1.5 px-3 min-h-[90px] w-[307px] border-x border-b shadow-[0_4px_16px_0px_#00000026] text-gray-700 text-lmd bg-white rounded cursor-pointer">
    <div className="h-[84px] flex flex-col gap-1.5 border-b border-gray-100">
      {
        !isFetching && data.length > 0 && data?.map((item, index) => {
          return <div key={index} className="flex items-center gap-1.5">
            <span className="font-medium pt-3">{moment(item.created_at).format("DD/MM/YYYY")} - {dataFilter.find(x => x.id === item.status)?.label}</span>
            <span className="text-gray-500">{t('perform')}: {item.survey_performer_infors?.[0].fullname}</span>
            <span className="text-gray-500">{t('support')}: {item.survey_support_infors?.[0].fullname}</span>
          </div>
        })
      }
      {
        !isFetching && data.length === 0 &&
        <div className="flex items-center justify-center h-full">
          <span className="text-gray-500">{t('no_information')}</span>
        </div>
      }
      {
        isFetching &&
        <div className="flex items-center justify-center h-full">
          <Spin />
        </div>
      }
    </div>
  </div >
})
