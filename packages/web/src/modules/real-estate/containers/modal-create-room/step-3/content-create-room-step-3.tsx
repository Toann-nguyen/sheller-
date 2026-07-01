import { CURRENCY_MONEY } from "core-assets";
import { currencyFormat } from "core-common";
import { PropsRoomModel } from "core-model";
import { useCreateProjectSurveyResultContext } from "core-modules";
import { observer } from "mobx-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { ToolbarListRoomCustom } from "src/modules/real-estate/containers/modal-create-room/step-2/toolbar-list-room-custom";
import { IconBase } from "web-components";

interface IProps {
  setOpenModal: (value: boolean) => void;
  data?: PropsRoomModel[];
}

const furnituresCatalog: any[] = [
  { id: 1, icon_name: 'bed', name: 'Giường', quantity: 1 },
  { id: 2, icon_name: 'wardrobe', name: 'Tủ', quantity: 1 },
  { id: 3, icon_name: 'sofa', name: 'Sofa', quantity: 1 },
  { id: 4, icon_name: 'table', name: 'Bàn', quantity: 1 },
  { id: 5, icon_name: 'chair', name: 'Ghế', quantity: 1 },
  { id: 6, icon_name: 'desk', name: 'Bàn làm việc', quantity: 1 },
  { id: 7, icon_name: 'lamp', name: 'Đèn', quantity: 1 },
  { id: 8, icon_name: 'tv', name: 'Tivi', quantity: 1 },
  { id: 9, icon_name: 'fridge', name: 'Tủ lạnh', quantity: 1 },
  { id: 10, icon_name: 'microwave', name: 'Lò vi sóng', quantity: 1 },
];

export const ContentCreateRoomStep3 = observer(({ data, setOpenModal }: IProps) => {
  const [t] = useTranslation("real_estate", { keyPrefix: "detail" });
  const [typeSort, setTypeSort] = useState<"desc" | "asc">("asc")
  const { dataFloorMap } = useCreateProjectSurveyResultContext()
  const sortRoomData = (
    data: PropsRoomModel[],
    sortOrder: "asc" | "desc" = "asc"
  ): PropsRoomModel[] => {
    const compare = (a: number | undefined, b: number | undefined): number => {
      const valA = a ?? -1; // Nếu a undefined thì gán giá trị mặc định là -1
      const valB = b ?? -1; // Nếu b undefined thì gán giá trị mặc định là -1
      if (sortOrder === "asc") {
        return valA - valB;
      } else {
        return valB - valA;
      }
    };

    // Sử dụng slice() để tạo bản sao của mảng trước khi sắp xếp
    return data.slice().sort((a, b) => {
      const floorCompare = compare(a.floor_id, b.floor_id);
      if (floorCompare !== 0) return floorCompare;

      const roomTypeCompare = compare(a.room_type_id, b.room_type_id);
      if (roomTypeCompare !== 0) return roomTypeCompare;

      return compare(a.room_category_id, b.room_category_id);
    });
  };

  const getTotalRooms = (data: PropsRoomModel[]): number => {
    return data.reduce((total, roomInfo) => total + roomInfo.rooms.length, 0);
  };

  return (
    <div className="flex flex-col w-full h-full text-lmd text-gray-900">
      <ToolbarListRoomCustom count={getTotalRooms(data!)} />
      <div className="flex-none w-full h-9 flex border-b border-gray-100 font-medium">
        <div className="w-[67px] h-full flex px-4 items-center">
          {t('serial_short')}
        </div>
        <div className="w-[90px] h-full flex gap-1.5 px-3 items-center">
          <span>{t('floor')}</span>
          <button
            onClick={() => setTypeSort(prev => (prev === "asc" ? "desc" : "asc"))}
            className="outline-none flex items-center text-gray-500 hover:text-blue-400">
            <IconBase icon="updownarrow-outline" size={14} color={"currentColor"} />
          </button>
        </div>
        <div className="w-[90px] h-full flex px-3 items-center">
          {t('floor_code')}
        </div>
        <div className="w-[135px] h-full flex px-3 items-center">
          {t('room_type')}
        </div>
        <div className="w-[113px] h-full flex px-3 items-center">
          {t('room_category')}
        </div>
        <div className="w-[135px] h-full flex px-3 items-center">
          {t('room_name')}
        </div>
        <div className="w-[135px] h-full flex gap-2 px-3 items-center">
          <span>{t('area')} (m2)</span>
        </div>
        <div className="w-[135px] h-full flex gap-2 px-3 items-center justify-end">
          <span> {t('price')} ({CURRENCY_MONEY.VND})</span>
        </div>
      </div>
      <div className="min-h-0 w-full h-full overflow-y-auto">
        {data && (() => {
          let serial = 1; // Đặt serial ở đây để bắt đầu từ 1 và tăng dần cho toàn bộ danh sách
          return sortRoomData(data, typeSort)?.map((roomDetail) => {
            return roomDetail?.rooms?.map((item2) => {
              const currentSerial = serial++; // Tăng serial và lấy giá trị hiện tại
              return (
                <div key={currentSerial} className="w-full h-9 flex border-b border-gray-100">
                  <div className="w-[67px] h-full flex px-4 items-center">
                    {currentSerial}
                  </div>
                  <div className="w-[90px] h-full flex px-3 items-center">
                    {roomDetail?.floor_name}
                  </div>
                  <div className="w-[90px] h-full flex px-3 items-center">
                    {roomDetail?.floor_code}
                  </div>
                  <div className="w-[135px] h-full flex px-3 items-center">
                    {roomDetail?.room_type_name}
                  </div>
                  <div className="w-[113px] h-full flex px-3 items-center">
                    {roomDetail?.room_category_name}
                  </div>
                  <div className="w-[135px] h-full flex px-3 items-center">
                    <span>{item2?.room_name}</span>
                  </div>
                  <div className="w-[135px] h-full flex px-3 items-center">
                    <span>{currencyFormat(Number(item2.room_area))}</span>
                  </div>
                  <div className="w-[135px] h-full flex px-3 items-center justify-end">
                    <span>{currencyFormat(Number(item2.room_price))}</span>
                  </div>
                </div>
              );
            });
          });
        })()}
      </div>
    </div>
  )
})
