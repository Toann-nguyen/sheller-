import classNames from "classnames";
import { observer } from "mobx-react";
import { CharacteristicProjectComponent } from "src/modules/real-estate/components/project-real-estate/project-detail/characteristic-project";
import { ContactHistoryProjectComponent } from "src/modules/real-estate/components/project-real-estate/project-detail/contact-history-project";
import { DetailInformationProjectComponent } from "src/modules/real-estate/components/project-real-estate/project-detail/detail-information-project";
import { FeatureProjectComponent } from "src/modules/real-estate/components/project-real-estate/project-detail/feature-project";
import { GeneralInformationProjectComponent } from "src/modules/real-estate/components/project-real-estate/project-detail/general-information-project";
import { LimitationProjectComponent } from "src/modules/real-estate/components/project-real-estate/project-detail/limitation-project";
import { LocationProjectComponent } from "src/modules/real-estate/components/project-real-estate/project-detail/location-project";
import { MiningApprovalProjectComponent } from "src/modules/real-estate/components/project-real-estate/project-detail/mining-approval-project";
import { MiningResultsProjectComponent } from "src/modules/real-estate/components/project-real-estate/project-detail/mining-results-project";
import { ServiceProjectComponent } from "src/modules/real-estate/components/project-real-estate/project-detail/service-project";
import { SurveyHistoryProjectComponent } from "src/modules/real-estate/components/project-real-estate/project-detail/survey-history-project";

export const ProjectRealEstateDetailScreen = observer(() => {
  return (
    <div className={classNames("w-full h-full flex flex-col gap-1.5 overflow-y-auto scroll-smooth")}>
      <GeneralInformationProjectComponent />
      <CharacteristicProjectComponent />
      <FeatureProjectComponent />
      <LimitationProjectComponent />
      <ServiceProjectComponent />
      <LocationProjectComponent />
      <DetailInformationProjectComponent />
      <ContactHistoryProjectComponent />
      <MiningApprovalProjectComponent />
      <MiningResultsProjectComponent />
      <SurveyHistoryProjectComponent />
    </div>
  )

})
