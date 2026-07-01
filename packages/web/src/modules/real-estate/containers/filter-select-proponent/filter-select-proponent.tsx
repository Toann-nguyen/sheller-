import { observer } from "mobx-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { IconBase } from "web-components";
import { DropdownSelectUser } from "./dropdown-select-user";

interface IProps {
  filter?: any;
  onRefresh?: () => void;
  setFilter?: (filter: any) => void;
  showAll?: boolean;
  setAll: (value: boolean) => void
}

export const FilterSelectProponent = observer(({ filter, onRefresh, setFilter, showAll, setAll }: IProps) => {
  const [t, i18n, ready] = useTranslation('real_estate', { keyPrefix: 'list' });
  // const { filter, onRefresh, setFilter } = useSaleOrdersContext()
  const [showButtonAdd, setShowButtonAdd] = useState(true);

  const onRemoveItem = (item) => {
    filter.users_created = filter?.users_created?.filter((x) => x !== item);
    filter.created_by_id = filter?.users_created?.map((x) => x.id).join(',');
    if (filter?.created_by_id?.length === 0) {
      setAll(true);
    }
    onRefresh && onRefresh();
  };

  const onSelectUser = (item) => {
    let check = filter?.users_created?.find((x) => x.id === item.id);
    if (!check) filter.users_created = [...filter!.users_created!, item];
    filter.created_by_id = filter?.users_created?.map((x) => x.id).join(',');
    setShowButtonAdd(true)
    onRefresh && onRefresh();
  };

  return (
    <div className='flex flex-row w-full items-center gap-2'>
      {showAll && (filter?.users_created?.length === 0 || !filter?.users_created) && (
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
      {filter?.users_created?.length! > 0 && (
        <div className='gap-2 flex flex-row flex-none'>
          {filter?.users_created?.map((item, index) => (
            <div
              key={index}
              className='relative flex-none flex items-center rounded-full bg-blue-50 space-x-1.5'
            >
              <span className='pl-3 pr-2 py-1 text-lmd line-clamp-1 text-blue-600'>{item.fullname}</span>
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
          <DropdownSelectUser
            isFirstSearch={filter?.users_created?.length === 0}
            onSelect={(item) => {
              onSelectUser(item);
            }}
            onBlur={() => {
              if (filter?.users_created?.length === 0) {
                setAll(true);
              }
            }}
            showButtonAdd={showButtonAdd}
            exclude_ids={filter?.users_created?.map((x) => x.id)}
          />
        </div>
      )}
    </div>
  );
});

