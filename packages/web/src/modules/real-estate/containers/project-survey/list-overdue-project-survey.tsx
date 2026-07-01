import { StatusSortBill } from "core-assets";
import { ProjectSurveyModel } from "core-model";
import { ProjectSurveyContext, ProjectSurveyFilterType, ProjectSurveyProvider } from "core-modules";
import { PROJECT_SURVEY_SCREEN } from "core-server";
import { observer } from 'mobx-react';
import { useTranslation } from "react-i18next";
import { BaseList2 } from "src/based/containers/base-list-2";
import { OverdueAndResultHeaderList } from "src/modules/real-estate/components/project-survey/list-orverdue-and-result/overdue-and-result-header-list";
import { OverdueAndResultItemList } from "src/modules/real-estate/components/project-survey/list-orverdue-and-result/overdue-and-rusult-item-list";
import { FilterDefaultProjectSurvey } from "src/modules/real-estate/containers/project-survey/filter-default-project-survey";

interface IProps {
  tab: PROJECT_SURVEY_SCREEN;
}
export const ListOverdueProjectSurvey = observer(({ tab }: IProps) => {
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
    <ProjectSurveyProvider tab={tab}>
      <BaseList2<ProjectSurveyModel, ProjectSurveyFilterType>
        filter={<div></div>}
        filterDefault={<FilterDefaultProjectSurvey tab={tab}/>}
        header={null}
        renderTitle={<OverdueAndResultHeaderList />}
        renderItem={(item, index) => <OverdueAndResultItemList item={item} />}
        context={ProjectSurveyContext}
        label={t('survey_plans').toLocaleLowerCase()}
        dataSort={dataSort}
      />
    </ProjectSurveyProvider>
  );
})
