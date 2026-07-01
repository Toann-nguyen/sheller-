import classNames from "classnames";
import { FurnituresModel, PropsFloorMapModel, PropsRoomSettingModel } from "core-model";
import { useCreateProjectSurveyResultContext } from "core-modules";
import { isObject } from "lodash";
import { observer } from "mobx-react";
import { useReducer, useState } from "react";
import { useTranslation } from "react-i18next";
import { ListCheckboxInteriorRoom } from "src/modules/real-estate/containers/modal-create-room/step-1/list-checkbox-interior-room";
import { CheckBox, IconBase, InputEditing } from "web-components";

interface IProps {
  roomTypeIndex: number;
  dataClasses?: any;
}

export const TabsContentDetailRoomCategories = observer(({ roomTypeIndex, dataClasses }: IProps) => {
  const [t] = useTranslation("real_estate", { keyPrefix: "detail" });
  const [tabActive, setTabActive] = useState(1);
  const { dataFloorMap: data } = useCreateProjectSurveyResultContext()
  return (
    <div className="flex w-full h-full">
      <div className="h-full flex flex-col mt-4 ml-2">
        {dataClasses?.map((item, index) => (
          <div key={index} className={classNames("h-8 w-8 flex-none flex border-r", {
            "border-blue-600 text-blue-600": tabActive === item?.id
          })}>
            <span
              onClick={() => setTabActive(item.id)}
              className="h-full w-full flex items-center justify-center transform -rotate-90 cursor-pointer"
            >{item?.name}
            </span>
          </div>
        ))}
      </div>
      {/* {!isHaveRoom(roomTypeIndex, tabActive) && <div className="w-full h-full flex items-center justify-center">
        <span>{t("no_room")}</span>
      </div>} */}
      <ContentTab
        roomCategoryIndex={tabActive}
        roomTypeIndex={roomTypeIndex}
        data={data}
      />
    </div>
  );
});

interface IProps2 {
  roomCategoryIndex: number;
  roomTypeIndex: number;
  data?: PropsFloorMapModel;
}

