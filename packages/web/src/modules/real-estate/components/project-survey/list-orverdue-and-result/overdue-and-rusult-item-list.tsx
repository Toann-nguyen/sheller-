import { Dropdown } from "antd";
import classNames from "classnames";
import { ProjectSurveyModel, ProjectSurveyResultModel } from "core-model";
import { useManagementProjectSurveyContext } from "core-modules";
import { PROJECT_SURVEY_STATUS } from "core-server";
import { observer } from "mobx-react";
import moment from "moment";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { ButtonIcon } from "web-components";

interface IProps {
  item: ProjectSurveyModel;
}

export const OverdueAndResultItemList = observer(({ item }: IProps) => {
  const [t] = useTranslation("real_estate", { keyPrefix: "list" });
  const { setCreateOrUpdateTakeSurvey, itemUpdate, setItemUpdate } = useManagementProjectSurveyContext()
  const carryOutSurvey = (item) => {
    const newData = new ProjectSurveyResultModel()
    newData.project_id = item.project_id
    newData.survey_plan_id = item.id
    newData.code = item.code
    newData.survey_date = moment().format("YYYY-MM-DD")

    setItemUpdate({ ...item, ...newData })

    setCreateOrUpdateTakeSurvey(true)
  }

  const renderStatus = () => {
    if (item?.status === PROJECT_SURVEY_STATUS.OVER_DUE) {
      return <div className="px-2 h-6 rounded-full bg-red-100 flex flex-row items-center">
        <span className='text-lmd text-red-300'>{t('overdue')}</span>
      </div>
    }
    if (item?.status === PROJECT_SURVEY_STATUS.DUE_DATE) {
      return <div className="px-2 h-6 rounded-full bg-yellow-100 flex flex-none flex-row items-center">
        <span className='text-lmd text-yellow-400'>{t('coming_up')}</span>
      </div>
    }
    if (item?.status === PROJECT_SURVEY_STATUS.NEW) {
      return <div className="px-2 h-6 rounded-full bg-blue-50 flex flex-none flex-row items-center">
        <span className='text-lmd text-blue-600'>{t('new')}</span>
      </div>
    }
    if (item?.status === PROJECT_SURVEY_STATUS.SUCCESS) {
      return <div className="px-2 h-6 rounded-full bg-green-50 flex flex-row items-center">
        <span className='text-lmd text-green-500'>{t('success')}</span>
      </div>
    }
    if (item?.status === PROJECT_SURVEY_STATUS.REFUSE) {
      return <div className="px-2 h-6 rounded-full bg-red-100 flex flex-none flex-row items-center">
        <span className='text-lmd text-red-300'>{t('refuse')}</span>
      </div>
    }
    if (item?.status === PROJECT_SURVEY_STATUS.RENEW) {
      return <div className="px-2 h-6 rounded-full bg-blue-50 flex flex-none flex-row items-center">
        <span className='text-lmd text-blue-600'>{t('reschedule')}</span>
      </div>
    }
    if (item?.status === PROJECT_SURVEY_STATUS.OTHER) {
      return <div className="px-2 h-6 rounded-full bg-yellow-100 flex flex-none flex-row items-center">
        <span className='text-lmd text-yellow-400'>{t('other')}</span>
      </div>
    }
    if (item?.status === PROJECT_SURVEY_STATUS.INACCESSIBLE) {
      return <div className="px-2 h-6 rounded-full bg-purple-100 flex flex-none flex-row items-center">
        <span className='text-lmd text-purple-500'>{t('inaccessible')}</span>
      </div>
    }
    if (item?.status === PROJECT_SURVEY_STATUS.FAILURE) {
      return <div className="px-2 h-6 rounded-full bg-orange-50 flex flex-none flex-row items-center">
        <span className='text-lmd text-orange-300'>{t('failure')}</span>
      </div>
    }
    return undefined
  }

  const renderOverdue = () => {
    let numDays = moment(item.survey_expected_date).diff(moment(), 'days')
    if (numDays < 0) {
      return <span className={classNames({ "text-red-300": numDays < 0 })}>{String(numDays).replace('-', "")} {t("day").toLocaleLowerCase()}</span>
    }
    if (numDays >= 0) {
      return <span>{0} {t("day").toLocaleLowerCase()}</span>
    }
    return undefined
  }

  const renderDropdownAction = () => {
    let dataMenu = [
      {
        key: 1,
        label: t('perform'),
        style: { borderRadius: 0 },
        onClick: () => {
          carryOutSurvey(item)
        },
        defaultActionOf: [
          PROJECT_SURVEY_STATUS.NEW,
          PROJECT_SURVEY_STATUS.OVER_DUE,
          PROJECT_SURVEY_STATUS.DUE_DATE,
        ]
      },
      {
        key: 2,
        label: t('detail'),
        style: { borderRadius: 0 },
        onClick: () => {
          window.open(`/project_real_estate/project_survey/${item.id}`, '_blank')
        },
        defaultActionOf: [
          PROJECT_SURVEY_STATUS.SUCCESS,
          PROJECT_SURVEY_STATUS.REFUSE,
          PROJECT_SURVEY_STATUS.FAILURE,
          PROJECT_SURVEY_STATUS.INACCESSIBLE,
          PROJECT_SURVEY_STATUS.RENEW,
          PROJECT_SURVEY_STATUS.OTHER,
        ]
      },
      {
        key: 3,
        label: t('update'),
        style: { borderRadius: 0 },
        onClick: () => {

        },
        display: [
          PROJECT_SURVEY_STATUS.SUCCESS,
          PROJECT_SURVEY_STATUS.REFUSE,
          PROJECT_SURVEY_STATUS.FAILURE,
          PROJECT_SURVEY_STATUS.INACCESSIBLE,
          PROJECT_SURVEY_STATUS.RENEW,
          PROJECT_SURVEY_STATUS.OTHER,
          PROJECT_SURVEY_STATUS.NEW,
          PROJECT_SURVEY_STATUS.OVER_DUE,
          PROJECT_SURVEY_STATUS.DUE_DATE,
        ]
      },
      {
        key: 4,
        label: t('cancel'),
        style: { borderRadius: 0 },
        onClick: () => {

        },
        display: [
          PROJECT_SURVEY_STATUS.NEW,
          PROJECT_SURVEY_STATUS.OVER_DUE,
          PROJECT_SURVEY_STATUS.DUE_DATE,
        ]
      },

    ]

    let actionDefault = dataMenu.find(el => el.defaultActionOf?.includes(item?.status!))
    let dataMenuDefault = dataMenu.filter(el => el.display?.includes(item?.status!)) || []

    return <Dropdown
      menu={{
        items: dataMenuDefault,
        style: { paddingInline: 0, },
        // onClick
      }}
      overlayStyle={{ paddingInline: 0 }}
      trigger={['click']}
    >
      <div className="flex flex-row items-center space-x-1 cursor-pointer">
        {/* {actionDefault && */}
        <button
          onClick={(e) => {
            e.stopPropagation()
            actionDefault?.onClick()
            window.open(`/project_real_estate/project_survey/${item.id}`, '_blank')
          }
          }
          className="text-lmd text-blue-400">
          {actionDefault?.label || t('detail')}
        </button>
        {/* } */}
        <ButtonIcon
          icon="arrowdown"
          size="xs"
          color={Colors.blue[400]}
        />
      </div>
    </Dropdown >
  }


  return (<div className="flex w-full bg-white flex-row  flex-none items-center text-lmd text-gray-700 hover:shadow-md cursor-pointer hover:bg-gray-50">
    <div className="flex-none w-[10%] min-w-[107px] flex px-3 py-2">{renderStatus()}</div>
    <div className="flex-none w-[12%] min-w-[162px] px-3 py-2">{item?.code}</div>
    <div className="flex-none w-[10%] min-w-[81px] px-3 py-2">{renderOverdue()}</div>
    <div className="flex-none w-[10%] min-w-[108px] px-3 py-2">{item?.survey_expected_date ? moment(item?.survey_expected_date).format("DD/MM/YYYY") : ''}</div>
    <div className="flex-none w-[10%] min-w-[108px] px-3 py-2">{''}</div>
    <div className="w-full min-w-[242px] px-3 py-2 flex flex-col gap-0.5">
      <span className="font-medium line-clamp-2">{item?.project?.name}</span>
      <span className="line-clamp-2 text-lxs text-gray-500">{item?.project?.address ? `${item?.project?.address}, ${item?.project?.ward}, ${item?.project?.district}, ${item?.project?.province}` : ''}</span>
    </div>
    <div className="w-[10%] min-w-[162px] px-3 py-2 flex flex-col gap-1">
      {item?.survey_performer_infors && item?.survey_performer_infors?.length > 0 ?
        item?.survey_performer_infors?.map((performer, idx) => (
          <span key={idx}>{performer?.fullname}</span>
        )) : t('no_information')}
    </div>
    <div className="flex-none flex justify-end w-[120px] px-3 py-2 ">{renderDropdownAction()}</div>
  </div>)
})
