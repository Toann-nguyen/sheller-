import { CreateProjectRealEstateProvider, useManagementPropsPropertiesContext } from "core-modules";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { CreateProjectRealEstateContainer } from "src/modules/real-estate/containers/project-real-estate/create-project/create-project-container";
import { CreateProjectDetailRealEstateContainer } from "src/modules/real-estate/containers/project-real-estate/create-project/create-project-detail-container";
import { ButtonBase, CollapseExtend } from "web-components";

export const PropsPropertiesHeader = observer(() => {
  const [t] = useTranslation('real_estate', { keyPrefix: 'list' });
  const { filter, tabActive, isCreateOrUpdate, isCreateOrUpdateDetail,  setCreateOrUpdate, activeOpenScreen, setActiveOpenScreen, itemUpdate } = useManagementPropsPropertiesContext();



  return (
    <div className="flex flex-col w-full">
      {!isCreateOrUpdate && <div className="w-full h-12 flex flex-row flex-none items-center justify-between px-3 border-b">
        <span className="text-lg font-medium">{t("properties")}</span>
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
        <div className="w-full h-full overflow-y-auto">
          <CreateProjectRealEstateProvider>
            {!isCreateOrUpdateDetail && <CreateProjectRealEstateContainer />}
            {isCreateOrUpdateDetail && <CreateProjectDetailRealEstateContainer />}
          </CreateProjectRealEstateProvider>
        </div>
      </CollapseExtend>
    </div>
  );
})
