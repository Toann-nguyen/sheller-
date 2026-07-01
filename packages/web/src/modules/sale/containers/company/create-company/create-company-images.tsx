import { Progress } from "antd";
import classNames from "classnames";
import { SelectFileCase, UploadFileCase, useCreateCompanyContext } from "core-modules";
import { ImagesCompanyModel } from "core-server";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { v4 } from "uuid";
import { Colors } from "web-assets";
import { uploadProcessService } from "web-common";
import { IconBase, ImageView } from "web-components";



export const CreateCompanyImages = observer(() => {
    const [t, i18n, ready] = useTranslation('company', { keyPrefix: 'create' });
    // const [tC,] = useTranslation('meetup-restaurant');
    const { data } = useCreateCompanyContext();
    // const progress = uploadProcessService.dataJob.find(x => x.id === item.id_mapping);

    const onUploadImage = async () => {
        const select_file_case = new SelectFileCase("image", true, ".jpg, .png, .jpeg");
        const files = await select_file_case.process();
        if (!files || files.length === 0) return;
        Array.from(files).forEach(file => readFile(file));
    }
    const readFile = (file) => {
        let item = new ImagesCompanyModel()
        // item.image = file;
        item.image_link = URL.createObjectURL(file);
        item.id_mapping = v4();
        data!.image_ids = [...data?.image_ids || [], item];
        
        // data!.image_ids = [...data!.image_ids! , item.id];
        let uc = new UploadFileCase(file, file.name);
        uploadProcessService.doJob(uc, true, item.id_mapping).then(async (resFile) => {
            if (resFile)
                item.id = resFile.id;
        })
    }


    console.log(data?.image_ids)
    return (<div className="w-full ">
        {/* <div className=" py-3  justify-between flex flex-row">

            {data?.image_ids?.length! < 5 &&
                <button
                    onClick={onUploadImage}
                    className=" text-blue-400">{t("add_image")}</button>}
        </div> */}
        {data?.image_ids?.length! > 0 &&
            <button className="  flex flex-row py-3 overflow-x-auto" >
                {data?.image_ids?.length! > 0 && <div className=" flex flex-row items-center justify-center overflow-x-auto">
                    {data?.image_ids?.map((item, index) =>
                        <ItemUpload item={item} index={index} />
                    )}
                </div>
                }
            </button>}
        {data.image_ids?.length! <= 0 &&
            <button
                onClick={onUploadImage}
                className="w-full h-full flex flex-col items-center justify-center">
                <IconBase icon="upload-outline" size={'16px'} />
                <span className="text-[10px] leading-[12px] mt-[2px] text-[#333333]">{t("drag_and_drop_to_upload_image")}</span>
                <span className=" text-blue-400 text-[12px] leading-[14px] mt-[4px]">{t('choose_img')}</span>
            </button>}

    </div>

    );
})
interface IItemProps {
    item: ImagesCompanyModel;
    index: number
}

const ItemUpload = observer(({ item, index }: IItemProps) => {
    const [tCommon] = useTranslation('common');
    const { data } = useCreateCompanyContext();
    const progress = uploadProcessService.dataJob.find(x => x.id === item?.id_mapping);


    const onChangeImage = async (item: ImagesCompanyModel) => {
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

    console.log("image model: ", item)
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
        console.log("remove image", data.image_ids, item)
        data.image_ids = data.image_ids?.filter(x => x != item);
        e.stopPropagation();
    }

    return (
        <button key={index}
            onClick={() => onChangeImage(item)}
            className="w-[200px] h-[112px] group2 relative bg-[#F5F5F5] flex flex-col items-center justify-center">
            <ImageView id={item?.id} src={item?.image_link} className="object-cover w-full h-full rounded-[2px]" />
            <div className={classNames("group2-hover:visible invisible w-full h-full z-50 flex flex-row items-center justify-center left-0 right-0 bottom-0 absolute ",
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
