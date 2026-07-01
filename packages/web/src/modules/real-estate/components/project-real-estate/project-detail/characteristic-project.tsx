import { CURRENCY_MONEY } from "core-assets";
import { currencyFormat } from "core-common";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { LabelItemProjectDetail } from "src/modules/real-estate/components/project-real-estate/project-detail/label-item-project-detail";
import { Colors } from "web-assets";
import { IconBase, ImageView } from "web-components";

const mockData = [
  {
    id: 2,
    floor_name: "Tầng 1",
    roomData: {
      datas: [{
        img: '/images/room1.png',
        name: 101,
        type: "Studio",
        price: "30000000",
        area: "28m2",
        bed: 2,
        toilet: 2
      },
      {
        img: '/images/room1.png',
        name: 101,
        type: "Studio",
        price: "30000000",
        area: "28m2",
        bed: 2,
        toilet: 2
      },
      {
        img: '/images/room1.png',
        name: 101,
        type: "Studio",
        price: "30000000",
        area: "28m2",
        bed: 2,
        toilet: 2
      },
      {
        img: '/images/room1.png',
        name: 101,
        type: "Studio",
        price: "30000000",
        area: "28m2",
        bed: 2,
        toilet: 2
      },
      {
        img: '/images/room1.png',
        name: 101,
        type: "Studio",
        price: "30000000",
        area: "28m2",
        bed: 2,
        toilet: 2
      },
      {
        img: '/images/room1.png',
        name: 101,
        type: "Studio",
        price: "30000000",
        area: "28m2",
        bed: 2,
        toilet: 2
      },
      {
        img: '/images/room1.png',
        name: 101,
        type: "Studio",
        price: "30000000",
        area: "28m2",
        bed: 2,
        toilet: 2
      },
      {
        img: '/images/room1.png',
        name: 101,
        type: "Studio",
        price: "30000000",
        area: "28m2",
        bed: 2,
        toilet: 2
      },
      {
        img: '/images/room1.png',
        name: 101,
        type: "Studio",
        price: "30000000",
        area: "28m2",
        bed: 2,
        toilet: 2
      }],
      percent: 70
    },
    tmdt: {
      datas: [],
      percent: 30
    }
  }
]

export const CharacteristicProjectComponent = observer(() => {
  const [t, i18n, ready] = useTranslation('real_estate', { keyPrefix: 'detail' });
  return <div className="w-full text-lmd text-gray-700">
    <LabelItemProjectDetail
      icon={"diamond-outline"}
      label={'characteristic'}
    />
    <div className="flex flex-col gap-2 p-3">
      <div className="flex flex-row gap-3 items-center">
        <IconBase
          icon="house-outline"
          size={36}
          color={Colors.gray[500]}
        />
        <div className="flex flex-col gap-1">
          <span className="font-medium">Phòng, nhà trọ</span>
          <span className=" text-gray-500">Dự án/Tài sản có một khu nhà hoặc một tòa nhà</span>
        </div>
      </div>
      <div className="">{t('investment_goals')}: Thuê cho thuê, Tự vận hành khai thác</div>
      <div>{t('rental_form')}: Cho thuê lẻ</div>
      <div className="flex flex-col gap-2 mt-2">
        <span>{t('floor_map')}</span>
        <div className="flex flex-col gap-2">
          <div className="flex gap-1">
            <div className="flex-none w-[58px] h-[84px] bg-blue-600 flex items-center justify-center text-white">
              Tầng G
            </div>
            <div className="w-full bg-gray-50 flex items-center justify-center">
              <span className="text-lxs font-medium">Để xe (100%)</span>
            </div>
          </div>
          <div className="w-full flex gap-1">
            {mockData.map(item => {
              return (
                <>
                  <div className="flex-none w-[58px] bg-blue-600 flex items-center justify-center text-white">
                    {item?.floor_name}
                  </div>
                  <div className="w-full flex flex-col gap-1">
                    <div className="w-full grid grid-cols-6 gap-1">
                      {item?.roomData?.datas?.map(it => (
                        <ItemRoom item={it} />
                      ))}
                    </div>
                    <div className="h-8 w-full bg-gray-50 flex items-center justify-center text-lxs font-medium">TMDV(30%)</div>
                  </div>
                </>
              )
            })}


          </div>
        </div>
      </div>
    </div>
  </div>
})

const ItemRoom = ({ item }) => {
  const [t, i18n, ready] = useTranslation('real_estate', { keyPrefix: 'detail' });

  return <div key={item?.room_id} className="h-[84px] w-1/6 p-2 bg-gray-50 flex gap-2">
    <div className="w-[68px] h-[68px] flex-none bg-gray-100">
      {item?.room_images && item?.room_images?.length > 0
        ?
        <ImageView id={item?.room_images[0]} className="w-full h-full object-cover" />
        :
        <div className="w-full h-full flex items-center justify-center">{item?.room_name}</div>
      }
    </div>
    <div className="w-full flex flex-col text-lxs text-gray-500 gap-1">
      <span className="text-lmd text-gray-900 font-medium">{item?.room_name}</span>
      <span>{t(item?.room_type_name!)}</span>
      <span className="text-blue-600 font-medium">{currencyFormat(item?.room_price) || 0} {CURRENCY_MONEY.VND}</span>
      <div className="flex item-center justify-between gap-2">
        <span>{item?.room_area || 0} m2</span>
        <div className="flex gap-1">
          <div className="flex items-center gap-0.5">
            <span>{item?.bedroom_number}</span>
            <IconBase icon="bed" size={14} color="currentColor" />
          </div>
          <div className="flex items-center gap-0.5">
            <span>{item?.bathroom_number}</span>
            <IconBase icon="toilet-outline" size={14} color="currentColor" />
          </div>
        </div>
      </div>
    </div>
  </div>
}
