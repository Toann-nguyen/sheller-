import classNames from "classnames";
import { ProjectSurveyContext, ProjectSurveyContextType } from "core-modules";
import { PROJECT_SURVEY_SCREEN, PROJECT_SURVEY_STATUS } from "core-server";
import { observer } from "mobx-react";
import { useContext } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { ButtonBase, CollapseExtend, IconBase } from "web-components";

interface IProps {
  tab: PROJECT_SURVEY_SCREEN
}

export const FilterDefaultProjectSurvey = observer(({ tab }: IProps) => {
  const [t] = useTranslation("real_estate", { keyPrefix: "list" });
  const { filter, onRefresh, setFilter, isShowFilter, setShowFilter } = useContext(ProjectSurveyContext) as ProjectSurveyContextType;

  const dataFilter = [
    {
      id: PROJECT_SURVEY_STATUS.DUE_DATE,
      label: t('coming_up'),
      color: Colors.yellow[100],
      colorText: Colors.yellow[400],
      tab: PROJECT_SURVEY_SCREEN.DUE_SOON
    },
    {
      id: PROJECT_SURVEY_STATUS.OVER_DUE,
      label: t('overdue'),
      color: Colors.red[100],
      colorText: Colors.red[300],
      tab: PROJECT_SURVEY_SCREEN.DUE_SOON
    },
    {
      id: PROJECT_SURVEY_STATUS.SUCCESS,
      label: t('success'),
      color: Colors.green[50],
      colorText: Colors.green[500],
      tab: PROJECT_SURVEY_SCREEN.RESULT
    },
    {
      id: PROJECT_SURVEY_STATUS.INACCESSIBLE,
      label: t('inaccessible'),
      color: Colors.purple[100],
      colorText: Colors.purple[500],
      tab: PROJECT_SURVEY_SCREEN.RESULT
    },
    {
      id: PROJECT_SURVEY_STATUS.REFUSE,
      label: t('refuse'),
      color: Colors.purple[100],
      colorText: Colors.purple[500],
      tab: PROJECT_SURVEY_SCREEN.RESULT
    },
    {
      id: PROJECT_SURVEY_STATUS.FAILURE,
      label: t('failure'),
      color: Colors.orange[50],
      colorText: Colors.orange[300],
      tab: PROJECT_SURVEY_SCREEN.RESULT
    },
    {
      id: PROJECT_SURVEY_STATUS.RENEW,
      label: t('reschedule'),
      color: Colors.blue[50],
      colorText: Colors.blue[600],
      tab: PROJECT_SURVEY_SCREEN.RESULT
    },
    {
      id: PROJECT_SURVEY_STATUS.OTHER,
      label: t('other'),
      color: Colors.yellow[50],
      colorText: Colors.yellow[400],
      tab: PROJECT_SURVEY_SCREEN.RESULT
    },
  ];

  const dataFilterAdvanceForTabResult = [
    {
      id: 1,
      label: t('on_time'),
      color: Colors.blue[50],
      colorText: Colors.blue[600]
    },
    {
      id: 2,
      label: t('overdue'),
      color: Colors.blue[50],
      colorText: Colors.blue[600]
    }
  ]

  const onSelectStatus = (key) => {
    if (filter?.status?.includes(key)) {
      filter.status = filter?.status.filter(x => x !== key);
    } else {
      filter.status = [...filter?.status || [], key];
    }
    onRefresh();
  };

  const onTriggerFilter = () => {
    onRefresh()
  }

  const onUnSortFilter = () => {
    filter.status = []
    onRefresh()
    setShowFilter(false)
  }

  return (
    <div className='flex flex-col w-full h-auto px-3 border-t-[1px] border-gray-100 pt-[10px] text-lmd'>
      <div className='flex flex-row items-center mb-2'>
        <IconBase icon='diamond-outline' size={12} color={Colors.gray[500]} />
        <span className='text-lmd text-gray-500 ml-[2px] mr-3'>{t('status')}:</span>
        <div className='flex flex-row items-center space-x-2'>
          {dataFilter?.filter(it => it.tab === tab)?.map((item, index) => {
            const isSelected = filter?.status?.includes(item.id);

            return (
              <button
                key={index}
                className={classNames(
                  'flex items-center justify-center py-1 px-[10px] rounded-full',
                  { 'bg-gray-100': !isSelected }
                )}
                style={isSelected ? { backgroundColor: item.color, color: item.colorText } : undefined}
                onClick={() => onSelectStatus(item.id)}
              >
                <span
                  className={classNames(
                    'text-lmd',
                    { 'text-gray-500': !isSelected },
                    { 'text-blue-600': !isSelected }
                  )}
                  style={isSelected ? { color: item.colorText } : undefined}
                >
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>
      <CollapseExtend isOpen={isShowFilter}>
        <>
      
          <div className='border-gray-100 border-t flex flex-row p-2 justify-end space-x-2'>
            <ButtonBase
              label={t('cancel') || ''}
              size='xs'
              onClick={() => onUnSortFilter()}
              template='ActionBase'
              className="rounded-sm"
            />
            <ButtonBase
              label={t("apply") || ""}
              size='xs'
              onClick={() => onTriggerFilter()}
              template={"ActionBlue"}
              iconLeft='complete'
              className="rounded-sm"
            />
          </div>
        </>
      </CollapseExtend>
    </div>
  );
});
