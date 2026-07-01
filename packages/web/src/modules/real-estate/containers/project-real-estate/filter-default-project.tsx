import classNames from "classnames";
import { ProjectRealEstateContext, ProjectRealEstateContextType } from "core-modules";
import { PROJECT_REAL_ESTATE_STATUS } from "core-server";
import { observer } from "mobx-react";
import { useContext, useState } from "react";
import { useTranslation } from "react-i18next";
import { ListFilterRealEstateCategories } from "src/modules/real-estate/components/project-survey/list-filter-real-estate-categories";
import { FilterSelectInvester } from "src/modules/real-estate/containers/filter-select-invester/filter-select-invester";
import { Colors } from "web-assets";
import { ButtonBase, CollapseExtend, IconBase } from "web-components";

export const FilterDefaultProjectRealEstate = observer(() => {
  const [t] = useTranslation("real_estate", { keyPrefix: "list" });
  const { filter, onRefresh, setFilter, isShowFilter, setShowFilter } = useContext(ProjectRealEstateContext) as ProjectRealEstateContextType;
  const [showAll, setAll] = useState(true);

  const dataFilter = [
    {
      id: PROJECT_REAL_ESTATE_STATUS.SURVEYED,
      label: t('surveyed'),
      color: Colors.blue[50],
      colorText: Colors.blue[600],
    },
    {
      id: PROJECT_REAL_ESTATE_STATUS.NEW,
      label: t('not_surveyed_yet'),
      color: Colors.blue[50],
      colorText: Colors.blue[600],
    },
  ];

  const onSelectCategory = (key) => {
    if (filter.category_ids.includes(key)) {
      filter.category_ids = filter.category_ids.filter(x => x != key);
    } else {
      filter.category_ids = [...filter.category_ids, key];
    }
    onRefresh();
  }

  const onSelectStatus = (key) => {
    if (filter.status.includes(key)) {
      filter.status = filter.status.filter(x => x != key);
    } else {
      filter.status = [...filter.status, key];
    }
  }


  const onTriggerFilter = () => {
    onRefresh()
  }
  const onUnSortFilter = () => {
    filter.category_ids = []
    filter.status = [PROJECT_REAL_ESTATE_STATUS.NEW, PROJECT_REAL_ESTATE_STATUS.SURVEYED]

    setAll(true)
    setShowFilter(false)
    onRefresh()
  }


  return (
    <div className='flex flex-col w-full border-y border-gray-100'>
      <div className="w-full px-4 pt-3 pb-3.5">
        <ListFilterRealEstateCategories
          onSelect={onSelectCategory}
          filter={filter}
        />
      </div>
      <CollapseExtend isOpen={isShowFilter}>
        <div className="flex items-center gap-0.5 text-lmd text-gray-500 px-4 pb-3">
          <IconBase icon="star-outline" size={12} color={"currentColor"} />
          <span className="pr-3 font-medium flex-none">{t('status')}:</span>
          {dataFilter.map((item, index) => (
            <button key={index}
              className={classNames(
                'flex items-center justify-center py-1 px-[10px] rounded-full',
                { 'bg-gray-100 ': !filter?.status?.find(x => item.id === x) },
              )}
              style={filter?.status?.find(x => item.id === x) ? { backgroundColor: item.color, color: item.colorText } : undefined}
              onClick={() => {
                onSelectStatus(item.id)
              }}
            >
              <span
                className={classNames(
                  'text-lmd text-blue-600',
                  { 'text-gray-500': !filter?.status?.find(x => item.id === x) }
                )}
                style={filter?.status?.find(x => item.id === x) ? { color: item.colorText } : undefined}
              >
                {item.label}
              </span>
            </button>
          ))}
        </div>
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
            label={t('close') || ''}
            size='xs'
            onClick={() => onUnSortFilter()}
            template='ActionBase'
            className="rounded-sm"
          />
          <ButtonBase
            label={t("apply") || ""}
            size='xs'
            onClick={() => onTriggerFilter()}
            template={"ActionBlue"}
            iconLeft='complete'
            className="rounded-sm"
          />
        </div>
      </CollapseExtend>
    </div>
  );
});
