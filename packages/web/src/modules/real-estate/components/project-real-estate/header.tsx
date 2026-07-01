import { CreateProjectRealEstateProvider, useManagementProjectRealEstateContext } from "core-modules";
import { observer } from "mobx-react";
import { useRef } from "react";
import { useTranslation } from "react-i18next";
import { CreateProjectRealEstateContainer } from "src/modules/real-estate/containers/project-real-estate/create-project/create-project-container";
import { CreateProjectDetailRealEstateContainer } from "src/modules/real-estate/containers/project-real-estate/create-project/create-project-detail-container";
import { ButtonBase, CollapseExtend } from "web-components";

export const ProjectRealEstateHeader = observer(() => {
  const [t] = useTranslation('real_estate', { keyPrefix: 'list' });
  const { filter, tabActive, isCreateOrUpdate, isCreateOrUpdateDetail,  setCreateOrUpdate, activeOpenScreen, setActiveOpenScreen, itemUpdate } = useManagementProjectRealEstateContext();

  const divRef = useRef<HTMLDivElement>(null)

  // useEffect(() => {
  //   if (isCreateOrUpdate) {
  //     setTimeout(() => {
  //       divRef.current?.scrollIntoView({ block: 'center', behavior: 'smooth' });
  //     }, 200)
  //   }
  // }, [isCreateOrUpdate])


  return (
    <div className="flex flex-col w-full">
      {!isCreateOrUpdate && <div className="w-full h-12 flex flex-row flex-none items-center justify-between px-3 border-b">
        <span className="text-lg font-medium">{t("project")}</span>
        <div className="flex flex-row space-x-2 items-center">
          <ButtonBase
            size="xs"
            iconLeft="add-outline"
            label={t('add_new')!}
            template="ActionBlueOutline"
            onClick={() => setCreateOrUpdate(true)}
            className="rounded-sm"
          />
        </div>
      </div>}
      <CollapseExtend isOpen={!!isCreateOrUpdate}>
        <div className="w-full h-full overflow-y-auto" ref={divRef}>
          <CreateProjectRealEstateProvider>
            {!isCreateOrUpdateDetail && <CreateProjectRealEstateContainer />}
            {isCreateOrUpdateDetail && <CreateProjectDetailRealEstateContainer />}
          </CreateProjectRealEstateProvider>
        </div>
      </CollapseExtend>
    </div>
  );
})
