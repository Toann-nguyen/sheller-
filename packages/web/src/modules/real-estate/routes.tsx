import { observer } from "mobx-react";
import { useEffect } from "react";
import { Route, Routes, useLocation, useNavigate } from "react-router-dom";
import { ApprovalMiningScreen } from "src/modules/real-estate/screens/approval-mining/approval-mining-screen";
import { ApprovalProjectScreen } from "src/modules/real-estate/screens/approval-project/approval-project-screen";
import { PropsMarketScreen } from "src/modules/real-estate/screens/market/props-market-screen";
import { PropsMiningApprosalScreen } from "src/modules/real-estate/screens/mining-approsal/mining-approsal-screen";
import { ProjectRealEstateDetailScreen } from "src/modules/real-estate/screens/project-real-estate/project-detail-screen";
import { ProjectRealEstateScreen } from "src/modules/real-estate/screens/project-real-estate/project-screen";
import { PropertiesScreen } from "src/modules/real-estate/screens/properties/properties-screen";
import { ProjectSurveyDetailScreen } from "./screens/project-survey/project-survey-detail-screen";
import { ProjectSurveyScreen } from "./screens/project-survey/project-survey-screen";

interface IProps {

}
export const RealEstateRoute = observer(({ }: IProps) => {
  const navigator = useNavigate();
  const location = useLocation();
  useEffect(() => {
    if (location.pathname.split('/').length === 2)
      navigator('/project_real_estate/project')
  }, [location])
  return (
    <Routes>
      <Route path='project/*'>
        <Route index element={<ProjectRealEstateScreen />} />
        <Route path=":id" element={<ProjectRealEstateDetailScreen />} />
      </Route>
      <Route path='approval_project/*'>
        <Route index element={<ApprovalProjectScreen />} />
      </Route>
      <Route path='properties/*'>
        <Route index element={<PropertiesScreen />} />
      </Route>
      <Route path='project_survey/*'>
        <Route index element={<ProjectSurveyScreen />} />
        <Route path=":id" element={<ProjectSurveyDetailScreen />} />
      </Route>
      <Route path='mining_proposal/*'>
        <Route index element={<PropsMiningApprosalScreen />} />
      </Route>
      <Route path='approve_mining/*'>
        <Route index element={<ApprovalMiningScreen />} />
      </Route>
      <Route path='market/*'>
        <Route index element={<PropsMarketScreen />} />
      </Route>

    </Routes>
  );
});
