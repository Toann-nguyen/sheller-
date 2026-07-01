import classNames from "classnames";
import { usePropsMarketContext } from "core-modules";
import { PROPS_MARKET_FILTER_ADVANCE_TYPE } from "core-server";
import { observer } from "mobx-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { FilterAdvanceTypePropMarket } from "src/modules/real-estate/containers/props-market/filter-advance-props-market/filter-advance-type";
import { ModalDisplayFilterAdvancePropsMarket } from "src/modules/real-estate/containers/props-market/modal-display-filter-advance/modal-display-filter-advance";
import { CollapseExtend, IconBase } from "web-components";

interface IModalType {
  type?: PROPS_MARKET_FILTER_ADVANCE_TYPE;
  isOpen: boolean;
}

export const FilterAdvancePropsMarketContainer = observer(() => {
  const [t] = useTranslation("real_estate", { keyPrefix: "list" });
  const [isOpenModalDisplay, setOpenModalDisplay] = useState<IModalType>({
    type: undefined,
    isOpen: false
  })

  const { filter } = usePropsMarketContext()
  const [isShowMore, setShowMore] = useState<boolean>(false)

  const listAdvanceData = [
    {
      type: PROPS_MARKET_FILTER_ADVANCE_TYPE.PROJECT_TYPE,
      setOpenModal: (value) => { setOpenModalDisplay({ type: PROPS_MARKET_FILTER_ADVANCE_TYPE.PROJECT_TYPE, isOpen: value }) }
    },
    {
      type: PROPS_MARKET_FILTER_ADVANCE_TYPE.UTILITIES,
      setOpenModal: (value) => { setOpenModalDisplay({ type: PROPS_MARKET_FILTER_ADVANCE_TYPE.UTILITIES, isOpen: value }) }
    },
    {
      type: PROPS_MARKET_FILTER_ADVANCE_TYPE.LIMITATION,
      setOpenModal: (value) => { setOpenModalDisplay({ type: PROPS_MARKET_FILTER_ADVANCE_TYPE.LIMITATION, isOpen: value }) }
    },
    {
      type: PROPS_MARKET_FILTER_ADVANCE_TYPE.SERVICE,
      setOpenModal: (value) => { setOpenModalDisplay({ type: PROPS_MARKET_FILTER_ADVANCE_TYPE.SERVICE, isOpen: value }) }
    }
  ]

  return (
    <>
      <div className='w-full h-full border-r border-gray-100 text-lmd text-gray-700'>
        <div className="h-[49px] px-3 flex items-center justify-between border-b border-gray-100">
          <div className="flex items-center gap-2 text-gray-900">
            <IconBase icon="filter-outline" size={20} color="currentColor" />
            <span className="text-llg font-medium">{t('filter')}</span>
          </div>
          <span className="cursor-pointer">{t('select_all')}</span>
        </div>
        <div className="flex flex-col gap-2 px-3 py-2">
          <div className="flex items-center gap-2 justify-between">
            <span className="text-llg font-medium text-gray-900">{t('formality')}</span>
          </div>
          <div className="flex flex-wrap gap-2 items-center">
            <div className="flex items-center h-7 px-2.5 py-1.5 border border-gray-100 rounded-[20px]">
              Cho thuê lẻ
            </div>
            <div className="flex items-center h-7 px-2.5 py-1.5 border border-gray-100 rounded-[20px]">
              Rao bán
            </div>
            <div className="flex items-center h-7 px-2.5 py-1.5 border border-gray-100 rounded-[20px]">
              Thuê cho thuê
            </div>
          </div>
        </div>
        {listAdvanceData?.map(item => (
          <FilterAdvanceTypePropMarket
            type={item?.type}
            setOpenModal={item?.setOpenModal}
          />
        ))}

        <div className="flex flex-col gap-2 px-3 py-2">
          <div className={classNames("flex items-center justify-between",
            { "pb-1 border-b border-gray-100": !isShowMore }
          )}>
            <span className="text-llg font-medium text-gray-900">{t('address')}</span>
            <button
              onClick={() => setShowMore(!isShowMore)}
              className="flex items-center justify-center h-7 w-7 rounded-full text-gray-500 hover:bg-gray-100 hover:text-green-500 ">
              <IconBase icon={isShowMore ? "arrowdown" : "arrowright"} size={16} color={"currentColor"} />
            </button>
          </div>
          <CollapseExtend isOpen={isShowMore}>
            <div className="h-[52px] flex-none flex items-center justify-center gap-1.5 border border-dashed border-gray-200 rounded-sm text-gray-500 cursor-pointer">
              <IconBase size={16} icon="profile-outline" color="currentColor" />
              <span>{t('select_address')}</span>
            </div>
          </CollapseExtend>
        </div>
      </div>
      {isOpenModalDisplay?.isOpen &&
        <ModalDisplayFilterAdvancePropsMarket
          isOpenModal={isOpenModalDisplay?.isOpen}
          setOpenModal={value => setOpenModalDisplay({ ...isOpenModalDisplay, isOpen: value })}
          type={isOpenModalDisplay?.type}
        />}
    </>
  );
});
