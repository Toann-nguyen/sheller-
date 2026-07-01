import classNames from "classnames";
import { useProjectPropShareContext, useProjectRealEstateContext } from "core-modules";
import { observer } from "mobx-react";
import { useEffect, useRef } from "react";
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
import { TabsDetailProject } from "src/modules/real-estate/components/project-real-estate/project-detail/tabs-detail-project";
import { Colors } from "web-assets";
import { hideLoading, showLoading } from "web-common";
import { IconBase } from "web-components";

export const ProjectRealEstateDetailContainer = observer(() => {
  const { itemView, setItemView } = useProjectRealEstateContext();
  const { loading } = useProjectPropShareContext();

  const lineRef = useRef<HTMLDivElement>(null);
  const sectionRefs = useRef<HTMLDivElement[]>([]);
  const containerRef = useRef<HTMLDivElement>(null);
  // Sử dụng ref để lưu cờ ngăn ngừa gọi handleScroll khi click scrollToSection
  const isScrollingByClick = useRef(false);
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

  const handleScroll = () => {
    if (isScrollingByClick.current) return;

    if (containerRef.current && lineRef.current) {
      const scrollPosition = containerRef.current.scrollTop + containerRef.current.clientHeight / 2;
      for (let i = 0; i < sectionRefs.current.length; i++) {
        const section = sectionRefs.current[i];
        if (section) {
          const { offsetTop, offsetHeight } = section;
          if (scrollPosition >= offsetTop && scrollPosition <= (offsetTop + offsetHeight)) {
            if (lineRef.current) {
              lineRef.current.style.top = `${44 + (i * 36)}px`;
              lineRef.current.style.height = `${28}px`;
            }
            return;
          }
        }
      }
    }
  };

  useEffect(() => {
    if (loading) {
      showLoading()
    } else {
      hideLoading()
    }
  }, [loading])

  useEffect(() => {
    const container = containerRef.current;
    if (container) {
      container.addEventListener('scroll', handleScroll);
      return () => {
        container.removeEventListener('scroll', handleScroll);
      };
    }
    return () => { }
  }, []);


  const scrollToSection = (index: number) => {
    const section = sectionRefs.current[index];
    if (section) {
      // Đặt cờ khi bắt đầu cuộn bằng cách click vào tab
      isScrollingByClick.current = true;

      section.scrollIntoView({ behavior: 'smooth' });
      if (lineRef.current) {
        lineRef.current.style.top = `${44 + (index * 36)}px`;
        lineRef.current.style.height = `${28}px`;
      }
      setTimeout(() => {
        isScrollingByClick.current = false;
      }, 500); // Delay để đảm bảo cuộn hoàn tất
    }
  };

  const renderTabs = () => {
    return tabs?.map((item, index) => (
      <div ref={el => el && (sectionRefs.current[index] = el)} id={item?.value}>
        {item.component}
      </div>
    ))
  }

  return <div className="flex flex-row w-full h-full border-l border-gray-100 relative">
    <div className="w-10 h-full flex-none flex flex-col items-center border-r border-gray-100 relative">
      <div className="flex w-full flex-col gap-2 text-gray-700">
        <a
          onClick={() => {
            setItemView(false);
          }}
          className={classNames("mt-2 h-7 flex items-center justify-center cursor-pointer z-10")}
        >
          <IconBase icon={"arrowright"} size={16} color={Colors.gray[700]} />
        </a>
        {tabs?.map((item, index) => (
          <a
            key={item.key}
            onClick={() => {
              scrollToSection(index);
            }}
            className={classNames("h-7 flex items-center justify-center cursor-pointer z-10")}
          >
            <IconBase icon={item.value} size={16} color={Colors.gray[700]} />
          </a>
        ))}
        <div
          ref={lineRef}
          style={{
            position: 'absolute',
            top: '44px',
            left: '6px',
            borderRadius: '6px',
            height: '28px',
            width: '28px',
            transition: 'all 0.3s ease-in-out',
            zIndex: 1,
          }}
          className={classNames('bg-blue-100')}
        />
      </div>
    </div>
    <div ref={containerRef} className={classNames("w-full h-full flex flex-col overflow-y-auto scroll-smooth")}>
      <GeneralInformationProjectComponent />
      <TabsDetailProject />
      {/* <HistoryProjectDetail  /> */}
      {/* <div className="w-full h-full flex flex-col gap-1.5">
        {renderTabs()}
      </div> */}
    </div>
    {/* {isFetchingDetail &&
      <div className="absolute top-0 left-0 right-0 bottom-0 w-full h-full flex items-center justify-center bg-white opacity-60">
        <Loading />
      </div>
    } */}

  </div>
})
