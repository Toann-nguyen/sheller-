import { Modal } from "antd";
import { ProjectSurveyResultStructureModel, PropsFloorMapModel, PropsFloorModel, PropsRoomModel, PropsRoomSettingModel, PropsRoomUniqueModel, PurposeUsagesModel } from "core-model";
import { useCreateProjectSurveyResultContext } from "core-modules";
import { makeObservable, observable } from "mobx";
import { observer } from "mobx-react";
import { useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { ContentCreateRoomStep1 } from "src/modules/real-estate/containers/modal-create-room/step-1/content-create-room-step-1";
import { StepTrackbarCreateRoom } from "src/modules/real-estate/containers/modal-create-room/step-trackbar-create-room";
import { Colors } from "web-assets";
import { ButtonBase, IconBase } from "web-components";
import './modal-create-room.css';
import { ContentCreateRoomStep2 } from "./step-2/content-create-room-step-2";
import { ContentCreateRoomStep3 } from "./step-3/content-create-room-step-3";

interface IProps {
  isOpenModal?: boolean;
  setOpenModal: (value: boolean) => void;
  data?: PropsFloorMapModel;
}

class DataClassTypeModel {
  @observable propRoomTypes: any[] = []
  @observable propRoomClasses: any[] = []
  constructor() {
    makeObservable(this)
  }
}

export const ModalCreateRoomContainer = observer(({ isOpenModal, setOpenModal, data }: IProps) => {
  const [t] = useTranslation("real_estate", { keyPrefix: "detail" });
  const [step, setStep] = useState(1)
  const { data: dataCreate, onUpdate, onCreateRooms, getPropRoomClasses, getPropRoomTypes } = useCreateProjectSurveyResultContext()
  const [dataClassTypeModel, setdataClassTypeModel] = useState<DataClassTypeModel>(new DataClassTypeModel())

  useMemo(async () => {
    dataClassTypeModel.propRoomTypes = await getPropRoomTypes();
    dataClassTypeModel.propRoomClasses = await getPropRoomClasses()
  }, [])

  const findRoomSetting = (room_category_id: number, room_type_id: number) => {
    return data?.room_setting?.find(rs => rs.room_category_id === room_category_id && rs.room_type_id === room_type_id)
  }

  const transformData = (
    floor_infor: PropsFloorModel[], // Dữ liệu đầu vào của bạn
    room_infor: PropsRoomModel[],
    room_setting: PropsRoomSettingModel[]
  ): any[] => {
    return floor_infor.map((floor: PropsFloorModel) => {
      const floorInfo = floor;
      const floorItems: ProjectSurveyResultStructureModel[] = [];

      // Chuyển đổi phòng từ room_infor
      room_infor.forEach((room: PropsRoomModel) => {
        if (room.floor_id === floor.id) {
          const roomInfo = room.rooms.map((r: PropsRoomUniqueModel) => ({
            prop_item_type: 2, // Phòng
            name: r.room_name,
            metadata: {
              code: r.id,
              area: r.room_area,
              area_unit: 'm2',
              room_type_id: room.room_type_id,
              room_type_name: room.room_type_name,
              room_class_id: room.room_category_id,
              room_class_name: room.room_category_name,
              price: r.room_price,
              currency: 'VND',
              image_ids: r.image_ids?.map((it) => it.id),
              cover_image_id: r.image_ids?.length ? r.image_ids?.find(it => it.is_cover)?.id : null,
              bedroom_count: findRoomSetting(room.room_category_id ?? 0, room.room_type_id ?? 0)?.bedroom_count, // Giả định số lượng phòng ngủ
              bathroom_count: findRoomSetting(room.room_category_id ?? 0, room.room_type_id ?? 0)?.bathroom_count, // Giả định số lượng phòng tắm
              has_furniture: findRoomSetting(room.room_category_id ?? 0, room.room_type_id ?? 0)?.has_furniture, // Giả định phòng có đồ nội thất
              furnitures: findRoomSetting(room.room_category_id ?? 0, room.room_type_id ?? 0)?.furnitures?.map((furniture: any) => ({
                id: furniture.id,
                name: furniture.name,
                icon_name: furniture.icon_name,
              })), // Giả định danh sách đồ nội thất
            },
            items: [], // Add empty items array to match ProjectSurveyResultStructureModel type
          }));
          floorItems.push(...roomInfo as ProjectSurveyResultStructureModel[]);
        }
      });

      return {
        prop_item_type: 1, // Tầng
        name: floor.name,
        metadata: {
          code: floorInfo.code,
          area: floorInfo.area,
          area_unit: 'm2',
          purpose_usages: floorInfo.purpose_usages?.map((usage: PurposeUsagesModel) => ({
            id: usage.id,
            name: usage.name,
            percentage: usage.percentage,
          })),
        },
        items: floorItems,
      };
    });
  };


  const handleConfirm = () => {
    switch (step) {
      case 1:
        return setStep(step => step + 1)
      case 2:
        return setStep(step => step + 1)
      case 3:
        return handleCreate();
      default:
        return null
    }
  }

  const handleCreate = async () => {
    try {
      dataCreate.structure = transformData(data?.floor_infor ?? [], data?.room_infor ?? [], data?.room_setting ?? [])
      onClose()
    } catch (error) {
      console.log('error', error)
    }
  }

  console.log("dataRoom", data?.room_infor)

  const onClose = () => {
    setStep(1)
    setOpenModal(false)
  }

  return <Modal
    closable={false}
    open={isOpenModal}
    footer={null}
    onCancel={() => {
      setOpenModal(false);
    }}
    className='modal-create-room'
  >
    <div className='w-full h-  flex flex-col justify-between text-lmd' onClick={(e) => e.stopPropagation()}>
      <div className='flex-none h-[52px] w-full'>
        <div className='flex flex-row justify-between items-center h-full w-full border-b-[1px] px-4 border-gray-100'>
          <span className='text-llg text-black font-medium'>{t('add_room')}</span>
          <div className="flex items-center gap-4">
            <StepTrackbarCreateRoom step={step} />
            <button onClick={() => setOpenModal(false)}
            >
              <IconBase icon='close-outline' size={20} color={Colors.black} />
            </button>
          </div>
        </div>
      </div>
      <div className="w-full h-[496px] flex flex-col text-lmd text-gray-900">
        {step === 1 && <ContentCreateRoomStep1 setOpenModal={setOpenModal} data={data} dataClassTypeModel={dataClassTypeModel} />}
        {step === 2 && <ContentCreateRoomStep2 setOpenModal={setOpenModal} data={data} />}
        {step === 3 && <ContentCreateRoomStep3 setOpenModal={setOpenModal} data={data?.room_infor} />}
      </div>

      <div className='flex-none h-[52px] w-full flex items-center justify-end space-x-2 px-4 border-t-[1px] border-gray-100'>
        <ButtonBase
          label={t('cancel') || ''}
          size='xs'
          onClick={() => onClose()}
          className="rounded-sm"
        />
        <ButtonBase
          template='ActionBlue'
          size='xs'
          label={step === 3 ? t("confirm")! : t("continue")!}
          iconLeft={step === 3 ? "complete" : "arrowright"}
          className="rounded-sm"
          onClick={() => handleConfirm()}
        />
      </div>
    </div>

  </Modal>
})


