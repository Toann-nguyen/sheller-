import classNames from "classnames";
import { useSaleOrdersContext } from "core-modules";
import { OrderType } from "core-server";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { ButtonBase, IconBase } from "web-components";
import { FilterSelectUsersCreated } from "../orders/filter-select-user";

export const SaleOrdersFilterDefaultContainer = observer(() => {
  const [t, i18n, ready] = useTranslation('order', { keyPrefix: 'item_order' });
  const { setCreate, filter, onRefresh, setShowFilter, isShowFilter, setFilter } = useSaleOrdersContext()

  const onTriggerFilter = () => {
    onRefresh()
  }
  const onUnSortFilter = () => {
    filter.type = [OrderType.TYPE_POS, OrderType.TYPE_TELESALES]
    filter.created_by_id = undefined
    filter.users_created = []
    onRefresh()
    setShowFilter(false)
  }

  const dataFilter = [
    {
      id: OrderType.TYPE_POS,
      label: t('pos')
    },
    {
      id: OrderType.TYPE_TELESALES,
      label: t('telesales')
    },
  ]

  return <div className="flex flex-col flex-none w-full h-auto px-3 border-t border-gray-100 pt-2">
    <div className="flex gap-2 mb-2">
      <div className="flex flex-row space-x-1 items-center text-gray-500 mr-2">
        <IconBase icon="diamond-outline" size={"12px"} color={Colors.gray[500]} />
        <span>{t("order_source")}:</span>
      </div>

      {dataFilter.map((item, index) => {
        return <button
          key={index}
          className={classNames(
            'flex items-center justify-center py-1 px-2.5 rounded-full',
            { 'bg-gray-100 ': !(filter?.type?.includes(item.id)) },
            { 'bg-blue-50 ': filter?.type?.includes(item.id) }
          )}
          onClick={() => {
            if (filter?.type?.includes(item.id)) {
              filter.type = filter?.type?.filter((i) => i !== item?.id)
            } else {
              filter.type = [...(filter?.type || []), item?.id]
            }
            onRefresh()
          }}
        >
          <span
            className={classNames(
              'text-lmd text-blue-600',
              { 'text-gray-500': !(filter?.type?.includes(item.id)) },
              { 'text-blue-600': filter?.type?.includes(item.id) }
            )}
          >
            {item?.label}
          </span>
        </button>
      })}
    </div>
    {isShowFilter && <div className='flex flex-row items-center mb-2'>
      <IconBase icon='profile-outline' size={12} color={Colors.gray[500]} />
      <span className='text-lmd text-gray-500 ml-[2px] mr-3'>{t('created_by')}:</span>
      <div className='flex flex-row items-center space-x-2'>
        <FilterSelectUsersCreated
          filter={filter}
          onRefresh={onRefresh}
          setFilter={setFilter} />
      </div>
    </div>}

    {isShowFilter && <div className='border-gray-100 border-t flex flex-row p-2 justify-end space-x-2'>
      <ButtonBase
        label={t('cancel_filter') || ''}
        size='xs'
        onClick={() => onUnSortFilter()}
        template='ActionBase'
      />
      <ButtonBase
        label={t("apply") || ""}
        size='xs'
        onClick={() => onTriggerFilter()}
        template={"ActionBlue"}
        iconLeft='complete'
      />
    </div>}
  </div>
})
