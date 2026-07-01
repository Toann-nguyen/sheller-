import { CURRENCY_MONEY } from "core-assets";
import { currencyFormat } from "core-common";
import { PropsMarketModel } from "core-model";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { IconBase, ImageView } from "web-components";

interface IProps {
  item: PropsMarketModel;
}

export const PropsMarketItemGrid = observer(({ item }: IProps) => {
  const [t] = useTranslation('real_estate', { keyPrefix: "list" })
  return <div
    className="min-w-[236px] border border-gray-100 cursor-pointer"
  >
    <div className="w-full flex-none relative">
      <ImageView src="/images/building.png" className="object-cover" />
      <div className="h-6 w-6 flex items-center justify-center flex-none text-orange-400 absolute -bottom-2 right-0 bg-white rounded-full">
        <IconBase icon="complete" size={22} color="currentColor" />
      </div>
    </div>
    <div className="flex flex-col p-3 text-lmd text-gray-700 gap-1">
      <div className="h-[76px] flex flex-col gap-1">
        <span className="text-gray-900 text-llg font-medium line-clamp-2">{"(DIM_4938) I22-I23-I24 PHỐ ĐÔNG CÁT LÁI"?.toUpperCase()}</span>
        <div className="flex flex-col gap-0.5">
          <span className="line-clamp-2 text-gray-500">43 Thạch Mỹ Lợi, Phường Thạch Mỹ Lợi, quận 2, thành phố Hồ Chí Minh</span>
        </div>
      </div>
      <div className="flex items-center justify-between mt-0.5">
        <span className="font-medium text-llg">{currencyFormat(3500000)} {CURRENCY_MONEY.VND}</span>
        <div className="flex items-center gap-1 text-gray-500">
          <div className="">
            <span className="font-medium text-blue-600">18/</span>
            <span>100</span>
          </div>
          <IconBase icon="bed" size={16} color="currentColor" />
        </div>
      </div>
    </div>
  </div>

})
