import { Modal, Progress } from "antd";
import classNames from "classnames";
import { SelectFileCase, UploadFileCase, useCreateMeetupRestaurantContext } from "core-modules";
import { ImagesProductModel, ResourceAPI } from "core-server";
import { observer } from "mobx-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { v4 } from "uuid";
import { uploadProcessService } from "web-common";
import { CropImage, IconBase, ImageView } from "web-components";


export const CreateImagesRestaurant = observer(() => {
    const [t, i18n, ready] = useTranslation('product', { keyPrefix: 'create_product' });
    const { data } = useCreateMeetupRestaurantContext();

    const onUploadImage = async () => {
        const select_file_case = new SelectFileCase("image", true, ".jpg, .png, .jpeg");
        const files = await select_file_case.process();
        if (!files || files.length === 0) return;
        Array.from(files).forEach(file => readFile(file));
    }
    const readFile = (file) => {
        let item = new ImagesProductModel()
        // item.image = file;
        item.image_link = URL.createObjectURL(file);
        item.id_mapping = v4();
        data!.images = [...data?.images || [], item];
        let uc = new UploadFileCase(file, file.name);
        uploadProcessService.doJob(uc, true, item.id_mapping).then(async (resFile) => {
            if (resFile)
                item.id = resFile.id;
        })
    }

    return (
        <div className="w-full flex flex-wrap py-3">
            <div className=" flex flex-row w-[650px] overflow-x-auto">
                {data?.images?.map((item, index) =>
                    <ItemUpload item={item} index={index} />
                )}
            </div>
            {!data?.images || data.images.length < 5 ?
                <button className="w-[200px] h-[112px] mr-[20px] mb-2 rounded-[2px] bg-gray-50 flex flex-col items-center justify-center"
                    onClick={onUploadImage}
                >
                    <IconBase icon="upload-outline" size={'14px'} />
                    <span className="text-lsm">{t("drag_and_drop_to_upload_image")}</span>
                    <span className="text-lsm text-blue-400">{t('choose_img')}</span>
                </button>
                : null
            }
        </div>
    );
})
interface IItemProps {
    item: ImagesProductModel;
    index: number
}

const ItemUpload = observer(({ item, index }: IItemProps) => {
    const [t, i18n, ready] = useTranslation('product', { keyPrefix: 'create_product' });
    const [imgSrc, setImgSrc] = useState('')
    const [tCommon] = useTranslation('common');
    const { data } = useCreateMeetupRestaurantContext();
    const progress = uploadProcessService.dataJob.find(x => x.id === item.id_mapping);

    const onChangeImage = async (item: ImagesProductModel) => {
        const select_file_case = new SelectFileCase("image", false, ".jpg, .png, .jpeg");
        const files = await select_file_case.process();
        if (!files || files.length === 0) return;
        // item.image = files[0];
        item.image_link = URL.createObjectURL(files[0]);
        item.id_mapping = v4();
        let uc = new UploadFileCase(files[0], files[0].name);
        uploadProcessService.doJob(uc, true).then(async (resFile) => {
            item.id = resFile.id;
        })
    }

    const onReUpload = async () => {
        if (!progress) return;
        progress.progress = 0;
        progress.status = "new";
        const response: any = await new Promise((resolve, reject) => {
            uploadProcessService.queue.add(() => uploadProcessService.doJobInternal(progress.id, progress.job, resolve, reject))
        })
        if (response) {
            item.id = response.id;
        }
    };
    const onRemoveImage = (e) => {
        data.images = data.images?.filter(x => x != item);
        e.stopPropagation();
    }
    const onChange = (e, file?: File) => {
        if (!file) return;
        console.log('file', file)
        item.image_link = URL.createObjectURL(file);
        item.id_mapping = v4();
        let uc = new UploadFileCase(file, file.name);
        uploadProcessService.doJob(uc, true).then(async (resFile) => {
            item.id = resFile.id;
        })
    }

    const onCrop = () => {
        if (item?.image_link) {
            setImgSrc(item.image_link)
        } else {
            if (item.id)
                ResourceAPI.get(item.id).then((res) => {
                    if (res.Status)
                        setImgSrc(res.Data.data.link);
                }).finally(() => {
                })
        }
    }

    return <div>
        <Modal
            width={700}
            bodyStyle={{ padding: 0, backgroundColor: 'transparent', borderRadius: 16 }}
            footer={null} closable={false} visible={imgSrc.length > 0}>
            <CropImage imgSrc={imgSrc}
                onChange={(base64, file) => {
                    onChange && onChange(base64, file)
                    setImgSrc('')
                }}
                onClose={() => {
                    setImgSrc("")
                }} />
        </Modal>

        <button key={index}
            onClick={() => onChangeImage(item)}
            className="w-[200px] h-[112px] group2 relative mr-[20px] mb-2 rounded-[2px] bg-gray-50 flex flex-col items-center justify-center">
            <ImageView id={item.id} src={item?.image_link} className="object-contain w-[200px] h-[112px] rounded-[2px]" />
            <div className={classNames("group2-hover:visible invisible w-full h-[18px] rounded-b-lg z-50 flex flex-row items-center justify-between left-0 right-0 bottom-0 absolute bg-gray-300",
                // { "group2-hover:visible invisible": index == 0 }
            )}>
                <button className="w-1/2 flex justify-center rounded-b-lg"
                    onClick={(e) => {
                        onCrop()
                        e.stopPropagation();
                    }}
                >
                    <IconBase icon="crop-outline" size={12} color={"#fff"} />
                </button>
                <div className="w-[1px] h-[12px] bg-white" />
                <button className="w-1/2 flex justify-center rounded-b-lg"
                    onClick={(e) => {
                        onRemoveImage(e);
                    }}>
                    <IconBase icon="delete-outline" size={12} color={"#fff"} />
                </button>
            </div>
            {index == 0 &&
                <div className={classNames("w-full h-[18px] flex flex-row items-center justify-center left-0 right-0 bottom-0 rounded-b-lg absolute bg-gray-300 group2-hover:invisible ")}>
                    <span className="text-white text-xs ">{t("cover")}</span>
                </div>
            }
            {progress && progress.status !== "success" &&
                <div className="w-full flex h-full items-center justify-center absolute bg-gray-50/50">
                    <Progress type="circle" percent={progress.progress} size={20} />
                </div>
            }
            {progress && progress.status === "error" &&
                <button
                    onClick={(e) => {
                        onReUpload()
                        e.stopPropagation();
                    }}
                    className="w-full flex h-full items-center justify-center absolute bg-gray-50/50">
                    <span className="text-red-400 text-xs">{tCommon("try_again")}</span>
                </button>
            }
        </button>
    </div>
})