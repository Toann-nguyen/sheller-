import { StatusSortBill } from "core-assets";
import { ProjectSurveyModel } from "core-model";
import { ProjectSurveyContext, ProjectSurveyFilterType, ProjectSurveyProvider } from "core-modules";
import { PROJECT_SURVEY_SCREEN } from "core-server";
import { observer } from 'mobx-react';
import { useTranslation } from "react-i18next";
import { BaseList2 } from "src/based/containers/base-list-2";
import { ProjectSurveyFilterToobarCustom } from "src/modules/real-estate/components/project-survey/filter-toobar-custom";
import { ProjectSurveyingItemList } from "src/modules/real-estate/components/project-survey/project-surveying/project-surveying-item-list";
import { FilterDefaultProjectSurveying } from "src/modules/real-estate/containers/project-survey/project-surveying/filter-default-project-surveying";

interface IProps {
  tab: PROJECT_SURVEY_SCREEN;
}
export const ListProjectSurveying = observer(({ tab }: IProps) => {
  const [t] = useTranslation("real_estate", { keyPrefix: "list" });
  const dataSort = [
    {
      key: '-' + StatusSortBill.created_at,
      label: t('expected_new_to_old') || ''
    },
    {
      key: '+' + StatusSortBill.created_at,
      label: t('expected_old_to_new') || ''
    },
  ];

  return (
    <div className="w-full flex flex-col overflow-y-auto" style={{ minHeight: "100%" }}>
      <div className="w-full h-full">
        <ProjectSurveyProvider tab={tab}>
          <BaseList2<ProjectSurveyModel, ProjectSurveyFilterType>
            filter={<div></div>}
            filterDefault={<FilterDefaultProjectSurveying />}
            header={null}
            filterToobarCustom={<ProjectSurveyFilterToobarCustom />}
            renderItem={(item, index) => <ProjectSurveyingItemList item={item} />}
            context={ProjectSurveyContext}
            label={t('survey_plans').toLocaleLowerCase()}
            dataSort={dataSort}
          />
        </ProjectSurveyProvider>
      </div>
    </div>
  );
})
