
import { Modal, Progress } from "antd";
import classNames from "classnames";
import { PropImageModel, PropsRoomModel, PropsRoomUniqueModel } from "core-model";
import { SelectFileCase, UploadFileCase, useCreateProjectSurveyContext } from "core-modules";
import { isObject } from "lodash";
import { makeObservable, observable } from "mobx";
import { observer } from "mobx-react";
import { useEffect, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { useParams } from "react-router-dom";
import { DropdownSelectByDataCustom } from "src/based/containers/dropdown-select-by-data-custom";
import { Colors } from "web-assets";
import { uploadProcessService } from "web-common";
import { ButtonBase, IconBase, ImageView, Toast } from "web-components";
import './modal-upload-image.css';

interface IProps {
  isOpenModal?: boolean;
  setOpenModal: (value: boolean) => void;
  data?: PropsRoomModel[];
}

interface IPropName {
  id?: Number;
  name?: string;
}

class IPropData {
  @observable dataFloor?: IPropName[] = [];
  @observable floorCurrent?: IPropName = {};
  @observable dataRoomByFloor: PropsRoomUniqueModel[] = []
  @observable roomCurrent?: PropsRoomUniqueModel = new PropsRoomUniqueModel()
  @observable roomImageItem?: PropImageModel;
  @observable isUploading: UploadingModel = new UploadingModel();
  constructor() {
    makeObservable(this)
  }
}

class UploadingModel {
  @observable isLoading: boolean = false;
  @observable percent: number = 0;
  constructor() {
    makeObservable(this)
  }
}

export const ModalUploadImageContainer = observer(({ isOpenModal, setOpenModal, data }: IProps) => {
  const [t] = useTranslation("real_estate", { keyPrefix: "detail" });
  const [dataMob, setDataMob] = useState<IPropData>(new IPropData())
  const { onUpdate } = useCreateProjectSurveyContext();
  const [isUploading, setUploading] = useState<UploadingModel>(new UploadingModel())
  const { id } = useParams();
  useMemo(() => {
    if (data && data.length > 0) {
      // Tạo một Map để lưu trữ các room type unique
      const uniqueFloor = new Map<number, { id?: number; name?: string }>();

      // Duyệt qua data và thêm các room type vào Map
      data.forEach(item => {
        // Kiểm tra và thêm floor nếu chưa có
        if (!uniqueFloor.has(item.floor_id!)) {
          uniqueFloor.set(item.floor_id!, {
            id: item.floor_id!,
            name: item.floor_name,
          });
        }
      });

      // Chuyển Map thành mảng
      dataMob.dataFloor = Array.from(uniqueFloor.values());
      dataMob.floorCurrent = dataMob.dataFloor?.[0]
      dataMob.roomCurrent = dataMob.dataRoomByFloor[0]
    }
  }, [data]);



  const handleCreate = async () => {
    onClose()
  }

  const onClose = () => {
    setOpenModal(false);
  }

  useEffect(() => {
    if (data && data.length > 0) {
      const listDataByFloorId = data?.filter(item => item.floor_id === dataMob.floorCurrent?.id);

      const arrRoom = listDataByFloorId?.flatMap(roomDetail => roomDetail.rooms);

      dataMob.dataRoomByFloor = arrRoom || []
    }
  }, [data, dataMob.floorCurrent?.id]);


  const selectRoomToUploadImage = (item: PropsRoomUniqueModel) => {
    if (isObject(item)) {
      dataMob.roomCurrent = item
      dataMob.roomImageItem = item?.image_ids?.[0]
      // if (item.image_ids && item?.image_ids?.length > 0) {
      // }
    }
  }

  const onChangeImage = async (item?: PropsRoomUniqueModel) => {
    // const index = data?.findIndex(item => item === undefined);
    // if (index === -1) {
    //   Toast(t("you_can_upload"), "warning")
    //   return;
    // }
    if (item && isUploading) {
      const select_file_case = new SelectFileCase("image", true, ".jpg, .png, .jpeg");
      const files = await select_file_case.process();
      isUploading.isLoading = true;
      isUploading.percent = 0;
      if (!files || files.length === 0) {
        return;
      };
      const uc = new UploadFileCase(files[0], files[0].name);

      isUploading.percent = 90
      await uploadProcessService.doJob(uc, true).then(async (resFile) => {
        // item?.image_ids?.push(resFile.id)
        let itemRoomMob = dataMob.dataRoomByFloor?.find(it => it.room_name === item?.room_name)
        if (itemRoomMob) {
          const newImage = new PropImageModel();
          newImage.id = resFile.id;
          newImage.is_cover = itemRoomMob.image_ids?.length === 0 ? true : false;
          console.log(newImage)
          itemRoomMob.image_ids = [...itemRoomMob.image_ids || [], newImage]

        } else {
          Toast(t("upload_image_fail"), "error")
        }
      }).finally(async () => {
        isUploading.percent = 100
        isUploading.isLoading = false;
      })
    } else {
      Toast(t("you_can_upload"), "warning")
      return;
    }
  };

  const isDisableUpload = (data?: PropsRoomUniqueModel) => {
    if (!data) return true;
    return data?.image_ids?.length === 6
  }
  //

  const onRemoveImage = (e, data?: PropsRoomUniqueModel, image?: PropImageModel) => {
    if (data) {
      e.stopPropagation();
      data.image_ids = data?.image_ids?.filter(it => it.id !== image?.id)
    }
  }

  //Đánh dấu ảnh bìa
  const onMarkTheCoverPhoto = (data?: PropsRoomUniqueModel, image?: PropImageModel) => {
    if (data && image) {
      data.image_ids?.forEach(it => {
        if(it.is_cover) {
          it.is_cover = false;
        }
      })
      image.is_cover = !image.is_cover;
    }
  }

  return <Modal
    closable={false}
    open={isOpenModal}
    footer={null}
    onCancel={() => {
      setOpenModal(false);
    }}
    className='modal-upload-image'
  >
    <div className='w-full h-full flex flex-col justify-between text-lmd' onClick={(e) => e.stopPropagation()}>
      <div className='flex-none h-[52px] w-full'>
        <div className='flex flex-row justify-between items-center h-full w-full border-b-[1px] px-4 border-gray-100'>
          <span className='text-llg text-black font-medium'>{t('upload_image')}</span>
          <button onClick={() => setOpenModal(false)}>
            <IconBase icon='close-outline' size={20} color={Colors.black} />
          </button>
        </div>
      </div>
      <div className="w-full h-full flex flex-col text-lmd text-gray-900">
        <div className="w-full h-[264px] flex border-b border-gray-100">
          <div className="w-[495px] flex-none px-4 py-3 border-r border-gray-100 flex flex-col gap-3">
            <div
              onClick={() => !isDisableUpload(dataMob?.roomCurrent) && onChangeImage(dataMob?.roomCurrent)}
              className={classNames("w-full h-[50px] px-4 py-3 border border-dashed border-gray-200 bg-gray-50 flex items-center justify-center gap-3",
                { "text-blue-400 cursor-pointer hover:border-blue-200": !isDisableUpload(dataMob?.roomCurrent) },
                { "text-gray-500 cursor-not-allowed": isDisableUpload(dataMob?.roomCurrent) }
              )}>
              {!isUploading.isLoading && <>
                <IconBase icon="upload" size={20} color="currentColor" />
                <span className="flex-none">{isDisableUpload(dataMob?.roomCurrent) ? t('maximum_number_of_photo_enough') : t('upload_image')}</span>
              </>}
              {isUploading.isLoading && <Progress percent={isUploading?.percent} status="active" />}
            </div>
            <div className="grid grid-cols-3 flex-wrap gap-2">
              {dataMob?.roomCurrent?.image_ids?.map((image, image_idx) => (
                <div
                  onClick={() => dataMob.roomImageItem = image}
                  key={image_idx}
                  className={classNames("h-[85px] flex-none bg-gray-50 cursor-pointer group2 relative",
                    { "border-[2px] border-blue-400": Boolean(dataMob.roomImageItem === image) }
                  )}>
                  <ImageView id={image.id} className="w-full h-full object-cover rounded-[2px]" />
                  <button className={classNames("absolute top-1 right-1",
                    { "group2-hover:visible invisible": !image.is_cover }
                  )} >
                    <button
                      onClick={() => onMarkTheCoverPhoto(dataMob?.roomCurrent, image)}
                      className={classNames("w-7 h-7 rounded-full bg-white flex justify-center items-center",
                        { "text-gray-500 hover:text-yellow-300  opacity-90": !image.is_cover },
                        { "text-yellow-300": image.is_cover }
                      )}>
                      <IconBase icon={image.is_cover ? "star" : "star-outline"} size={16} color="currentColor" />
                    </button>
                  </button>
                  <button
                    onClick={(e) => onRemoveImage(e, dataMob?.roomCurrent, image)}
                    className=" group2-hover:visible invisible absolute bottom-1 right-1 " >
                    <button className="w-7 h-7 rounded-full bg-white opacity-90 flex justify-center items-center text-gray-500 hover:text-red-300">
                      <IconBase icon="delete-outline" size={16} color="currentColor" />
                    </button>
                  </button>
                </div>
              ))}
            </div>
          </div>
          <div className="w-full flex items-center justify-center">
            <div className="w-[373px] h-[210px] bg-gray-50">
              {dataMob.roomImageItem && <ImageView id={dataMob.roomImageItem.id} className="w-full h-full object-cover rounded-[2px]" />}
            </div>
          </div>
        </div>
        <div className="h-[160px] w-full text-lmd text-gray-700 p-4">
          <div className="w-[90px]">
            <DropdownSelectByDataCustom
              data={dataMob.dataFloor || []}
              placeholder={t("select_floor")}
              onSelect={value => dataMob.floorCurrent = value}
              value={dataMob.floorCurrent}
              isTranslate={false}
            />
          </div>
          <div className="w-full flex gap-3 overflow-x-auto mt-3">
            {dataMob?.dataFloor?.length && dataMob?.dataRoomByFloor?.map(item => (
              <div
                onClick={() => selectRoomToUploadImage(item)}
                className="w-[68px] flex-none flex flex-col items-center gap-2 cursor-pointer"
              >
                <div className="group2 relative w-full h-full bg-gray-50">
                  {(item?.image_ids && item?.image_ids?.length > 0) ?
                    <ImageView id={item?.image_ids?.find(it => it.is_cover)?.id} className={classNames("w-[68px] h-[68px] object-cover rounded-[2px]",
                      { "border-[2px] border-blue-300": item?.id === dataMob.roomCurrent?.id })} /> :
                    <div className={classNames("w-[68px] h-[68px] flex items-center justify-center flex-none bg-gray-50 text-lmd text-gray-500 cursor-pointer",
                      { "border-[2px] border-blue-300": item?.id === dataMob.roomCurrent?.id }
                    )}>
                      {item?.room_name}
                    </div>
                  }
                </div>
                <div className="w-[68px] text-center">
                  <span className={classNames("w-full text-lmd",
                    { "text-blue-400": item?.id === dataMob.roomCurrent?.id },
                    { "text-gray-700": item?.id !== dataMob.roomCurrent?.id }
                  )}>{item?.room_name}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className='flex-none h-[52px] w-full flex items-center justify-end space-x-2 px-4 border-t-[1px] border-gray-100'>
        <ButtonBase
          label={t('cancel') || ''}
          size='xs'
          onClick={() => setOpenModal(false)}
          className="rounded-sm"
        />
        <ButtonBase
          template='ActionBlue'
          size='xs'
          label={t('complete') || ''}
          iconLeft="complete"
          onClick={() => handleCreate()}
          className="rounded-sm"
        />
      </div>
    </div >

  </Modal >
})