const ContentTab = observer(({ roomCategoryIndex, roomTypeIndex, data }: IProps2) => {
  const [t] = useTranslation("real_estate", { keyPrefix: "detail" });
  const [, forceUpdate] = useReducer(x => x + 1, 0);

  const renderValueRoomNumber = (roomTypeIndex: number, roomCategoryIndex: number, key_render: string) => {
    let roomSetting = data?.room_setting?.find(item => Number(item?.room_type_id) === Number(roomTypeIndex) && Number(item?.room_category_id) === Number(roomCategoryIndex));
    return isObject(roomSetting) ? roomSetting[key_render] : '';
  }

  const handleChangeValueRoomNumber = (key: string, value: string) => {
    try {
      const updatedData = [...data?.room_setting || []];

      const roomSettingIndex = updatedData.findIndex(item =>
        item.room_type_id === roomTypeIndex && item.room_category_id === roomCategoryIndex
      );

      // Nếu tìm thấy, cập nhật giá trị
      if (roomSettingIndex !== -1) {
        updatedData[roomSettingIndex][key] = parseInt(value) || 0;
      } else {
        // Nếu không tìm thấy, thêm mới
        const newRoomSetting = new PropsRoomSettingModel();
        newRoomSetting.room_type_id = roomTypeIndex;
        newRoomSetting.room_category_id = roomCategoryIndex;
        newRoomSetting[key] = parseInt(value) || 0;
        updatedData.push(newRoomSetting);
      }

      // Cập nhật context với dữ liệu mới
      data!.room_setting = updatedData;
    } catch (err) {
      console.log(err)
    }
  }

  console.log("SETTING", data?.room_setting)

  //Hàm kiểm tra có nội thất hay không
  const isCheckedFurniture = () => {
    let roomSetting = data?.room_setting?.find(item => item?.room_type_id === roomTypeIndex && item?.room_category_id === roomCategoryIndex);
    return isObject(roomSetting) ? roomSetting?.has_furniture : false
    return false
  }

  const toggleCheckBoxFurniture = () => {
    let roomSetting = data?.room_setting?.find(item => item?.room_type_id === roomTypeIndex && item?.room_category_id === roomCategoryIndex);
    if (isObject(roomSetting)) {
      if (!roomSetting.has_furniture) {
        roomSetting.furnitures = []
      }
      roomSetting.has_furniture = !roomSetting.has_furniture;
      forceUpdate()
    }
  }

  const isDisabledCheckFurniture = (): boolean => {
    let roomSetting = data?.room_setting?.find(item => item?.room_type_id === roomTypeIndex && item?.room_category_id === roomCategoryIndex);
    if (isObject(roomSetting)) {
      return roomSetting.has_furniture || false;
    }
    return false;
  }

  const isCheckItemFurniture = (value: FurnituresModel): boolean => {
    let roomSetting = data?.room_setting?.find(item => item?.room_type_id === roomTypeIndex && item?.room_category_id === roomCategoryIndex);
    console.log('roomSetting', roomSetting)
    if (isObject(roomSetting)) {
      return roomSetting.furnitures?.some(it => it.id === value.id) || false;
    }
    return false;
  }

  const onChangeCheckItemFurniture = (value: FurnituresModel): void => {
    let roomSetting = data?.room_setting?.find(item => item?.room_type_id === roomTypeIndex && item?.room_category_id === roomCategoryIndex);
    if (isObject(roomSetting)) {
      console.log('roomSetting', roomSetting)
      if (roomSetting.furnitures?.some(it => it.id === value.id)) {
        roomSetting.furnitures = roomSetting.furnitures.filter(item => item.id !== value.id)
      } else {
        roomSetting.furnitures = [...roomSetting.furnitures || [], value];
      }
    }
    forceUpdate()
  }

  return (
    <div className="px-3 w-full mt-2.5">
      <div className="flex items-center justify-between pb-1.5 border-b border-gray-100">
        <div className="flex items-center gap-x-4">
          <EditingLabel
            value={renderValueRoomNumber(roomTypeIndex, roomCategoryIndex, "bedroom_count")}
            icon="bed"
            label={t('number_of_bedrooms')!}
            onChange={(value) => {
              handleChangeValueRoomNumber("bedroom_count", value)
              forceUpdate()
            }}
          />
          <EditingLabel
            value={renderValueRoomNumber(roomTypeIndex, roomCategoryIndex, "bathroom_count")}
            icon="toilet-outline"
            label={t('number_of_bathrooms')!}
            onChange={(value) => {
              handleChangeValueRoomNumber("bathroom_count", value)
              forceUpdate()
            }}
          />
          <EditingLabel
            value={renderValueRoomNumber(roomTypeIndex, roomCategoryIndex, "room_area")}
            icon="toilet-outline"
            label={t('area')!}
            onChange={(value) => {
              handleChangeValueRoomNumber("room_area", value)
              forceUpdate()
            }}
          />
          <EditingLabel
            value={renderValueRoomNumber(roomTypeIndex, roomCategoryIndex, "room_price")}
            icon="pricing-outline"
            label={t('general_price')!}
            onChange={(value) => {
              handleChangeValueRoomNumber("room_price", value)
              forceUpdate()
            }}
          />
        </div>
        <CheckBox
          size="md"
          label={t('no_furniture')}
          primary
          checked={isCheckedFurniture()}
          onChange={() => toggleCheckBoxFurniture()}
        />
      </div>
      <div className="py-2.5">
        <ListCheckboxInteriorRoom
          disabled={isDisabledCheckFurniture()}
          isChecked={isCheckItemFurniture}
          onChange={onChangeCheckItemFurniture}
        />
      </div>
    </div>
  );
});

interface IProps3 {
  icon?: string;
  label?: string;
  value?: any;
  onChange: (value: string) => void;
}

const EditingLabel = observer((props: IProps3) => {
  return (
    <div className="flex items-center gap-x-2 text-lmd text-gray-900">
      <div className="flex items-center gap-1 flex-none">
        {props?.icon && <IconBase icon={props.icon} size={16} color={"currentColor"} />}
        <span>{props?.label}:</span>
      </div>
      <div className="w-[60px]">
        <InputEditing
          value={props?.value}
          className="text-lmd"
          onChange={value => {
            props.onChange(value || '');
          }}
        />
      </div>
    </div>
  )
})
