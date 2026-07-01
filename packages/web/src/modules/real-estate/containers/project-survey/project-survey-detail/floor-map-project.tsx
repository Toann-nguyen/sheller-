import { Dropdown } from "antd";
import classNames from "classnames";
import { ProjectSurveyResultModel, PropsFloorMapModel } from "core-model";
import { KEY_PERSONAL_SERVICE } from "core-server";
import { observer } from "mobx-react";
import { useCallback, useState } from "react";
import { useTranslation } from "react-i18next";
import { LabelProjectSurveyDetail } from "src/modules/real-estate/components/project-survey/project-survey-detail/label-project-survey-detail";
import { ModalCreateFloorContainer } from "src/modules/real-estate/containers/modal-create-floor/modal-create-floor-container";
import { FloorMapProjecFullInfor } from "src/modules/real-estate/containers/project-survey/project-survey-detail/floor-map-project-full-infor";
import { CollapseExtend, IconBase } from "web-components";
import { ModalCreateRoomContainer } from "../../modal-create-room/modal-create-room-container";
import { ModalUploadImageContainer } from "../../modal-upload-image/modal-upload-image-container";


enum MODAL_TYPE {
  ADD_FLOOR = "ADD_FLOOR",
  ADD_ROOM = "ADD_ROOM",
  ADD_IMAGE = "ADD_IMAGE"
}

interface IProps {
  data: ProjectSurveyResultModel;
  isUpdate?: boolean;
  checkShowContent: (key: string) => boolean;
  dataFloorMap: PropsFloorMapModel;
}


export const FloorMapProject = observer(({ data, isUpdate, checkShowContent, dataFloorMap }: IProps) => {
  const [t, i18n, ready] = useTranslation('real_estate', { keyPrefix: 'detail' });
  const [openModal, setOpenModal] = useState<{ key?: MODAL_TYPE, isOpen: boolean }>({ key: undefined, isOpen: false })
  const [isOpenDropdownMore, setOpenDropdownMore] = useState(false)

  const isDisableAddRoom = () => {
    if (dataFloorMap.floor_infor.length === 0) return true
    return false
  }

  const isDisableActionUpload = () => {
    return dataFloorMap?.room_infor?.length === 0
  }

  const isHaveRoom = () => {
    return dataFloorMap?.room_infor?.length > 0
  }

  const isHaveFloor = useCallback(() => {
    return dataFloorMap?.floor_infor?.length > 0
  }, [dataFloorMap])


  const renderDropdownAction = () => {
    let dataMenu = [
      {
        key: 1,
        label: isHaveFloor() ? t('update_floor') : t('add_floor'),
        style: { borderRadius: 0 },
        onClick: () => {
          setOpenDropdownMore(false)
          setOpenModal({ key: MODAL_TYPE.ADD_FLOOR, isOpen: true })
        }
      },
      {
        key: 2,
        label: isHaveRoom() ? t('update_room') : t('add_room'),
        style: { borderRadius: 0 },
        onClick: () => {
          setOpenDropdownMore(false)
          setOpenModal({ key: MODAL_TYPE.ADD_ROOM, isOpen: true })
        },
        disabled: isDisableAddRoom()
      },
      {
        key: 3,
        label: t('upload_image'),
        style: { borderRadius: 0 },
        onClick: () => {
          setOpenDropdownMore(false)
          setOpenModal({ key: MODAL_TYPE.ADD_IMAGE, isOpen: true })
        },
        disabled: isDisableActionUpload()
      }
    ]

    return <Dropdown
      overlay={<div className="w-[140px] py-1.5 bg-white shadow-lg shadow-cyan-500/50 rounded-sm">
        {dataMenu.map(item => {
          return <div
            key={item?.key}
            className={classNames("h-9 flex-none flex items-center px-3 text-lmd",
              { "text-gray-300": item?.disabled },
              { "cursor-pointer text-gray-700 hover:bg-gray-50": !item?.disabled },
            )}
            onClick={!item?.disabled ? item?.onClick : undefined}
          >
            {item?.label}
          </div>
        })}
      </div>}
      overlayStyle={{ paddingInline: 0 }}
      trigger={['click']}
      open={isOpenDropdownMore}
      onOpenChange={value => setOpenDropdownMore(value)}
    >
      <div className="flex flex-row items-center space-x-1 cursor-pointer">
        <button

          className="text-lmd text-blue-400 flex items-center gap-1"
        >
          <IconBase icon="add-outline" size={12} color="currentColor" />
          <span className="text-[12px] leading-[16px] flex-none">{t('add_new')}</span>
        </button>
      </div>
    </Dropdown >
  }

  return <div className="flex flex-col gap-2 px-3 text-lmd text-gray-700">
    <LabelProjectSurveyDetail
      label={`1.2. ${t("floor_map")}`}
      labelKey={KEY_PERSONAL_SERVICE.FLOOR_MAP}
      buttonAction={isUpdate && renderDropdownAction()}
    />
    <CollapseExtend isOpen={checkShowContent(KEY_PERSONAL_SERVICE.FLOOR_MAP)}>
      <FloorMapProjecFullInfor data={dataFloorMap} />
    </CollapseExtend>

    <ModalCreateFloorContainer
      isOpenModal={openModal?.key === MODAL_TYPE.ADD_FLOOR && openModal?.isOpen}
      setOpenModal={(value) => { setOpenModal({ ...openModal, isOpen: value }) }}
      data={dataFloorMap.floor_infor}
    />
    <ModalCreateRoomContainer
      isOpenModal={openModal?.key === MODAL_TYPE.ADD_ROOM && openModal?.isOpen}
      setOpenModal={(value) => { setOpenModal({ ...openModal, isOpen: value }) }}
      data={dataFloorMap}
    />
    <ModalUploadImageContainer
      isOpenModal={openModal?.key === MODAL_TYPE.ADD_IMAGE && openModal?.isOpen}
      setOpenModal={(value) => { setOpenModal({ ...openModal, isOpen: value }) }}
      data={dataFloorMap.room_infor}
    />
  </div>
})


