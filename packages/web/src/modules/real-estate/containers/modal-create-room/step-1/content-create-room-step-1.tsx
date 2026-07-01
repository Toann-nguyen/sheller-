import { PropsFloorMapModel, PropsRoomModel } from "core-model";
import { DATA_PURPOSE_USE_FLOOR } from "core-server";
import { isObject } from "lodash";
import { observer } from "mobx-react";
import { useReducer, useState } from "react";
import { useTranslation } from "react-i18next";
import { useParams } from "react-router-dom";
import { ContentBottomModalCreateRoom } from "src/modules/real-estate/containers/modal-create-room/step-1/content-bottom";
import { DropdownAddRoomToCreate } from "src/modules/real-estate/containers/modal-create-room/step-1/dropdown-add-room-to-create";

interface IProps2 {
  setOpenModal: (value: boolean) => void;
  data?: PropsFloorMapModel;
  dataClassTypeModel?: any;
}

export const mockRoomCategories = [
  {
    id: 1,
    name: 'S',
    code: 'category_S',
    create_by_id: 101,
  },
  {
    id: 2,
    name: 'A',
    code: 'category_A',
    create_by_id: 102,
  },
  {
    id: 3,
    name: 'B',
    code: 'category_B',
    create_by_id: 103,
  },
  {
    id: 4,
    name: 'C',
    code: 'category_C',
    create_by_id: 104,
  },
  {
    id: 5,
    name: 'D',
    code: 'category_D',
    create_by_id: 105,
  },
];

