import { Progress } from "antd";
import classNames from "classnames";
import { SelectFileCase, UploadFileCase, useCreateProductContext } from "core-modules";
import { VideoProductModel } from "core-server";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { v4 } from "uuid";
import { uploadProcessService } from "web-common";
import { IconBase } from "web-components";

export const CreateProductVideo = observer(() => {
    const [t, i18n, ready] = useTranslation('product', { keyPrefix: 'create_product' });
    const { data } = useCreateProductContext();
    const progress = uploadProcessService.dataJob.find(x => x.id === data.video?.id_mapping);
    const [tCommon] = useTranslation('common');
    const onUploadVideo = async () => {
        const select_file_case = new SelectFileCase("video", false, "video/*");
        const files = await select_file_case.process();
        if (!files || files.length === 0) return;
        data!.video = new VideoProductModel();
        // data!.video!.video = files[0];
        data!.video!.video_link = URL.createObjectURL(files[0])
        data!.video.id_mapping = v4();
        let uc = new UploadFileCase(files[0], files[0].name);
        uploadProcessService.doJob(uc, true, data!.video.id_mapping).then(async (resFile) => {
            if (resFile) {
                data!.video!.id = resFile.id;
            }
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
            data.video!.id = response.id;
        }
    }
    console.log('progress', progress)
    return (
        <div className="flex flex-row space-x-1">
            {data?.video &&
                <div className="flex flex-row group2 items-start relative rounded-lg">
                    <video width="80" height="80" className="w-[80px] h-[80px] object-cover rounded-lg">
                        <source src={data?.video.video_link} type="video/mp4" />
                    </video>
                    <div className={classNames("invisible rounded-b-lg group2-hover:visible w-full h-[18px] z-50 flex flex-row items-center justify-between left-0 right-0 bottom-0 absolute bg-gray-300",
                    )}>
                        <button className="w-1/2 flex justify-center rounded-b-lg">
                            <IconBase icon="play-outline" size={12} color={"#fff"} />
                        </button>
                        <div className="w-[1px] h-[12px] bg-white " />
                        <button className="w-1/2 flex justify-center rounded-b-lg"
                            onClick={(e) => {
                                data.video = undefined;
                                e.stopPropagation();
                            }}>
                            <IconBase icon="delete-outline" size={12} color={"#fff"} />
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
                </div>
            }
            {!data?.video &&
                <button className="w-[80px] h-[80px] rounded bg-gray-50 flex flex-col items-center justify-center"
                    onClick={onUploadVideo}
                >
                    <IconBase icon="upload-outline" size={'14px'} />
                    <span className="text-lsm text-blue-400">{t('choose_video')}</span>

                </button>
            }

        </div>
    );
})