import { CreateProjectSurveyProvider, CreateProjectSurveyResultProvider, useManagementProjectSurveyContext } from "core-modules";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { CreateProjectSurveyPlanContainer } from "src/modules/real-estate/containers/project-survey/create-project-survey-plan/create-project-survey-plan-container";
import { ButtonAdd, CollapseExtend, IconBase } from "web-components";
import { CreateTakeProjectSurveyContainer } from "../../containers/project-survey/create-take-project-survey/create-take-project-survey-container";

export const ProjectSurveyHeader = observer(() => {
  const [t, i18n, ready] = useTranslation('real_estate', { keyPrefix: 'list' });
  const { filter, tabActive, isCreateOrUpdate, setCreateOrUpdate, isCreateOrUpdateTakeSurvey, setCreateOrUpdateTakeSurvey, activeOpenScreen, setActiveOpenScreen } = useManagementProjectSurveyContext();


  return (
    <div className="flex flex-col w-full">
      {(!isCreateOrUpdate && !isCreateOrUpdateTakeSurvey) && <div className="w-full h-12 flex flex-row flex-none items-center justify-between px-3 border-b">
        <span className="text-lg font-medium">{t("survey")}</span>
        <div className="flex flex-row space-x-2 items-center">
          <ButtonAdd
            menus={[
              {
                key: '1',
                label: t('add_plan'),
                icon: <IconBase icon="add-outline" size={16} color="currentColor" />,
                onClick: (e) => {
                  setCreateOrUpdate(true)
                },
                className: 'w-[170px]'
              },
              {
                key: '2',
                label: t('carry_out_surveys'),
                icon: <IconBase icon="survey-outline" size={16} color="currentColor" />,
                onClick: (e) => {
                  setCreateOrUpdateTakeSurvey(true)
                },
                className: 'w-[170px]'
              },

            ]}
            onClick={() => {
              setCreateOrUpdate(true)
            }}
            label={t("add_plan")!} template="ActionBlueOutline"
            iconLeft="add-outline" size="xs"
            className="rounded-sm"
          />
        </div>
      </div>}
      <CollapseExtend isOpen={!!isCreateOrUpdate}>
        <CreateProjectSurveyProvider>
          <CreateProjectSurveyPlanContainer />
        </CreateProjectSurveyProvider>
      </CollapseExtend>
      <CollapseExtend isOpen={!!isCreateOrUpdateTakeSurvey}>
        <CreateProjectSurveyResultProvider>
          <CreateTakeProjectSurveyContainer />
        </CreateProjectSurveyResultProvider>
      </CollapseExtend>
    </div>
  );
})
