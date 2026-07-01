import { observer } from "mobx-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { IconBase } from "web-components";
import { DropdownSelectInvestor } from "./dropdown-select-invester";

interface IProps {
  filter?: any;
  onRefresh?: () => void;
  setFilter?: (filter: any) => void;
  showAll?: boolean;
  setAll: (value: boolean) => void
}

export const FilterSelectInvester = observer(({ filter, onRefresh, setFilter, showAll, setAll }: IProps) => {
  const [t, i18n, ready] = useTranslation('real_estate', { keyPrefix: 'list' });
  // const { filter, onRefresh, setFilter } = useSaleOrdersContext()
  const [showButtonAdd, setShowButtonAdd] = useState(true);

  const onRemoveItem = (item) => {
    filter.investor = filter?.investor?.filter((x) => x !== item);
    filter.created_by_id = filter?.investor?.map((x) => x.id).join(',');
    if (filter?.created_by_id?.length === 0) {
      setAll(true);
    }
    onRefresh && onRefresh();
  };

  const onSelectInvertor = (item) => {
    let check = filter?.investor?.find((x) => x.id === item.id);
    if (!check) filter.investor = [...filter!.investor!, item];
    filter.created_by_id = filter?.investor?.map((x) => x.id).join(',');
    setShowButtonAdd(true)
    onRefresh && onRefresh();
  };

  return (
    <div className='flex flex-row w-full items-center gap-2'>
      {showAll && (filter?.investor?.length === 0 || !filter?.investor) && (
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
      {filter?.investor?.length! > 0 && (
        <div className='gap-2 flex flex-row flex-none'>
          {filter?.investor?.map((item, index) => (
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
        <div className="w-[250px] h-full">
          <DropdownSelectInvestor
            isFirstSearch={filter?.investor?.length === 0}
            onSelect={(item) => {
              onSelectInvertor(item);
            }}
            onBlur={() => {
              if (filter?.investor?.length === 0) {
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

