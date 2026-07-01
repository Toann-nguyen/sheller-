import { Progress } from "antd";
import { ImagesProductModel } from "core-server";
import { observer } from "mobx-react";
import { IconBase, ImageView } from "web-components";

interface IProps {
  index: number;
  image: ImagesProductModel;
  onRemoveImage: (e: any, image: ImagesProductModel) => void;
  isUploading: any;
  classNamesItem?: string;
}

export const ItemImageViewProject = observer(({ index, image, onRemoveImage, isUploading, classNamesItem }: IProps) => {

  return (
    <div className={"group2 relative h-[132px] flex items-center justify-center bg-gray-50 " + classNamesItem}>
      {(isUploading.index !== index) && image && image.id &&
        <ImageView id={image.id} src={image?.image_link} className="object-cover w-full h-full rounded-[2px]" />
      }
      {isUploading.index !== index && !isUploading.isLoading && image?.id &&
        <button className=" group2-hover:visible invisible absolute top-3 right-3 "
          onClick={(e) => {
            onRemoveImage(e, image);
          }}>
          <button className="w-7 h-7 rounded-full bg-white opacity-80 flex justify-center items-center text-gray-500 hover:text-red-300">
            <IconBase icon="delete-outline" size={16} color="currentColor" />
          </button>
        </button>
      }
      {isUploading.index === index && isUploading.isLoading && <Progress className="w-[136px]" percent={isUploading?.percent} status="active" />}
    </div>
  )
})
