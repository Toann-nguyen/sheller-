import { Progress } from "antd";
import classNames from "classnames";
import { SelectFileCase, UploadFileCase, useDetailMeetupRestaurantContext } from "core-modules";
import { ImagesProductModel } from "core-server";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { v4 } from "uuid";
import { Colors } from "web-assets";
import { uploadProcessService } from "web-common";
import { IconBase, ImageView } from "web-components";


export const CreateImagesRestaurant = observer(() => {
    const [t, i18n, ready] = useTranslation('product', { keyPrefix: 'create_product' });
    const [tC,] = useTranslation('meetup-restaurant');
    const { data } = useDetailMeetupRestaurantContext();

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
        data!.image_ids = [...data?.image_ids || [], item];
        let uc = new UploadFileCase(file, file.name);
        uploadProcessService.doJob(uc, true, item.id_mapping).then(async (resFile) => {
            if (resFile)
                item.id = resFile.id;
        })
    }

    return (<div className=" mt-3 w-full ">
        <div className=" py-3  justify-between flex flex-row">
            <span className=" font-medium">{tC("add_image")}</span>

            {data.image_ids?.length! < 5 &&
                <button
                    onClick={onUploadImage}
                    className=" text-blue-400">{tC("add_image")}</button>}
        </div>
        {data.image_ids?.length! > 0 &&
            <button className="  flex flex-row py-3  overflow-x-auto" >
                {data.image_ids?.length! > 0 && <div className=" flex flex-row  overflow-x-auto">
                    {data?.image_ids?.map((item, index) =>
                        <ItemUpload item={item} index={index} />
                    )}
                </div>
                }
            </button>}
        {data.image_ids?.length! <= 0 &&
            <button
                onClick={onUploadImage}
                className=" w-full border-dashed border h-[132px] flex flex-col items-center justify-center">
                <IconBase icon="upload-outline" size={'14px'} />
                <span className=" text-lsm">{t("drag_and_drop_to_upload_image")}</span>
                <span className="text-lsm text-blue-400">{t('choose_img')}</span>
            </button>}

    </div>

    );
})
interface IItemProps {
    item: ImagesProductModel;
    index: number
}

const ItemUpload = observer(({ item, index }: IItemProps) => {
    const [tCommon] = useTranslation('common');
    const { data } = useDetailMeetupRestaurantContext();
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
        data.image_ids = data.image_ids?.filter(x => x != item);
        e.stopPropagation();
    }

    return (
        <button key={index}
            onClick={() => onChangeImage(item)}
            className="w-[132px] h-[132px] group2 relative mr-[20px] mb-2 rounded-[2px] bg-gray-50 flex flex-col items-center justify-center">
            <ImageView id={item.id} src={item?.image_link} className="object-cover w-[132px] h-[132px] rounded-[2px]" />
            <div className={classNames("group2-hover:visible invisible w-full h-full  z-50 flex flex-row items-center justify-center left-0 right-0 bottom-0 absolute ",
                // { "group2-hover:visible invisible": index == 0 }
            )}>
                <button className=" flex justify-center p-2 rounded-full bg-white self-center"
                    onClick={(e) => {
                        onRemoveImage(e);
                    }}>

                    <IconBase icon="delete-outline" color={Colors.gray[600]} />
                </button>
            </div>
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
    )
})
