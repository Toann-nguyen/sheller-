import { Modal } from "antd";
import { dataFeatureProject } from "core-assets";
import { PROPS_MARKET_FILTER_ADVANCE_TYPE } from "core-server";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { ButtonBase, IconBase } from "web-components";
import './modal-display-filter-advance.css';

interface IProps {
  isOpenModal?: boolean;
  setOpenModal: (value: boolean) => void;
  type?: PROPS_MARKET_FILTER_ADVANCE_TYPE;
}

export const ModalDisplayFilterAdvancePropsMarket = observer(({ isOpenModal, setOpenModal, type }: IProps) => {
  const [t] = useTranslation("real_estate", { keyPrefix: "detail" });

  const renderTitle = () => {
    switch (type) {
      case PROPS_MARKET_FILTER_ADVANCE_TYPE.UTILITIES:
        return <span className='text-llg text-black font-medium'>{t('display_utilities')}</span>
      case PROPS_MARKET_FILTER_ADVANCE_TYPE.LIMITATION:
        return <span className='text-llg text-black font-medium'>{t('display_limitation')}</span>
      case PROPS_MARKET_FILTER_ADVANCE_TYPE.SERVICE:
        return <span className='text-llg text-black font-medium'>{t('display_service')}</span>
      default:
        return undefined;
    }
  }

  const renderLabel = () => {
    switch (type) {
      case PROPS_MARKET_FILTER_ADVANCE_TYPE.UTILITIES:
        return <span className="font-medium">{t('utilities')}</span>
      case PROPS_MARKET_FILTER_ADVANCE_TYPE.LIMITATION:
        return <span className="font-medium">{t('limitation')}</span>
      case PROPS_MARKET_FILTER_ADVANCE_TYPE.SERVICE:
        return <span className="font-medium">{t('service')}</span>
      default:
        return undefined;
    }
  }

  return <Modal
    closable={false}
    open={isOpenModal}
    footer={null}
    onCancel={() => {
      setOpenModal(false);
    }}
    className='modal-display-filter-advance'
  >
    <div className='w-full h-full flex flex-col justify-between text-lmd' onClick={(e) => e.stopPropagation()}>
      <div className='flex-none h-[52px] w-full'>
        <div className='flex flex-row justify-between items-center h-full w-full border-b-[1px] px-4 border-gray-100'>
          {renderTitle()}
          <button onClick={() => setOpenModal(false)}
          >
            <IconBase icon='close-outline' size={20} color={Colors.black} />
          </button>
        </div>
      </div>
      <div className="h-10 pl-4 flex-none flex items-center justify-between">
        {renderLabel()}
        <div className="w-[120px] flex justify-center">
          <span className="font-medium">{t('display')}</span>
        </div>
      </div>
      <div className="w-full h-full flex flex-col text-lmd text-gray-700 overflow-y-auto ">
        <div className="min-h-0 h-full flex flex-col">
          {dataFeatureProject?.map(item => (
            <div
              key={item?.id}
              className="h-[44px] flex-none pl-4 flex items-center justify-between hover:bg-gray-50 cursor-pointer"
            >
              <div className="flex items-center gap-1 px-2.5 py-1.5 rounded-[20px] border border-gray-200">
                <IconBase icon={item?.icon} size={16} color="currentColor" />
                <span>{t(item?.label)}</span>
              </div>
              <div className="w-[120px] flex justify-center">
                <button className="h-7 w-7 flex-none rounded-full hover:bg-gray-100 hover:text-blue-600">
                  <IconBase icon={"verified-outline"} size={16} color="currentColor" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className='flex-none h-[52px] w-full flex items-center justify-end space-x-2 px-4 border-t-[1px] border-gray-100'>
        <ButtonBase label={t('cancel') || ''} size='xs'
          onClick={() => setOpenModal(false)}
          className="rounded-sm"
        />
        <ButtonBase
          template='ActionBlue'
          size='xs'
          label={t('confirm') || ''}
          iconLeft="complete"
          className="rounded-sm"
        />
      </div>
    </div>

  </Modal>
})


