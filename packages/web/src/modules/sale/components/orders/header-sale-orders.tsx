import { useManagementSaleOrderContext } from "core-modules";
import { observer } from "mobx-react";
import moment from "moment";
import { useTranslation } from "react-i18next";
import { DatePickerCustom, IconBase } from "web-components";

export const HeaderSaleOrders = observer(() => {
  const [t, i18n, ready] = useTranslation('order', { keyPrefix: 'order_detail' });
  const { filter, onRefresh } = useManagementSaleOrderContext();
  return (
    <div className="flex flex-row items-center justify-between px-3 py-1  border-b border-gray-100">
      <span className="font-medium text-llg text-gray-900">{t("order")}</span>
      <div className='flex flex-row space-x-4 h-[42px] bg-gray-50 px-3 text-gray-700'>

        <div className='flex flex-row items-center space-x-1'>
          <IconBase icon='detail-3' size={'16px'} />
          <span className='text-lmd font-medium'>{t('order_create_date')}</span>
        </div>
        <DatePickerCustom
          onChange={(start, end) => {
            filter!.created_at = `${start.format('YYYY-MM-DD')},${end.format('YYYY-MM-DD')}`;
            onRefresh();
          }}
          startDate={moment(filter?.created_at.split(',')[0])}
          endDate={moment(filter?.created_at.split(',')[1])}
        />

      </div>

    </div>
  )
})
