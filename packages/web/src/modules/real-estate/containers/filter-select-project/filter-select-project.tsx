import { observer } from "mobx-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { IconBase } from "web-components";
import { DropdownSelectProject } from "./dropdown-select-project";

interface IProps {
  filter?: any;
  onRefresh?: () => void;
  setFilter?: (filter: any) => void;
  showAll?: boolean;
  setAll: (value: boolean) => void
}

export const FilterSelectProject= observer(({ filter, onRefresh, setFilter, showAll, setAll }: IProps) => {
  const [t, i18n, ready] = useTranslation('real_estate', { keyPrefix: 'list' });
  const [showButtonAdd, setShowButtonAdd] = useState(true);

  const onRemoveItem = (item) => {
    filter.project = filter?.project?.filter((x) => x !== item);
    filter.project_id = filter?.project?.map((x) => x.id).join(',');
    if (filter?.project_id?.length === 0) {
      setAll(true);
    }
    onRefresh && onRefresh();
  };

  const onSelectProject = (item) => {
    let check = filter?.project?.find((x) => x.id === item.id);
    if (!check) filter.project = [...filter!.project!, item];
    filter.project_id = filter?.project?.map((x) => x.id).join(',');
    setShowButtonAdd(true)
    onRefresh && onRefresh();
  };


  return (
    <div className='flex flex-row w-full items-center gap-2'>
      {showAll && (filter?.project?.length === 0 || !filter?.project) && (
        <button
          className='flex items-center rounded-full bg-blue-50'
          onClick={() => {
            setAll(false);
          }}
        >
          <span className='pl-3 pr-2 py-1 text-lmd text-blue-600'>{t('all')}</span>
          <div className='w-6 h-6 flex items-center justify-center rounded-full text-gray-500 hover:text-red-300'>
            <IconBase icon='close-outline' size={'16px'} color={"currentColor"} />
          </div>
        </button>
      )}
      {filter?.project?.length! > 0 && (
        <div className='gap-2 flex flex-row flex-none'>
          {filter?.project?.map((item, index) => (
            <div
              key={index}
              className='relative flex-none flex items-center rounded-full bg-blue-50 space-x-1.5'
            >
              <span className='pl-3 pr-2 py-1 text-lmd line-clamp-1 text-blue-600'>{item.name}</span>
              <button
                onClick={() => {
                  onRemoveItem(item);
                }}
                className='w-6 h-6 flex items-center justify-center rounded-full text-gray-500 hover:text-red-300'
              >
                <IconBase icon='close-outline' size={'16px'} color={"currentColor"} />
              </button>
            </div>
          ))}
        </div>
      )}
      {!showAll && (
        <div className="min-w-[250px] h-full">
          <DropdownSelectProject
            isFirstSearch={filter?.project?.length === 0}
            onSelect={(item) => {
              onSelectProject(item);
            }}
            onBlur={() => {
              if (filter?.project?.length === 0) {
                setAll(true);
              }
            }}
            showButtonAdd={showButtonAdd}
          />
        </div>
      )}
    </div>
  );
});

