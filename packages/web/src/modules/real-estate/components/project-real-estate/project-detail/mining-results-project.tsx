import { CURRENCY_MONEY } from "core-assets";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { LabelItemProjectDetail } from "src/modules/real-estate/components/project-real-estate/project-detail/label-item-project-detail";
import { IconBase } from "web-components";

export const MiningResultsProjectComponent = observer(() => {
  const [t] = useTranslation('real_estate', { keyPrefix: 'detail' });
  const renderStatusLabel = (st) => {
    switch (st) {
      case 1:
        return <span className="font-medium text-green-500">{t('agree_to_exploit')}</span>
      case 2:
        return <span className="font-medium text-red-300">{t('refuse_to_exploit')}</span>
      default:
        return <span className="font-medium text-gray-700">{t('undetermined')}</span>
    }
  }
  return <div className="w-full text-lmd text-gray-700">
    <LabelItemProjectDetail
      icon={"pricing-outline"}
      label={'mining_results'}
    />
    <div className="w-full h-[56px] flex items-center justify-between bg-gray-50 border-b border-gray-100 px-3">
      <div className="flex flex-col gap-1">
        <span className="font-medium">#KT0001</span>
        <div className="flex items-center gap-1 text-gray-500">
          <IconBase icon="detail-3" size={16} color="currentColor" />
          <span>01/10/2024</span>
          <span>-</span>
          <span>01/10/2025</span>
        </div>
      </div>
      {renderStatusLabel(1)}
    </div>
    <ListResult />
    <ListResult />
  </div>
})

const ListResult = observer(() => {
  const [t] = useTranslation('real_estate', { keyPrefix: 'detail' });

  return <div>
    <div className="h-6 bg-blue-25 flex items-center justify-between px-3">
      <div className="flex items-center gap-3">
        <div className="w-[2px] h-[2px] rounded-full bg-gray-700"></div>
        <span>15/10/2024</span>
      </div>
    </div>
    {[1, 2, 3].map(item => (
      <div className="h-9 px-3 w-full grid grid-cols-4 items-center gap-x-4 border-b border-gray-100">
        <div className="col-span-1">#HD20241002158107</div>
        <div className="col-span-1">Nguyễn Thị Hường</div>
        <div className="col-span-1">Hợp đồng 6 tháng</div>
        <div className="col-span-1 flex justify-end">100.000.000 {CURRENCY_MONEY.VND}</div>
      </div>
    ))}
  </div>
})
