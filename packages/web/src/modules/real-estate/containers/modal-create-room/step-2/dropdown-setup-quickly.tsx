import { Dropdown } from "antd";
import { currencyFormat, currencyFormatToInt } from "core-common";
import { PropsRoomModel } from "core-model";
import { makeObservable, observable } from "mobx";
import { observer } from "mobx-react";
import { useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { DropdownSelectByDataCustom } from "src/based/containers/dropdown-select-by-data-custom";
import { OPEN_MODAL_QUICK_SETTING } from "src/modules/real-estate/containers/modal-create-room/step-2/list-room-setting";
import { onChangeToNumber } from "web-common";
import { ButtonBase, IconBase } from "web-components";


class DataQuickApplyModel {
  @observable floor?: any;
  @observable room_type?: any;
  @observable room_category?: any;
  @observable value?: string;

  constructor() {
    makeObservable(this)
  }
}

interface IProps {
  label?: string;
  data?: PropsRoomModel[]
  typeSort: "asc" | "desc";
  sortRoomData: (data: PropsRoomModel[], sortOrder: "asc" | "desc") => PropsRoomModel[],
  isOpen?: boolean;
  setOpen: (value: boolean) => void;
  type: OPEN_MODAL_QUICK_SETTING;
}

export const DropdownSelectQuickly = observer(({ data, label, typeSort, sortRoomData, isOpen, setOpen, type }: IProps) => {
  const [t] = useTranslation("real_estate", { keyPrefix: "detail" });
  const [dataRoomType, setDataRoomType] = useState<any[]>([])
  const [dataFloor, setDataFloor] = useState<any[]>([])
  const [dataRoomCategory, setDataRoomCategory] = useState<any[]>([])
  const [dataApply, setDataApply] = useState<DataQuickApplyModel>(new DataQuickApplyModel())
  useMemo(() => {
    if (data && data.length > 0) {
      // Tạo một Map để lưu trữ các room type unique
      const uniqueRoomTypes = new Map<number, { id?: number; name?: string }>();
      const uniqueCategoryTypes = new Map<number, { id?: number; name?: string }>();
      const uniqueFloor = new Map<number, { id?: number; name?: string }>();

      // Duyệt qua data và thêm các room type vào Map
      data.forEach(item => {
        // Kiểm tra và thêm room type nếu chưa có
        if (!uniqueRoomTypes.has(item.room_type_id!)) {
          uniqueRoomTypes.set(item.room_type_id!, {
            id: item.room_type_id!,
            name: item.room_type_name,
          });
        }

        // Kiểm tra và thêm room category nếu chưa có
        if (!uniqueCategoryTypes.has(item.room_category_id!)) {
          uniqueCategoryTypes.set(item.room_category_id!, {
            id: item.room_category_id!,
            name: item.room_category_name,
          });
        }

        // Kiểm tra và thêm floor nếu chưa có
        if (!uniqueFloor.has(item.floor_id!)) {
          uniqueFloor.set(item.floor_id!, {
            id: item.floor_id!,
            name: item.floor_name,
          });
        }
      });

      // Chuyển Map thành mảng
      setDataRoomType(Array.from(uniqueRoomTypes.values()));
      setDataRoomCategory(Array.from(uniqueCategoryTypes.values()))
      setDataFloor(Array.from(uniqueFloor.values()));
    }
  }, [data]);

  const resetForm = () => {
    setDataApply(new DataQuickApplyModel())
  }

  const onClose = () => {
    setOpen(false)
    resetForm()
  }

  const updateRoomArea = (data: PropsRoomModel[]) => {
    data.forEach((room, index) => {
      const isFloor = room?.floor_id === dataApply.floor?.id
      const isRoomType = room?.room_type_id === dataApply.room_type?.id
      const isRoomCategory = room?.room_category_id === dataApply.room_category?.id
      if (type === OPEN_MODAL_QUICK_SETTING.AREA) {
        //Nếu cả 2 điều kiện là true thì mới update giá trị
        if (isRoomType && isRoomCategory) {
          room?.rooms?.forEach((item2, index2) => {
            item2.room_area = dataApply?.value
          })
        }
        // Nếu chỉ có 1 điều kiện là true thì update giá trị cho tất cả các phòng
        if (isRoomType) {
          room?.rooms?.forEach((item2, index2) => {
            item2.room_area = dataApply?.value
          })
        }
        // Nếu chỉ có 1 điều kiện là true thì update giá trị cho tất cả các phòng
        if (isRoomCategory) {
          room?.rooms?.forEach((item2, index2) => {
            item2.room_area = dataApply?.value
          })
        }
      }
      if (type === OPEN_MODAL_QUICK_SETTING.PRICE) {
        if (isRoomType && isRoomCategory && isFloor) {
          room?.rooms?.forEach((item2, index2) => {
            item2.room_price = dataApply?.value
          })
        }
        if (isRoomType && isRoomCategory) {
          room?.rooms?.forEach((item2, index2) => {
            item2.room_price = dataApply?.value
          })
        }
        if (isRoomType && isFloor) {
          room?.rooms?.forEach((item2, index2) => {
            item2.room_price = dataApply?.value
          })
        }
        if (isRoomCategory && isFloor) {
          room?.rooms?.forEach((item2, index2) => {
            item2.room_price = dataApply?.value
          })
        }

        if (isRoomType) {
          room?.rooms?.forEach((item2, index2) => {
            item2.room_price = dataApply?.value
          })
        }
        if (isRoomCategory) {
          room?.rooms?.forEach((item2, index2) => {
            item2.room_price = dataApply?.value
          })
        }
        if (isFloor) {
          room?.rooms?.forEach((item2, index2) => {
            item2.room_price = dataApply?.value
          })
        }
      }
    });
  };

  const onApply = () => {
    if (data && data?.length > 0) {
      // if (!dataApply.room_type || !dataApply.room_category || !dataApply.value) {
      //   Toast(t("please_fill_out_all_fields"), "info")
      //   return;
      // }
      updateRoomArea(data)
      onClose()
    }
    console.log(data)
  }

  const isTypePrice = () => {
    return type === OPEN_MODAL_QUICK_SETTING.PRICE ? true : false;
  }

  return (
    <Dropdown
      trigger={['click']}
      placement="bottomRight"
      open={isOpen}
      onOpenChange={value => onClose()}
      overlay={<div className="w-[277px] h-auto rounded-sm bg-white shadow-[0_4px_16px_0px_#00000026] text-lmd text-gray-900 flex flex-col">
        <div className="flex-none h-8 px-4 flex items-center font-medium border-b border-gray-100">{label}</div>
        <div id="content" className="w-full flex flex-col gap-3 px-3 py-2 mb-2">
          {isTypePrice() && <div className="flex items-center gap-2">
            <span className="w-[80px] text-end flex-none">{t('floor')}:</span>
            <DropdownSelectByDataCustom
              data={dataFloor || []}
              placeholder={t("select_floor")}
              onSelect={value => dataApply.floor = value}
              value={dataApply.floor}
              isTranslate={false}
            />
          </div>}
          <div className="flex items-center gap-2">
            <span className="w-[80px] text-end flex-none">{t('room_type')}:</span>
            <DropdownSelectByDataCustom
              data={dataRoomType || []}
              placeholder={t("select_room_type")}
              onSelect={value => dataApply.room_type = value}
              value={dataApply.room_type}
              isTranslate={false}
            />
          </div>
          <div className="flex items-center gap-2">
            <span className="w-[80px] text-end flex-none">{t('room_category')}:</span>
            <DropdownSelectByDataCustom
              data={dataRoomCategory || []}
              placeholder={t("select_room_category")}
              onSelect={value => dataApply.room_category = value}
              value={dataApply.room_category}
              isTranslate={true}
            />
          </div>
          <div className="h-4 flex items-center gap-2 mt-3 justify-center tex-md">
            <span>{isTypePrice() ? t('room_price') : t("area")}:</span>
            <input
              value={currencyFormat(Number(dataApply?.value)) || 0}
              className="outline-none border-b border-gray-100 w-[60px] text-end text-lmd focus:border-blue-300"
              onChange={e => dataApply.value = onChangeToNumber(currencyFormatToInt(e.target.value))}
            />
            <span>{isTypePrice() ? "VNĐ" : "m2"} </span>
          </div>
        </div>
        <div className='flex-none h-[52px] w-full flex items-center justify-end space-x-2 px-3 border-t-[1px] border-gray-100'>
          <ButtonBase
            label={t('re_enter') || ''}
            size='xs'
            onClick={() => resetForm()}
            className="rounded-sm"
          />
          <ButtonBase
            template='ActionBlue'
            size='xs'
            label={t('apply') || ''}
            iconLeft="complete"
            className="rounded-sm"
            onClick={() => onApply()}
          />
        </div>
      </div>}
    >
      <button
        onClick={() => setOpen(true)}
        className="flex items-center outline-none text-gray-500 hover:text-blue-400">
        <IconBase icon="edit-outline" size={14} color={"currentColor"} />
      </button>
    </Dropdown>
  );
});
