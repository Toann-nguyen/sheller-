import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { IconBase, ImageView } from "web-components";

interface IProps {
  item: any;
}

export const ApprovalProjectItemGrid = observer(({ item }: IProps) => {
  const [t] = useTranslation('real_estate', { keyPrefix: "list" })
  return <div
    className="min-w-[250px] border border-gray-100 cursor-pointer"
  >
    <div className="w-full flex-none relative">
      <ImageView src="/images/building.png" className="object-cover" />
      <div className="h-6 w-6 flex items-center justify-center flex-none text-orange-400 absolute -bottom-2 right-0 bg-white rounded-full">
        <IconBase icon="complete" size={22} color="currentColor" />
      </div>
    </div>
    <div className="flex flex-col p-3 text-lmd text-gray-700 gap-2">
      <span className="text-gray-900 font-medium line-clamp-2">{"(DIM_5134) 45 Thạch Mỹ Lợi"?.toUpperCase()}</span>
      <div className="flex flex-col gap-0.5">
        <span className="line-clamp-1">{t('address')}: 43 Thạch Mỹ Lợi</span>
        <span className="line-clamp-2">Phường Thạch Mỹ Lợi, quận 2, thành phố Hồ Chí Minh</span>
      </div>
    </div>
  </div>

})
