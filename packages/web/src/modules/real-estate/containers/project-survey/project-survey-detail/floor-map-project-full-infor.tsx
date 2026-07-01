import classNames from "classnames";
import { CURRENCY_MONEY } from "core-assets";
import { currencyFormat } from "core-common";
import { PropsFloorMapModel, PropsRoomModel, PropsRoomSettingModel, PropsRoomUniqueModel, PurposeUsagesModel } from "core-model";
import { DATA_PURPOSE_USE_FLOOR } from "core-server";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { IconBase, ImageView } from "web-components";

interface IProps {
  data?: PropsFloorMapModel;
}

interface IIntendUse {
  id: number;
  name: string;
  percentage: string;
}

export const FloorMapProjecFullInfor = observer(({ data }: IProps) => {
  const [t, i18n, ready] = useTranslation('real_estate', { keyPrefix: 'detail' });

  const countIntendedUseOtherStay = (item: IIntendUse[]) => {
    let data = item?.filter(item => item?.id !== DATA_PURPOSE_USE_FLOOR.TO_STAY) || []
    return data?.length;
  }

  const countIntendedUse = (item: PurposeUsagesModel[] = []) => {
    if (item) {
      return item?.length;
    }
    return 0;
  }

  const isHaveRoom = (idFloor: Number) => {
    return data?.room_infor?.some(item => item?.floor_id === idFloor)
  }

  const renderByIntendedUse = (item: PurposeUsagesModel[], idFloor: Number) => {
    console.log('isHaveIntenedUseToStay', item)
    //Kiểm tra xem có mục đích là để ở hay không, nếu có thì các mục đích còn lại chỉ còn h-6, còn không có thì chia số lượng, có 1 thì h-full
    let isHaveIntenedUseToStay = item?.some(it => it.id === DATA_PURPOSE_USE_FLOOR.TO_STAY)
    if (isHaveIntenedUseToStay && isHaveRoom(idFloor)) {
      let listDataOtherToStay = item?.filter(it => it.id !== DATA_PURPOSE_USE_FLOOR.TO_STAY)
      return listDataOtherToStay?.length > 0 && <div className="w-full flex flex-row flex-wrap gap-y-1">
        {listDataOtherToStay?.map((it, idx) => {
          if (it.id) {
            return (<div key={idx} className={classNames("w-full flex-none bg-gray-50 flex items-center justify-center text-lxs py-[5px]",
              { "h-full": countIntendedUse(item) === 1 },
              { "h-[24x]": countIntendedUse(item) > 1 }
            )}>{t(it?.name!)} {it?.percentage}%</div>)
          }
          return null;
        })}
      </div>
    }
    return <div className="w-full flex">
      {item?.map((it, idx) => {
        if (it?.id) {
          return (<div
            key={idx}
            style={{ width: `${it.percentage}%` }}
            className={classNames(`h-[84px] flex-none flex items-center justify-center bg-gray-50 text-lxs`,
              { "border-r border-gray-200": idx < item?.length - 1 }
            )}
          >
            {t(it?.name!)} {it?.percentage}%
          </div>)
        }
        return null;
      })}
    </div>

  }

  return <div className="flex flex-col gap-2">
    {(data?.floor_infor && data?.floor_infor?.length > 0) ? data?.floor_infor?.map((item, index) => (
      <div key={index} className="flex gap-1">
        <div className="flex-none w-[58px] min-h-[84px] bg-blue-600 flex items-center justify-center text-white">
          {item?.name}
        </div>
        <div className={classNames("w-full flex flex-col",
          { "gap-1": data?.room_infor?.some(it => it.floor_id === item?.id) },
        )}>
          <div className="w-full grid grid-cols-6 sm:grid-cols-4 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-1">
            {data.room_infor?.flatMap((roomInfo: PropsRoomModel) => {
              return roomInfo.rooms.map((room: PropsRoomUniqueModel) => {
                if (roomInfo?.floor_id === item?.id) {
                  return (<ItemRoom
                    itemRoom={room}
                    categoryName={roomInfo.room_type_name}
                    itemSettingRoom={data.room_setting?.find(it => it.room_category_id === roomInfo.room_category_id && it.room_type_id === it.room_type_id)}
                  />)
                } return;
              })
            })}
          </div>
          {renderByIntendedUse(item?.purpose_usages!, item?.id!)}
        </div>
      </div>
    )) :
      <div className="h-[168px] w-full flex items-center justify-center">
        <span className="text-lmd text-gray-500">{t('there_is_no_information_about_the_floor_plan_yet')}</span>
      </div>
    }

  </div>
})

interface IProps2 {
  itemRoom?: PropsRoomUniqueModel
  itemSettingRoom?: PropsRoomSettingModel
  categoryName?: string
}

export const ItemRoom = observer(({ itemRoom, itemSettingRoom, categoryName }: IProps2) => {
  const [t, i18n, ready] = useTranslation('real_estate', { keyPrefix: 'detail' });

  return <div key={itemRoom?.id} className="h-[84px] p-2 bg-gray-50 flex gap-2">
    <div className="w-[68px] h-[68px] flex-none bg-gray-100">
      {itemRoom?.image_ids && itemRoom?.image_ids?.length > 0
        ?
        <ImageView id={itemRoom?.image_ids?.find(it => it.is_cover)?.id} className="w-full h-full object-cover" />
        :
        <div className="w-full h-full flex items-center justify-center">{itemRoom?.room_name}</div>
      }
    </div>
    <div className="w-full flex flex-col text-lxs text-gray-500 gap-1">
      <span className="text-lmd text-gray-900 font-medium">{itemRoom?.room_name}</span>
      <span>{categoryName}</span>
      <span className="text-blue-600 font-medium">{currencyFormat(itemRoom?.room_price)} {CURRENCY_MONEY.VND}</span>
      <div className="flex item-center justify-between gap-2">
        <span>{itemRoom?.room_area || 0} m2</span>
        <div className="flex gap-1">
          <div className="flex items-center gap-0.5">
            <span>{itemSettingRoom?.bedroom_count}</span>
            <IconBase icon="bed" size={14} color="currentColor" />
          </div>
          <div className="flex items-center gap-0.5">
            <span>{itemSettingRoom?.bathroom_count}</span>
            <IconBase icon="toilet-outline" size={14} color="currentColor" />
          </div>
        </div>
      </div>
    </div>
  </div>
})
