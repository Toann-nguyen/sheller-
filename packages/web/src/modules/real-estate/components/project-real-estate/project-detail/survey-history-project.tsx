import { Spin } from "antd";
import { ProjectSurveyModel } from "core-model";
import { PROJECT_SURVEY_SCREEN, PROJECT_SURVEY_STATUS, RealEstateAPI } from "core-server";
import { observer } from "mobx-react";
import moment from "moment";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { LabelItemProjectDetail } from "src/modules/real-estate/components/project-real-estate/project-detail/label-item-project-detail";

interface IProps {
  project_id?: number
}

export const SurveyHistoryProjectComponent = observer(({ project_id }: IProps) => {
  const [t] = useTranslation('real_estate', { keyPrefix: 'detail' });
  const [data, setData] = useState<ProjectSurveyModel[]>([])
  const [isFetching, setIsFetching] = useState(false)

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
        }
        setIsFetching(false)
      } catch (error) {
        console.log(error)
        setIsFetching(false)
      }
    }
    fetchedData(project_id)

  }, [project_id])

  return <div className="w-full text-lmd text-gray-700">
    <LabelItemProjectDetail
      icon={"survey-outline"}
      label={'survey_history'}
    />
    <div className="w-full h-9 font-medium flex items-center border-b border-gray-100">
      <div className="flex min-w-[95px] w-[10%] flex-none px-3">{t('time')}</div>
      <div className="flex min-w-[160px] w-[25%] flex-none px-3">{t('code_plan')}</div>
      <div className="flex min-w-[220px] w-full px-3">{t('implementer')}</div>
      <div className="flex min-w-[160px] w-[25%] flex-none px-3 ">{t('status')}</div>
    </div>

    <div className="flex flex-col w-full overflow-y-auto h-[300px]">
      {
        !isFetching && data.length > 0 && data?.map((el, index) => {
          return <div key={index} className="w-full h-[52px] flex items-center border-b border-gray-100">
            <div className="flex min-w-[95px] w-[10%] flex-none px-3">{moment(el.created_at)?.format("DD/MM/YYYY")}</div>
            <div className="flex min-w-[160px] w-[25%] flex-none px-3">{el.code}</div>
            <div className="flex min-w-[220px] w-full px-3 line-clamp-1">{el.created_by_name}</div>
            <div className="flex min-w-[160px] w-[25%] flex-none px-3 ">
              {dataFilter.find((item) => item.id == el?.status)?.label}
            </div>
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
  </div>
})



