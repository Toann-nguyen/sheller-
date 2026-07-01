import classNames from "classnames";
import { FloorProjectSurveyInfo } from "core-model";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";

interface IProps {
  data?: FloorProjectSurveyInfo;
}

export const FloorMapProjectDemo = observer(({ data }: IProps) => {
  const [t, i18n, ready] = useTranslation('real_estate', { keyPrefix: 'detail' });

  return <div className="flex flex-col gap-2">
    {data && data?.floor_number > 0 && data?.detail?.map((item, index) => (
      <div key={index} className="flex gap-1">
        <div className="flex-none w-[58px] h-[84px] bg-blue-600 flex items-center justify-center text-white">
          {item?.name}
        </div>
        <div className="w-full flex">
          {item?.intended_use?.map((item2, index2) => {
            return (
              <div key={index} className={classNames(`w-[${item2?.usage_percentage}] bg-gray-50 flex items-center justify-center`,
                { "border-r border-gray-200": item?.intended_use?.length > 1 && index2 < item?.intended_use?.length - 1 }
              )}>
                <span className="text-lxs font-medium">{t(item2?.label)} ({item2?.usage_percentage}%)</span>
              </div>
            )
          })}
        </div>
      </div>
    ))}
  </div>
})
