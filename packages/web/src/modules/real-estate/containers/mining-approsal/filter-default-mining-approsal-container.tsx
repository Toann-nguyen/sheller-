import { MiningApprosalContext, MiningApprosalContextType } from "core-modules";
import { observer } from "mobx-react";
import { useContext, useState } from "react";
import { useTranslation } from "react-i18next";
import { ButtonBase, CollapseExtend, IconBase } from "web-components";
import { FilterSelectProject } from "../filter-select-project/filter-select-project";
import { FilterSelectProponent } from "../filter-select-proponent/filter-select-proponent";

export const FilterDefaultMiningApprosalContainer = observer(() => {
  const [t] = useTranslation("real_estate", { keyPrefix: "list" });
  const { filter, onRefresh, setFilter, isShowFilter, setShowFilter } = useContext(MiningApprosalContext) as MiningApprosalContextType;
  const [showAll, setAll] = useState<{
    type?: "PROPONENT" | "PROJECT",
    isAll?: boolean
  }>({});

  // const onSelectStatus = (key) => {
  //   if (filter.type.includes(key)) {
  //     filter.type = filter.type.filter(x => x != key);
  //   } else {
  //     filter.type = [...filter.type, key];
  //   }
  //   onRefresh();
  // }


  const onTriggerFilter = () => {
    onRefresh()
  }

  const onUnSortFilter = () => {
    filter.created_by_id = []
    filter.users_created = []
    filter.project_id = []
    filter.project = []
    setShowFilter(false)
    onRefresh()
  }


  return (
    <div className='flex flex-col w-full h-auto border-y border-gray-100'>
      <div className="w-full px-4 py-2">
        <div className="flex items-center gap-0.5 text-lmd text-gray-500">
          <IconBase icon="profile-outline" size={14} color={"currentColor"} />
          <span className="pr-3 font-medium flex-none">{t('proponent')}:</span>
          <FilterSelectProponent
            filter={filter}
            onRefresh={onRefresh}
            setFilter={setFilter}
            showAll={showAll.type === 'PROPONENT' ? showAll.isAll : true}
            setAll={value => setAll({ type: 'PROPONENT', isAll: value })}
          />
        </div>
      </div>
      <CollapseExtend isOpen={isShowFilter}>
        <div className="flex items-center gap-0.5 text-lmd text-gray-500 px-4 pb-3">
          <IconBase icon="building-outline" size={14} color={"currentColor"} />
          <span className="pr-3 font-medium flex-none">{t('project')}:</span>
          <FilterSelectProject
            filter={filter}
            onRefresh={onRefresh}
            setFilter={setFilter}
            showAll={showAll.type === 'PROJECT' ? showAll.isAll : true}
            setAll={value => setAll({ type: 'PROJECT', isAll: value })}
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
