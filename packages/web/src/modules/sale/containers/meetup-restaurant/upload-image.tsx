import { mdiCloudUploadOutline } from "@mdi/js";
import Icon from "@mdi/react";
import { SelectFileCase, UploadFileCase, useCreateMeetupRestaurantContext } from "core-modules";
import { observer } from "mobx-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { v4 } from "uuid";
import { Colors } from "web-assets";
import { uploadProcessService } from "web-common";
import { IconBase, ImageView, Toast } from "web-components";
import { ItemImageView } from "./item-image-view";

export const UploadImages = observer(() => {
    const [t, i18n, ready] = useTranslation('product', { keyPrefix: 'create_product' });
    const { data } = useCreateMeetupRestaurantContext();
    const [uploading, setUploading] = useState(false);

    const onChangeImage = async () => {
        const index = data.images!.findIndex(item => item.id === undefined);
        if (index === -1) {
            Toast(t("you_can_upload"), "warning")
            return;
        }
        const select_file_case = new SelectFileCase("image", false, ".jpg, .png, .jpeg");
        const files = await select_file_case.process();
        if (!files || files.length === 0) {
            return;
        };
        data.images![index].image_link = URL.createObjectURL(files[0]);
        data.images![index].id_mapping = v4();
        const uc = new UploadFileCase(files[0], files[0].name);
        uploadProcessService.doJob(uc, true).then(async (resFile) => {
            data.images![index].id = resFile.id;
        });
    };


    const onRemoveImage = (e, item) => {
        data.images = data.images!.map((image) => {
            if (image.id === item.id) {
                return { id: undefined, image_link: undefined, id_mapping: undefined };
            }
            return image;
        });
        e.stopPropagation();
    }

    console.log("items images", data?.images);

    return (
        <div className="px-4 w-full">
            <div className=" w-full flex flex-row space-x-2">
                <div
                    className=" relative flex items-center justify-center  w-1/3 h-[272px] bg-gray-50">
                    {data?.images && data?.images[0] &&
                        <div className=" group2 relative w-full h-[272px] ">
                            {data?.images && data?.images[0].id ?
                                <ImageView id={data?.images[0].id} src={data?.images[0]?.image_link} className="object-cover w-full h-full rounded-[2px]" /> :
                                <div className=" group2 relative w-full h-[272px] bg-gray-50"></div>
                            }
                            {data?.images![0].id &&
                                <button className=" group2-hover:visible invisible absolute top-3 right-3 "
                                    onClick={(e) => {
                                        onRemoveImage(e, data.images![0]);
                                    }}>
                                    <button className=" w-10 h-10 rounded-full bg-white items-center justify-center flex">
                                        <IconBase icon="delete-outline" size={16} color={Colors.gray[500]} />
                                    </button>
                                </button>
                            }
                        </div>}
                    {data.images?.length == 0 &&
                        <div onClick={() => onChangeImage()}
                            className=" w-full h-full bg-gray-50 flex flex-col items-center justify-center">
                            <IconBase icon="upload-outline" size={'20px'} color={Colors.green[600]} />
                            <span className="text-lsm">{t('upload_image')}</span>
                        </div>}
                    {data.images?.length! > 0 &&
                        <button className=" absolute bottom-3 right-3 " onClick={onChangeImage}>
                            <button className=" w-10 h-10 rounded-full bg-white flex justify-center items-center">
                                <Icon path={mdiCloudUploadOutline} size={1} color={Colors.gray[500]} />
                            </button>
                        </button>
                    }
                </div>

                <div className=" w-2/3 grid grid-cols-3 gap-2 ">
                    <ItemImageView image={data?.images![1]} onRemoveImage={onRemoveImage} uploading={uploading} />
                    <ItemImageView image={data?.images![2]} onRemoveImage={onRemoveImage} uploading={uploading} />
                    <ItemImageView image={data?.images![3]} onRemoveImage={onRemoveImage} uploading={uploading} />
                    <ItemImageView image={data?.images![4]} onRemoveImage={onRemoveImage} uploading={uploading} />
                    <ItemImageView image={data?.images![5]} onRemoveImage={onRemoveImage} uploading={uploading} />
                    <ItemImageView image={data?.images![6]} onRemoveImage={onRemoveImage} uploading={uploading} />
                </div>
            </div>
        </div>
    )
})
