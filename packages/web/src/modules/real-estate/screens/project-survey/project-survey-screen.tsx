import { Tabs } from "antd";
import classNames from "classnames";
import { ManagementProjectSurveyProvider, useManagementProjectSurveyContext } from "core-modules";
import { PROJECT_SURVEY_SCREEN } from "core-server";
import { observer } from 'mobx-react';
import { useTranslation } from "react-i18next";
import { ProjectSurveyHeader } from "src/modules/real-estate/components/project-survey/project-survey-header";
import { ListOverdueProjectSurvey } from "src/modules/real-estate/containers/project-survey/list-overdue-project-survey";
import { ListProjectSurveying } from "src/modules/real-estate/containers/project-survey/project-surveying/list-project-surveying";
interface IProps {
}

export const ProjectSurveyScreen = observer(() => {
  return <ManagementProjectSurveyProvider>
    <ProjectSurveyContainer />
  </ManagementProjectSurveyProvider>
})
export const ProjectSurveyContainer = observer(() => {
  const [t, i18n, ready] = useTranslation('real_estate', { keyPrefix: 'list' });
  const { tabActive, setTabActive } = useManagementProjectSurveyContext();
  const dataTab = [
    {
      id: PROJECT_SURVEY_SCREEN.DUE_SOON,
      name: t("coning_up_and_overdue"),
    },
    {
      id: PROJECT_SURVEY_SCREEN.RESULT,
      name: t("survey_result"),
    },
    {
      id: PROJECT_SURVEY_SCREEN.PROCESSING,
      name: t("projects_under_investigation"),
    },
    {
      id: PROJECT_SURVEY_SCREEN.CANCEL,
      name: t("projects_have_their_survey_schedules_canceled"),
    },
  ]

  const renderTab = (key) => {
    if (key == PROJECT_SURVEY_SCREEN.DUE_SOON) {
      return tabActive == key && <ListOverdueProjectSurvey tab={key} />
    }
    if (key === PROJECT_SURVEY_SCREEN.RESULT) {
      return tabActive == key && <ListOverdueProjectSurvey tab={key} />
    }
    if (key === PROJECT_SURVEY_SCREEN.PROCESSING) {
      return tabActive == key && <ListProjectSurveying tab={key} />
    }
    if (key === PROJECT_SURVEY_SCREEN.CANCEL) {
      return tabActive == key && <ListProjectSurveying tab={key} />
    }
    return undefined;
  }

  return (
    <div className="w-full h-full flex flex-col overflow-y-auto">
      <ProjectSurveyHeader />
      <div className="w-full h-full flex flex-col overflow-y-auto">
        <Tabs
          hideAdd
          tabBarStyle={{ marginBottom: 0, paddingInline: 0, paddingBottom: 0, height: 36 }}
          onChange={(index) => setTabActive(String(index) as PROJECT_SURVEY_SCREEN)}
          tabBarGutter={0}
          activeKey={String(tabActive)}
        >
          {dataTab.map((item, index) =>
            <Tabs.TabPane
              tab={
                <div className={classNames('flex flex-row items-center space-x-1 px-4 ', { "border-b-1 rounded border-blue-600": tabActive === item.id })}>
                  <span className={classNames('font-normal', { "text-blue-600": tabActive === item.id })}>{item.name}</span>
                </div>
              }
              key={String(item.id)}
            >
              <div className="flex flex-col h-full w-full">
                {renderTab(item.id)}
              </div>
            </Tabs.TabPane>
          )}
        </Tabs>
      </div>
    </div>
  );
})
