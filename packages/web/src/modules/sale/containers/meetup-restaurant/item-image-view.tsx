import { ImagesProductModel } from "core-server";
import { observer } from "mobx-react";
import { Colors } from "web-assets";
import { IconBase, ImageView } from "web-components";

interface IProps {
    image: ImagesProductModel;
    onRemoveImage: (e: any, image: ImagesProductModel) => void;
    uploading: boolean;
}

export const ItemImageView = observer(({ image, onRemoveImage, uploading }: IProps) => {
    return (
        <div className=" group2 relative  h-[132px] bg-gray-50">
            {image && image.id ?
                <ImageView id={image.id} src={image?.image_link} className="object-cover w-full h-full rounded-[2px]" /> :
                <div className=" group2 relative w-full h-[132px] bg-gray-50"></div>
            }
            {image?.id &&
                <button className=" group2-hover:visible invisible absolute top-3 right-3 "
                    onClick={(e) => {
                        onRemoveImage(e, image);
                    }}>
                    <button className=" w-10 h-10 rounded-full bg-white items-center justify-center flex">
                        <IconBase icon="delete-outline" size={16} color={Colors.gray[500]} />
                    </button>
                </button>
            }
            {/* {uploading && (
                <Spin className='absolute top-[50%] left-[50%] transform [-translate-x-1/2 -translate-y-1/2]' indicator={<LoadingOutlined style={{ fontSize: 24 }} spin />} />
            )} */}
        </div>
    )
})
