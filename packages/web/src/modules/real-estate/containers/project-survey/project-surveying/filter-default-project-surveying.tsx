import { ProjectSurveyContext, ProjectSurveyContextType } from "core-modules";
import { observer } from "mobx-react";
import { useContext, useState } from "react";
import { useTranslation } from "react-i18next";
import { ListFilterRealEstateCategories } from "src/modules/real-estate/components/project-survey/list-filter-real-estate-categories";
import { FilterSelectInvester } from "src/modules/real-estate/containers/filter-select-invester/filter-select-invester";
import { ButtonBase, CollapseExtend, IconBase } from "web-components";

export const FilterDefaultProjectSurveying = observer(() => {
  const [t] = useTranslation("real_estate", { keyPrefix: "list" });
  const { filter, onRefresh, setFilter, isShowFilter, setShowFilter } = useContext(ProjectSurveyContext) as ProjectSurveyContextType;
  const [showAll, setAll] = useState(true);

  // const onSelectStatus = (key) => {
  //   if (filter.type.includes(key)) {
  //     filter.type = filter.type.filter(x => x != key);
  //   } else {
  //     filter.type = [...filter.type, key];
  //   }
  //   onRefresh();
  // }


  // const onTriggerFilter = () => {
  //   onRefresh()
  // }
  const onUnSortFilter = () => {
    // filter.type = [ORDER_TYPE.TYPE_POS, ORDER_TYPE.TYPE_TELESALES]
    // filter.created_by_id = undefined
    // filter.users_created = []
    setShowFilter(false)
    onRefresh()
  }


  return (
    <div className='flex flex-col w-full h-auto border-y border-gray-100'>
      <div className="w-full px-4 py-3">
        <ListFilterRealEstateCategories />
      </div>
      <CollapseExtend isOpen={isShowFilter}>
        <div className="flex items-center gap-0.5 text-lmd text-gray-500 px-4 pb-3">
          <IconBase icon="profile-outline" size={12} color={"currentColor"} />
          <span className="pr-3 font-medium flex-none">{t('invester')}:</span>
          <FilterSelectInvester
            filter={filter}
            onRefresh={onRefresh}
            setFilter={setFilter}
            showAll={showAll}
            setAll={setAll}
          />
        </div>
        <div className='border-gray-100 border-t flex flex-row p-2 justify-end space-x-2'>
          <ButtonBase
            label={t('close ') || ''}
            size='xs'
            onClick={() => onUnSortFilter()}
            template='ActionBase'
          />
          <ButtonBase
            label={t("apply") || ""}
            size='xs'
            // onClick={() => onTriggerFilter()}
            template={"ActionBlue"}
            iconLeft='complete'
          />
        </div>
      </CollapseExtend>
    </div>
  );
});
