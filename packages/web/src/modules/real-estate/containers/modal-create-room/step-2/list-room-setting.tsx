import { CURRENCY_MONEY } from "core-assets";
import { currencyFormat, currencyFormatToInt } from "core-common";
import { PropsRoomModel } from "core-model";
import { action, makeObservable, observable } from "mobx";
import { observer } from "mobx-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { DropdownSelectQuickly } from "src/modules/real-estate/containers/modal-create-room/step-2/dropdown-setup-quickly";
import { ToolbarListRoomCustom } from "src/modules/real-estate/containers/modal-create-room/step-2/toolbar-list-room-custom";
import { onChangeToNumber } from "web-common";
import { IconBase } from "web-components";

export enum OPEN_MODAL_QUICK_SETTING {
  AREA = 1,
  PRICE = 2
}

interface IProps {
  data?: PropsRoomModel[];
  sortRoomData: (data: PropsRoomModel[], sortOrder: "asc" | "desc") => PropsRoomModel[],
  typeSort: "asc" | "desc";
  setTypeSort: (updater: (prev: "asc" | "desc") => "asc" | "desc") => void;
}

// Định nghĩa kiểu cho các chi tiết phòng
class RoomDetail {
  @observable id?: string;
  @observable floor_name: string | undefined;
  @observable floor_code: string | undefined;
  @observable room_type_name: string | undefined;
  @observable room_category_name: string | undefined;
  @observable room_name?: string;
  @observable room_area?: string;
  @observable room_price?: string;
  @observable serial?: number;

  constructor() {
    makeObservable(this);
  }

  @action setRoomArea(area: string) {
    this.room_area = area;
  }

  @action setRoomPrice(price: string) {
    this.room_price = price;
  }
}

export const ListRoomSetting = observer(({ data, sortRoomData, typeSort, setTypeSort }: IProps) => {
  const [t] = useTranslation("real_estate", { keyPrefix: "detail" });
  const [isOpenModalQuickSetting, setOpenModalQuickSetting] = useState<{
    key?: OPEN_MODAL_QUICK_SETTING,
    isOpen: boolean;
  }>({
    key: undefined,
    isOpen: false
  });

  console.log("data", data);
  return (
    <div className="w-full h-full">
      <ToolbarListRoomCustom/>
      <div className="w-full h-9 flex border-b border-gray-100 font-medium">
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
          <DropdownSelectQuickly
            label={t("quickly_enter_area")!}
            data={data}
            sortRoomData={sortRoomData}
            typeSort={typeSort}
            isOpen={isOpenModalQuickSetting?.key === OPEN_MODAL_QUICK_SETTING.AREA && isOpenModalQuickSetting.isOpen === true}
            setOpen={(value) => setOpenModalQuickSetting({ key: OPEN_MODAL_QUICK_SETTING.AREA, isOpen: value })}
            type={OPEN_MODAL_QUICK_SETTING.AREA}
          />
        </div>
        <div className="w-[135px] h-full flex gap-2 px-3 items-center justify-end">
          <span> {t('price')} ({CURRENCY_MONEY.VND})</span>
          <DropdownSelectQuickly
            label={t("quickly_enter_room_rates")!}
            data={data}
            sortRoomData={sortRoomData}
            typeSort={typeSort}
            isOpen={isOpenModalQuickSetting?.key === OPEN_MODAL_QUICK_SETTING.PRICE && isOpenModalQuickSetting.isOpen === true}
            setOpen={(value) => setOpenModalQuickSetting({ key: OPEN_MODAL_QUICK_SETTING.PRICE, isOpen: value })}
            type={OPEN_MODAL_QUICK_SETTING.PRICE}
          />
        </div>
      </div>
      <div className="w-full h-[282px] overflow-y-auto">
        {data && (() => {
          let serial = 1; // Đặt serial ở đây để bắt đầu từ 1 và tăng dần cho toàn bộ danh sách
          return sortRoomData(data, typeSort)?.map((roomDetail) => {
            return roomDetail?.rooms?.map((item2) => {
              const currentSerial = serial++; // Tăng serial và lấy giá trị hiện tại
              return (
                <div key={currentSerial} className="w-full h-9 flex border-b border-gray-100">
                  <div className="w-[67px] flex-none h-full flex px-4 items-center">
                    {currentSerial} {/* Hiển thị số thứ tự */}
                  </div>
                  <div className="w-[90px] flex-none h-full flex px-3 items-center">
                    {roomDetail.floor_name}
                  </div>
                  <div className="w-[90px] flex-none h-full flex px-3 items-center">
                    {roomDetail.floor_code}
                  </div>
                  <div className="w-[135px] flex-none h-full flex px-3 items-center">
                    {roomDetail.room_type_name}
                  </div>
                  <div className="w-[113px] flex-none h-full flex px-3 items-center">
                    {roomDetail.room_category_name}
                  </div>
                  <div className="w-[135px] flex-none h-full flex px-3 items-center">
                    <input
                      value={item2.room_name}
                      placeholder={t('enter_room_name')!}
                      className="w-full outline-none placeholder:font-normal placeholder:text-gray-500 placeholder:opacity-0 focus:placeholder:opacity-100 focus:border-b border-blue-300"
                      onChange={e => {
                        item2.room_name = e.target.value;
                      }}
                    />
                  </div>
                  <div className="w-[135px] flex-none h-full flex px-3 items-center">
                    <input
                      value={currencyFormat(Number(item2.room_area))}
                      placeholder={t('enter_area')!}
                      className="w-full outline-none placeholder:font-normal placeholder:text-gray-500 placeholder:opacity-0 focus:placeholder:opacity-100 focus:border-b border-blue-300"
                      onChange={e => {
                        item2.room_area = onChangeToNumber(currencyFormatToInt(e.target.value))!;
                      }}
                    />
                  </div>
                  <div className="w-[135px] h-full flex px-3 items-center justify-end">
                    <input
                      value={currencyFormat(Number(item2.room_price))}
                      placeholder={t('enter_room_price')!}
                      className="w-full outline-none placeholder:font-normal placeholder:text-gray-500 placeholder:opacity-0 focus:placeholder:opacity-100 focus:border-b border-blue-300 text-end"
                      onChange={e => {
                        item2.room_price = onChangeToNumber(currencyFormatToInt(e.target.value))!;
                      }}
                    />
                  </div>
                </div>
              );
            });
          });
        })()}
      </div>
    </div>
  );
});
