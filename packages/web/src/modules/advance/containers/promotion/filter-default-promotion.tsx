import classNames from "classnames";
import { PromotionContext, PromotionContextType } from "core-modules";
import { observer } from "mobx-react";
import { useContext } from "react";
import { useTranslation } from "react-i18next";
import { TextIcon } from "src/based/components/common/text-icon";
import { SelectGroupCustomerApply } from "./create-promotion/select-group-customer-apply";
import { SelectOrderApply } from "./create-promotion/select-order-apply";

export const FilterDefaultPromotion = observer(() => {
  const [t, i18n, ready] = useTranslation('promotion');
  const { filter, onRefresh, setFilter, isShowFilter } = useContext(PromotionContext as any) as PromotionContextType;

  return (
    <div className='flex flex-col w-full h-auto px-3 border-t-[1px] border-gray-100 pt-[10px]'>
      <div className='w-full py-1 space-x-3 flex flex-row '>
        <TextIcon size='medium' label={t('status') + ':'} icon='diamond-outline' />
        <div className='flex flex-row space-x-2'>
          <button
            className={classNames(
              'flex items-center justify-center py-1 px-[10px] rounded-full bg-blue-50',
              { 'bg-gray-100 ': filter.status != '1' },
              { 'bg-blue-50 ': filter.status == '1' }
            )}
            onClick={() => {
              let status: '1' | '2' = '1';
              filter.status = status;
              onRefresh();
            }}
          >
            <span
              className={classNames(
                'text-lmd text-blue-600 ',
                { 'text-gray-500': filter.status != '1' },
                { 'text-blue-600 font-medium ': filter.status == '1' }
              )}
            >
              {t('runing')}
            </span>
          </button>
          <button
            className={classNames(
              'flex items-center justify-center py-1 px-[10px] rounded-full bg-blue-50',
              { 'bg-gray-100 ': filter.status != '2' },
              { 'bg-blue-50 ': filter.status == '2' }
            )}
            onClick={() => {
              let status: '1' | '2' = '2';
              filter.status = status;
              onRefresh();
            }}
          >
            <span
              className={classNames(
                'text-lmd text-blue-600 ',
                { 'text-gray-500': filter.status != '2' },
                { 'text-blue-600 font-medium ': filter.status == '2' }
              )}
            > {t('stop')}
            </span>
          </button>
        </div>
      </div>
      <div className="pt-2 w-full flex space-x-2 items-center">
        <TextIcon size='medium' label={t('order_apply') + ':'} icon='source-outline' />
        <SelectOrderApply />
      </div>
      <div className="pt-2 w-full flex space-x-2 items-center">
        <TextIcon size='medium' label={t('store_apply') + ':'} icon='storehouse-outline' />
        <SelectOrderApply />
      </div>
      <div className="pt-2 w-full flex space-x-2 items-center">
        <TextIcon size='medium' label={t('group_customer_apply') + ':'} icon='storehouse-outline' />
        <SelectGroupCustomerApply />
      </div>
    </div>
  );
});
