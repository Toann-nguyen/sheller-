import { PropsFloorMapModel, PropsRoomModel, PropsRoomUniqueModel } from "core-model";
import { runInAction } from "mobx";
import { observer } from "mobx-react";
import { useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { DropdownSelectToQuickName } from "src/modules/real-estate/containers/modal-create-room/step-2/dropdown-select-to-quick-name";
import { ListRoomSetting } from "src/modules/real-estate/containers/modal-create-room/step-2/list-room-setting";
import { Colors } from "web-assets";
import { ButtonBase } from "web-components";

interface IPropsDropdown {
  key?: "FLOOR" | "ROOM_TYPE" | "ROOM_CATEGORY" | "SERIAL",
  isOpen?: boolean;
}

interface IPropsQuickName {
  type?: "FLOOR" | "ROOM_TYPE" | "ROOM_CATEGORY" | "SERIAL",
  value?: any;
}

interface IProps {
  setOpenModal: (value: boolean) => void;
  data?: PropsFloorMapModel;
}

export const ContentCreateRoomStep2 = observer(({ data, setOpenModal }: IProps) => {
  const [t] = useTranslation("real_estate", { keyPrefix: "detail" });
  const [isOpenManyModal, setOpenManyModal] = useState<IPropsDropdown>({
    key: undefined,
    isOpen: false
  })
  const [dataQuickName, setDataQuickName] = useState<IPropsQuickName[]>([])

  console.log("DATAAAAA", data)
  useMemo(() => {
    setDataQuickName([
      { type: "FLOOR", value: { id: 1, label: t('floor_code'), color: Colors.blue[600] } },
      { type: "ROOM_TYPE", value: { id: 2, label: t('no_have'), color: Colors.gray[700] } },
      { type: "ROOM_CATEGORY", value: { id: 2, label: t('no_have'), color: Colors.gray[700] } },
      { type: "SERIAL", value: { id: 3, label: 'XX', color: Colors.gray[700] } }
    ])
  }, [])

  const dataQuickNameFloor = [
    { id: 1, label: t('floor_code'), color: "text-blue-600" },
    { id: 2, label: t('no_have'), color: "text-gray-700" }
  ]

  const dataQuickNameRoomType = [
    { id: 1, label: t('room_type'), color: "text-green-600" },
    { id: 2, label: t('no_have'), color: "text-gray-700" }
  ]

  const dataQuickNameRoomCategory = [
    { id: 1, label: t('room_category'), color: "text-purple-500" },
    { id: 2, label: t('no_have'), color: "text-gray-700" }
  ]

  const dataQuickNameRoomSerial = [
    { id: 1, label: 'XXXX', color: "text-gray-700" },
    { id: 2, label: 'XXX', color: "text-gray-700" },
    { id: 3, label: 'XX', color: "text-gray-700" }
  ]

  const [typeSort, setTypeSort] = useState<"desc" | "asc">("asc")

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

  // Hàm Logic hiển thị TÊN MẪU
  const renderSampleRoomName = () => {
    // Tìm từng phần của tên mẫu từ `dataQuickName`
    const floor = dataQuickName.find(item => item.type === "FLOOR")?.value;
    const roomType = dataQuickName.find(item => item.type === "ROOM_TYPE")?.value;
    const roomCategory = dataQuickName.find(item => item.type === "ROOM_CATEGORY")?.value;
    const serial = dataQuickName.find(item => item.type === "SERIAL")?.value;

    let sampleFloor: React.ReactNode = undefined
    let sampleRoomType: React.ReactNode = undefined
    let samepleRoomCategory: React.ReactNode = undefined
    let sampleSerial: React.ReactNode = undefined
    if (floor?.id === 1) {
      sampleFloor = <span className={"text-blue-600"}>{1}</span>
    }
    if (roomType?.id === 1) {
      sampleRoomType = <span className={roomType?.color}>{"Studio"}</span>
    }
    if (roomCategory?.id === 1) {
      samepleRoomCategory = <span className={roomCategory?.color}>{"S"}</span>
    }
    if (serial?.id === 1) {
      sampleSerial = <span className={serial?.color}>{"0001"}</span>
    } else if (serial?.id === 2) {
      sampleSerial = <span className={serial?.color}>{"001"}</span>
    } else {
      sampleSerial = <span className={serial?.color}>{"01"}</span>
    }
    // Tạo ra nội dung để hiển thị với màu sắc tương ứng
    return (
      <div className="w-full flex justify-center text-[24px] leading-[24px] font-medium mt-2">
        {sampleFloor} {sampleRoomType} {samepleRoomCategory} {sampleSerial}
      </div>
    );
  };

  const renderQuickName = (
    floorCode: string,
    roomType: string,
    roomCategory: string,
    index: number // Add index parameter
  ) => {
    let sampleFloor = dataQuickName.find(item => item.type === "FLOOR")?.value;
    let sampleRoomType = dataQuickName.find(item => item.type === "ROOM_TYPE")?.value;
    let sampleRoomCategory = dataQuickName.find(item => item.type === "ROOM_CATEGORY")?.value;
    let sampleSerial = dataQuickName.find(item => item.type === "SERIAL")?.value;

    let floorCodeOutput = '';
    let roomTypeOutput = '';
    let roomCategoryOutput = '';
    let serialOutput = '';

    if (sampleFloor?.id === 1) {
      floorCodeOutput = floorCode; // Dữ liệu mã tầng
    }

    if (sampleRoomType?.id === 1) {
      roomTypeOutput = t(roomType); // Dữ liệu loại phòng
    }

    if (sampleRoomCategory?.id === 1) {
      roomCategoryOutput = roomCategory; // Dữ liệu hạng phòng
    }

    // Xử lý số thứ tự với định dạng XX
    if (sampleSerial?.id === 1) {
      serialOutput = (index + 1).toString().padStart(4, '0'); // Đảm bảo 4 chữ số, ví dụ "0001"
    } else if (sampleSerial?.id === 2) {
      serialOutput = (index + 1).toString().padStart(3, '0'); // Đảm bảo 3 chữ số, ví dụ "001"
    } else {
      serialOutput = (index + 1).toString().padStart(2, '0'); // Đảm bảo 2 chữ số, ví dụ "01"
    }

    return `${floorCodeOutput}${roomTypeOutput}${roomCategoryOutput}${serialOutput}`?.replace(/\s+/g, '');
  };

  const handleSetQuickName = () => {
    runInAction(() => {
      const updatedRooms = updateRoomNames(data!.room_infor);

      // Sử dụng `replace` để thay đổi dữ liệu mà MobX có thể theo dõi
      data!.room_infor = updatedRooms
    });
  };


  const updateRoomNames = (data: PropsRoomModel[]): PropsRoomModel[] => {
    let serialCounter = 0; // Initialize a serial counter

    return sortRoomData(data, typeSort).map((room) => {
      const { floor_code, room_type_name, room_category_name, rooms: roomList, setRoomUnique } = room;

      const updatedRooms = roomList?.map((item2) => {
        const newRoomUnique = new PropsRoomUniqueModel();

        // Call renderQuickName with the current serialCounter
        const roomName = renderQuickName(floor_code!, room_type_name!, room_category_name!, serialCounter);

        // Increment the counter for the next room
        serialCounter++;

        return Object.assign(newRoomUnique, { ...item2, room_name: roomName });
      }) || [];

      return {
        ...room,
        rooms: updatedRooms,
        setRoomUnique: setRoomUnique,
      };
    });
  };
  return (
    <div className="w-full h-full text-lmd text-gray-900">
      <div className="h-[146px] flex flex-row">
        <div className="w-[540px] flex-none p-4 flex flex-col gap-2">
          <span className="font-medium">{t('quick_naming')}</span>
          <div className="flex items-center font-medium gap-4 mt-1">
            <div className="w-[76px] flex-none"></div>
            <div className="w-[94px] flex-none">{t('floor')}</div>
            <div className="w-[94px] flex-none">{t('room_type')}</div>
            <div className="w-[94px] flex-none">{t('room_category')}</div>
            <div className="w-[94px] flex-none">{t('serial_short')}</div>
          </div>
          <div className="flex items-center gap-4">
            <div className="w-[76px] flex-none font-medium">{t('room_name')} =</div>
            <div className="w-[94px] flex-none text-blue-600">
              {<DropdownSelectToQuickName
                isOpen={isOpenManyModal.key === "FLOOR" && isOpenManyModal.isOpen === true}
                setOpen={value => setOpenManyModal({ key: "FLOOR", isOpen: value })}
                value={dataQuickName?.find(it => it.type === "FLOOR")?.value!}
                listData={dataQuickNameFloor}
                onSelect={value => setDataQuickName(prev => {
                  let newData = prev.filter(item => item?.type != "FLOOR")
                  return [...newData, { type: "FLOOR", value: value }]
                })}
              />}
            </div>
            <div className="w-[94px] flex-none">
              {<DropdownSelectToQuickName
                isOpen={isOpenManyModal.key === "ROOM_TYPE" && isOpenManyModal.isOpen === true}
                setOpen={value => setOpenManyModal({ key: "ROOM_TYPE", isOpen: value })}
                value={dataQuickName?.find(it => it.type === "ROOM_TYPE")?.value!}
                listData={dataQuickNameRoomType}
                onSelect={value => setDataQuickName(prev => {
                  let newData = prev.filter(item => item?.type != "ROOM_TYPE")
                  return [...newData, { type: "ROOM_TYPE", value: value }]
                })}
              />}
            </div>
            <div className="w-[94px] flex-none">
              {<DropdownSelectToQuickName
                isOpen={isOpenManyModal.key === "ROOM_CATEGORY" && isOpenManyModal.isOpen === true}
                setOpen={value => setOpenManyModal({ key: "ROOM_CATEGORY", isOpen: value })}
                value={dataQuickName?.find(it => it.type === "ROOM_CATEGORY")?.value!}
                listData={dataQuickNameRoomCategory}
                onSelect={value => setDataQuickName(prev => {
                  let newData = prev.filter(item => item?.type != "ROOM_CATEGORY")
                  return [...newData, { type: "ROOM_CATEGORY", value: value }]
                })}
              />}
            </div>
            <div className="w-[94px] flex-none">
              {<DropdownSelectToQuickName
                isOpen={isOpenManyModal.key === "SERIAL" && isOpenManyModal.isOpen === true}
                setOpen={value => setOpenManyModal({ key: "SERIAL", isOpen: value })}
                value={dataQuickName?.find(it => it.type === "SERIAL")?.value!}
                listData={dataQuickNameRoomSerial}
                onSelect={value => setDataQuickName(prev => {
                  let newData = prev.filter(item => item?.type != "SERIAL")
                  return [...newData, { type: "SERIAL", value: value }]
                })}
              />}
            </div>
          </div>
          <div className="w-full flex justify-end mt-1">
            <ButtonBase
              template="ActionBlueOutline"
              size="xs"
              label={t('quick_naming')!}
              className="rounded-sm"
              onClick={() => handleSetQuickName()}
            />
          </div>
        </div>
        <div className="w-full bg-orange-50 my-4 mr-4 rounded-sm">
          <div className="p-3">
            {t('the_sample_room_name_will_be_of_the_form')}
          </div>
          {renderSampleRoomName()}
        </div>
      </div>
      <ListRoomSetting
        data={data?.room_infor}
        sortRoomData={sortRoomData}
        typeSort={typeSort}
        setTypeSort={setTypeSort}
      />
    </div>
  )
})
