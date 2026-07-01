import { Progress } from "antd";
import { SelectFileCase, UploadFileCase, useCreateProjectRealEstateContext } from "core-modules";
import { makeObservable, observable } from "mobx";
import { observer } from "mobx-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { ItemImageViewProject } from "src/modules/real-estate/containers/item-image-view-project";
import { v4 } from "uuid";
import { uploadProcessService } from "web-common";
import { IconBase, ImageView, Toast } from "web-components";

class UploadingModel {
  @observable index?: number;
  @observable isLoading: boolean = false;
  @observable percent: number = 0;
  constructor() {
    makeObservable(this)
  }
}

interface IProps {
  classNames?: string;
  classNamesItem?: string;
}


export const UploadImagesProject = observer(({ classNames, classNamesItem }: IProps) => {
  const [t, i18n, ready] = useTranslation('product', { keyPrefix: 'create_product' });
  const { data } = useCreateProjectRealEstateContext();
  const [progress, setProgress] = useState<any>(undefined)
  const [isUploading, setUploading] = useState<UploadingModel>(new UploadingModel())

  const onChangeImage = async () => {
    const index = data.images!.findIndex(item => item.id === undefined);
    if (index === -1) {
      Toast(t("you_can_upload"), "warning")
      return;
    }
    const select_file_case = new SelectFileCase("image", false, ".jpg, .png, .jpeg");
    const files = await select_file_case.process();
    isUploading.index = index;
    isUploading.isLoading = true;
    isUploading.percent = 0;
    if (!files || files.length === 0) {
      return;
    };
    data.images![index].image_link = URL.createObjectURL(files[0]);
    data.images![index].id_mapping = v4();
    const uc = new UploadFileCase(files[0], files[0].name);

    isUploading.percent = 90
    await uploadProcessService.doJob(uc, true).then(async (resFile) => {
      data.images![index].id = resFile.id;
      data?.image_ids?.push(resFile.id)
      resFile.prog
    }).finally(async () => {
      isUploading.index = undefined
      isUploading.percent = 100
      isUploading.isLoading = false;
    })
  };


  const onRemoveImage = (e, item) => {
    data.images = data.images!.map((image) => {
      if (image.id === item.id) {
        data.image_ids = data?.image_ids?.filter(it => it !== item?.id)
        return { id: undefined, image_link: undefined, id_mapping: undefined };
      }
      return image;
    });
    e.stopPropagation();
  }

  const isEmptyImage = () => {
    let arr = data?.images?.filter(item => item.id !== undefined)
    if (arr?.length === 0) {
      return true;
    }
    return false;
  }


  return (
    <div className="w-full">
      <div className="w-full flex flex-row space-x-2">
        <div className={"relative flex items-center justify-center w-1/3 bg-gray-50 " + classNames}>
          {isUploading.index !== 0 && data?.images && data?.images[0] &&
            <div className=" group2 relative w-full h-full ">
              {data?.images && data?.images[0].id ?
                <ImageView id={data?.images[0].id} src={data?.images[0]?.image_link} className="object-cover w-full h-full rounded-[2px]" /> :
                <div className="group2 relative w-full h-full bg-gray-50"></div>
              }
              {data?.images![0].id &&
                <button className=" group2-hover:visible invisible absolute top-3 right-3 "
                  onClick={(e) => {
                    onRemoveImage(e, data.images![0]);
                  }}>

                  <button className="w-7 h-7 rounded-full bg-white opacity-80 flex justify-center items-center text-gray-500 hover:text-red-300">
                    <IconBase icon="delete-outline" size={16} color="currentColor" />
                  </button>
                </button>
              }
            </div>}
          {isUploading.index !== 0 && !data?.images?.[0]?.id &&
            <div
              onClick={onChangeImage}
              className="w-full h-full flex-none flex flex-col items-center justify-center gap-2 bg-gray-50 rounded-sm cursor-pointer text-green-500"
            >
              <IconBase icon="upload-outline" size={20} color={"currentColor"} />
              <span className="text-[10px] leading-[12px] text-gray-700">{t('upload_image')}</span>
            </div>
          }

          {isUploading.index !== 0 && !isUploading.isLoading && data?.images?.[0]?.id &&
            <button className=" absolute bottom-3 right-3 " onClick={onChangeImage}>
              <button className="w-7 h-7 rounded-full bg-white opacity-80 flex justify-center items-center text-gray-500 hover:text-green-500">
                <IconBase icon="cloudupload-outline" size={16} color="currentColor" />
              </button>
            </button>
          }
          {isUploading.index === 0 && isUploading.isLoading && <Progress className="w-[136px]" percent={isUploading?.percent} status="active" />}
        </div>

        <div className=" w-2/3 grid grid-cols-3 gap-2 ">
          {/* <ItemImageViewProject index={1} image={data?.images![1]} onRemoveImage={onRemoveImage} isUploading={isUploading} classNamesItem={classNamesItem} /> */}
          <ItemImageViewProject index={2} image={data?.images![2]} onRemoveImage={onRemoveImage} isUploading={isUploading} classNamesItem={classNamesItem} />
          <ItemImageViewProject index={3} image={data?.images![3]} onRemoveImage={onRemoveImage} isUploading={isUploading} classNamesItem={classNamesItem} />
          <ItemImageViewProject index={4} image={data?.images![4]} onRemoveImage={onRemoveImage} isUploading={isUploading} classNamesItem={classNamesItem} />
          <ItemImageViewProject index={5} image={data?.images![5]} onRemoveImage={onRemoveImage} isUploading={isUploading} classNamesItem={classNamesItem} />
          <ItemImageViewProject index={6} image={data?.images![6]} onRemoveImage={onRemoveImage} isUploading={isUploading} classNamesItem={classNamesItem} />
        </div>
      </div>
    </div>
  )
})