export const ContentCreateRoomStep1 = observer(({ setOpenModal, data, dataClassTypeModel }: IProps2) => {
  const [t] = useTranslation("real_estate", { keyPrefix: "detail" });
  const [isOpenSettingRoom, setOpenSettingRoom] = useState(false);
  const [, forceUpdate] = useReducer(x => x + 1, 0);

  const { id } = useParams();

  // Dữ liệu giả lập cho CreateRoomProjectSurvey
  const renderValurRoomNumber = (floorIndex: number, roomTypeIndex: number, roomCategoryIndex: number) => {
    let rs1 = data?.room_infor?.filter(item => item.floor_id === floorIndex) || undefined
    if (rs1 && rs1?.length > 0) {
      let rs2 = rs1?.find(item => item.room_type_id === roomTypeIndex && item.room_category_id === roomCategoryIndex)
      if (isObject(rs2)) {
        return rs2?.room_total
      }
    }
    return '';
  }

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

  const handleRoomNumberChange = (floorItem, typeItem, catItem, value: string) => {
    const updatedData = [...(data?.room_infor || [])];

    // Filter out the rooms related to the selected floor
    let roomList = updatedData.filter(item => item.floor_id === floorItem.id);

    console.log('roomList', roomList);
    if (roomList.length > 0) {
      // Kiểm tra xem phòng đã tồn tại hay chưa
      let roomDetail = roomList.find(
        item => item.room_type_id === typeItem.id && item.room_category_id === catItem.id
      );

      if (roomDetail) {
        // Nếu phòng đã tồn tại, cập nhật số phòng
        roomDetail.room_total = parseInt(value) || 0;
        roomDetail.setRoomUnique(Number(value))
      } else {
        // Nếu phòng chưa tồn tại, tạo mới
        const newRoomDetail = new PropsRoomModel();
        newRoomDetail.id = `${floorItem?.id}${typeItem?.name}${catItem?.name}`
        newRoomDetail.floor_id = floorItem?.id;
        newRoomDetail.floor_code = floorItem?.code
        newRoomDetail.floor_name = floorItem?.name;
        newRoomDetail.room_type_id = typeItem.id;
        newRoomDetail.room_type_name = typeItem.name;
        newRoomDetail.room_category_id = catItem.id;
        newRoomDetail.room_category_name = catItem.name;
        newRoomDetail.room_total = parseInt(value) || 0;
        newRoomDetail.setRoomUnique(Number(value))
        updatedData.push(newRoomDetail);
      }
    } else {
      // Nếu tầng chưa tồn tại, tạo mới
      const newRoomDetail = new PropsRoomModel();
      newRoomDetail.id = `${floorItem?.id}${typeItem?.name}${catItem?.name}`
      newRoomDetail.floor_id = floorItem.id;
      newRoomDetail.floor_code = floorItem?.code
      newRoomDetail.floor_name = floorItem.name;
      newRoomDetail.room_type_id = typeItem.id;
      newRoomDetail.room_type_name = typeItem.name;
      newRoomDetail.room_category_id = catItem.id;
      newRoomDetail.room_category_name = catItem.name;
      newRoomDetail.room_total = parseInt(value) || 0;
      newRoomDetail.setRoomUnique(Number(value))

      updatedData.push(newRoomDetail);
    }

    // Update the data state and force re-render
    data!.room_infor = sortRoomData(updatedData)
    // forceUpdate();
  };

  // Hàm kiểm tra xem có được phép edit phòng không
  function checkUsage(data) {
    const item = data.find(item => item.id === DATA_PURPOSE_USE_FLOOR.TO_STAY);
    if (item && parseFloat(item.percentage) > 0) {
      return true;
    }
    // Nếu không có hoặc percentage <= 0
    return false;
  }
  return (
    <div className="h-full w-full overflow-y-auto text-lmd">
      <div className="flex flex-row">
        <div className="flex-none w-[120px] flex flex-col font-medium">
          <div className="w-full h-[96px] flex items-center px-4 border-b border-r border-gray-100">
            {t('position')}
          </div>
          {data?.floor_infor?.map((item, index) => (
            <div key={index} className="w-full h-8 flex items-center px-4 border-b border-r border-gray-100">
              {item?.name}
            </div>
          ))}
        </div>
        <div className="w-[780px] flex flex-col">
          <div className="w-full h-8 px-4 flex items-center justify-between border-b border-gray-100">
            <div className=""></div>
            <div className="font-medium">{t('room_type_and_room_category')}</div>
            <div className="">
              <DropdownAddRoomToCreate
                isOpen={isOpenSettingRoom}
                setOpen={setOpenSettingRoom}
              />
            </div>
          </div>
          <div className="w-full flex overflow-x-auto">
            {dataClassTypeModel?.propRoomTypes?.map((typeItem, idx1) => (
              <div key={idx1} className="w-[300px] flex-none flex flex-col font-medium">
                <div className="w-full h-8 flex items-center justify-center gap-1 px-4 border-b border-r border-gray-100">
                  <span>{typeItem?.name}</span>
                  <span className="font-normal text-gray-700">(00)</span>
                </div>
                <div className="w-full grid grid-cols-5">
                  {dataClassTypeModel?.propRoomClasses?.map((catItem, idx2) => (
                    <div key={idx2} className="flex flex-col">
                      <div className="h-8 flex items-center justify-center border-b border-r border-gray-100">{catItem?.name}</div>
                      {data?.floor_infor?.map((floorItem, idx3) => {
                        return (
                          <div key={idx3} className="w-full h-8 px-3 flex items-center justify-center border-b border-r border-gray-100 font-normal">
                            <input
                              value={renderValurRoomNumber(floorItem.id!, typeItem.id, catItem.id) || ''}
                              onChange={(e) => {
                                handleRoomNumberChange(floorItem, typeItem, catItem, e.target.value)
                                forceUpdate()
                              }}
                              className="w-full text-center outline-none focus:border-b focus:border-blue-600"
                              disabled={!checkUsage(floorItem?.purpose_usages)}
                            />
                          </div>
                        )
                      })}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="w-full mt-4">
        <ContentBottomModalCreateRoom dataClassTypeModel={dataClassTypeModel}/>
      </div>
    </div>
  );
});

// data.find(f => f.floor_id === it3.id)?.room_detail?.[idx2]?.room_number || ''
