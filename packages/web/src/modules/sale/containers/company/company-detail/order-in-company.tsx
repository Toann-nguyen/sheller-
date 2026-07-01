import { CompanyDetailOrderContext, CompanyDetailOrderContextType, CompanyDetailOrderFilterType, CompanyDetailOrderProvider, useCompanyDetailContext } from "core-modules";
import { observer } from 'mobx-react';
import { useTranslation } from "react-i18next";
import { BaseList2 } from "src/based/containers/base-list-2";
import { ItemOrderCompany } from "src/modules/sale/components/company/company-detail/item-order-company";
import { IconBase } from "web-components";

const EmptyCompanyDetailOrder = () => {
  const [t, i18n, ready] = useTranslation('company', { keyPrefix: 'detail' });

  return (
    <div className="flex flex-col justify-center items-center gap-3 h-[350px]">
      <IconBase icon="bill-outline" color="#CBCBCB" className="w-[60px] h-[60px]" />
      <span className="text-lmd text-gray-500">{t('there_are_no_order_yet')}</span>
    </div>
  )
}

const TitleListOrderCompanyDetail = () => {
  const [t, i18n, ready] = useTranslation('company', { keyPrefix: 'detail' });

  return (
    <div className='flex font-[500] flex-row w-full h-10 items-center  border-b'>
      <span className='w-[53px] px-3 flex-none'>{t("stt")}</span>
      <span className='w-[20%] px-3'>{t("code_order")}</span>
      <span className='w-[15%] px-3'>{t("created_at")}</span>
      <span className='w-full px-3'>{t("created_by")}</span>
      <span className='w-[15%] px-3'>{t("total_amount")}(VNĐ)</span>
      <span className='w-[15%] px-3'>{t("status")}</span>
    </div>
  )
}

export const OrderInCompany = observer(({ }) => {
  const { companyId } = useCompanyDetailContext();
  const [t, i18n, ready] = useTranslation('company', { keyPrefix: 'detail' });

  return (
    <div className="w-full h-full">
      <CompanyDetailOrderProvider object_id={Number(companyId)} object_type={2}>
        <BaseList2<CompanyDetailOrderFilterType, CompanyDetailOrderContextType>
          renderItem={(item, index) => <ItemOrderCompany item={item} index={index} />}
          context={CompanyDetailOrderContext}
          label={t('order')?.toLocaleLowerCase() || ''}
          advanceHeader={<div></div>}
          renderTitle={<TitleListOrderCompanyDetail />}
          renderEmpty={<EmptyCompanyDetailOrder />}
        />
      </CompanyDetailOrderProvider>
    </div>
  );
})
