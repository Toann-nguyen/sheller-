import classNames from "classnames";
import { observer } from "mobx-react";
import { useRef } from "react";
import { useTranslation } from "react-i18next";
import { CharacteristicProjectComponent } from "src/modules/real-estate/components/project-real-estate/project-detail/characteristic-project";
import { ContactHistoryProjectComponent } from "src/modules/real-estate/components/project-real-estate/project-detail/contact-history-project";
import { DetailInformationProjectComponent } from "src/modules/real-estate/components/project-real-estate/project-detail/detail-information-project";
import { FeatureProjectComponent } from "src/modules/real-estate/components/project-real-estate/project-detail/feature-project";
import { LimitationProjectComponent } from "src/modules/real-estate/components/project-real-estate/project-detail/limitation-project";
import { LocationProjectComponent } from "src/modules/real-estate/components/project-real-estate/project-detail/location-project";
import { MiningApprovalProjectComponent } from "src/modules/real-estate/components/project-real-estate/project-detail/mining-approval-project";
import { MiningResultsProjectComponent } from "src/modules/real-estate/components/project-real-estate/project-detail/mining-results-project";
import { ServiceProjectComponent } from "src/modules/real-estate/components/project-real-estate/project-detail/service-project";
import { SurveyHistoryProjectComponent } from "src/modules/real-estate/components/project-real-estate/project-detail/survey-history-project";

export const TabInformationProjectContainer = observer(() => {
  const [t] = useTranslation("real_estate", { keyPrefix: "detail" });
  const sectionRefs = useRef<HTMLDivElement[]>([]);
  const containerRef = useRef<HTMLDivElement>(null);

  const tabs = [
    { id: 1, value: 'diamond-outline', key: 'section0', component: <CharacteristicProjectComponent /> },
    { id: 2, value: 'star-outline', key: 'section1', component: <FeatureProjectComponent /> },
    { id: 3, value: 'none-outline', key: 'section2', component: <LimitationProjectComponent /> },
    { id: 4, value: 'service-outline', key: 'section3', component: <ServiceProjectComponent /> },
    { id: 5, value: 'location-outline', key: 'section4', component: <LocationProjectComponent /> },
    { id: 6, value: 'infor-outline', key: 'section5', component: <DetailInformationProjectComponent /> },
    { id: 7, value: 'history-outline', key: 'section6', component: <ContactHistoryProjectComponent /> },
    { id: 8, value: 'auction-outline', key: 'section7', component: <MiningApprovalProjectComponent /> },
    { id: 9, value: 'pricing-outline', key: 'section8', component: <MiningResultsProjectComponent /> },
    { id: 10, value: 'survey-outline', key: 'section9', component: <SurveyHistoryProjectComponent /> },
  ]


  const renderTabs = () => {
    return tabs?.map((item, index) => (
      <div ref={el => el && (sectionRefs.current[index] = el)} id={item?.value}>
        {item.component}
      </div>
    ))
  }

  return (
    <div ref={containerRef} className={classNames("w-full h-full flex flex-col scroll-smooth")}>
      <div className="w-full h-full flex flex-col gap-1.5">
        {renderTabs()}
      </div>
    </div>
  )
})
