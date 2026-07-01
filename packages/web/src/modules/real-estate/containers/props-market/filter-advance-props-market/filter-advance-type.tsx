import { dataFeatureProject } from "core-assets";
import { PROPS_MARKET_FILTER_ADVANCE_TYPE } from "core-server";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { IconBase } from "web-components";

interface IProps {
  type: PROPS_MARKET_FILTER_ADVANCE_TYPE;
  setOpenModal?: (value: boolean) => void;
}

export const FilterAdvanceTypePropMarket = observer(({ type, setOpenModal }: IProps) => {
  const [t] = useTranslation("real_estate", { keyPrefix: "detail" });

  const renderLabel = () => {
    switch (type) {
      case PROPS_MARKET_FILTER_ADVANCE_TYPE.FORMALITY:
        return <span className="text-llg font-medium text-gray-900">{t('forrmality')}</span>
      case PROPS_MARKET_FILTER_ADVANCE_TYPE.PROJECT_TYPE:
        return <div className="flex items-center justify-between">
          <span className="text-llg font-medium text-gray-900">{t('project_type')}</span>
          <div
            className="flex items-center justify-center h-7 w-7 rounded-full text-gray-500 hover:bg-gray-100 hover:text-blue-600 cursor-pointer invisible"
            onClick={() => setOpenModal && setOpenModal(true)}
          >
            <IconBase size={16} icon="settings-outline" color="currentColor" />
          </div>
        </div>
      case PROPS_MARKET_FILTER_ADVANCE_TYPE.UTILITIES:
        return <div className="flex items-center justify-between">
          <span className="text-llg font-medium text-gray-900">{t('utilities')}</span>
          <div
            className="flex items-center justify-center h-7 w-7 rounded-full text-gray-500 hover:bg-gray-100 hover:text-blue-600 cursor-pointer"
            onClick={() => setOpenModal && setOpenModal(true)}
          >
            <IconBase size={16} icon="settings-outline" color="currentColor" />
          </div>
        </div>
      case PROPS_MARKET_FILTER_ADVANCE_TYPE.LIMITATION:
        return <div className="flex items-center justify-between">
          <span className="text-llg font-medium text-gray-900">{t('limitation')}</span>
          <div
            className="flex items-center justify-center h-7 w-7 rounded-full text-gray-500 hover:bg-gray-100 hover:text-blue-600 cursor-pointer"
            onClick={() => setOpenModal && setOpenModal(true)}
          >
            <IconBase size={16} icon="settings-outline" color="currentColor" />
          </div>
        </div>
      case PROPS_MARKET_FILTER_ADVANCE_TYPE.SERVICE:
        return <div className="flex items-center justify-between">
          <span className="text-llg font-medium text-gray-900">{t('service')}</span>
          <div
            className="flex items-center justify-center h-7 w-7 rounded-full text-gray-500 hover:bg-gray-100 hover:text-blue-600 cursor-pointer"
            onClick={() => setOpenModal && setOpenModal(true)}
          >
            <IconBase size={16} icon="settings-outline" color="currentColor" />
          </div>
        </div>
      default:
        return undefined;
    }
  }
  return (<div key={type} className="flex flex-col gap-1 px-3 py-2 text-lmd text-gray-700">
    {renderLabel()}
    <div className="flex flex-wrap gap-2 items-center">
      {dataFeatureProject?.slice(1, 6)?.map(item => (
        <div key={item?.id} className="flex items-center gap-1 h-7 px-2.5 py-1.5 border border-gray-100 rounded-[20px] cursor-pointer">
          <IconBase icon={item?.icon} size={16} color="currentColor" />
          <span>{t(item?.label)}</span>
        </div>
      ))}
    </div>
  </div>)

})
