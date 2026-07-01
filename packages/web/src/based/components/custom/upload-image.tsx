 import classNames from "classnames";
import { SelectFileCase } from "core-modules";
import { ReactNode, useCallback, useEffect, useState } from "react";
import { useDropzone } from "react-dropzone";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { IconBase } from "../common";
import { ImageStorage } from "./ImageStorage";

interface IProps {
    placeholder?: string;
    className?: string;
    id?: string;
    images?: string[] | File[];
    upload_storage_type?: "location" | "class" | "program";
    local_uuid?: string;
    onChangeImage: (images: string[] | File[]) => void,
    onSelectPreview: (image: string | File) => void,
    imageSizeLabel?: string;
    disable?: boolean;
    defaultAvatar?: string | File;
}

export const UploadImage = ({ id, className, images, onChangeImage, imageSizeLabel, onSelectPreview, disable, defaultAvatar }: IProps) => {
    const [tCommon] = useTranslation('common', { keyPrefix: 'upload' })
    const [preview, setPreview] = useState<File | string | any>()
    const [_disable, setDisable] = useState<boolean>(disable ? disable : false)
    useEffect(() => { if (disable) setDisable(disable) }, [disable])


    const onDrop = useCallback(async acceptedFiles => {
        if (acceptedFiles && acceptedFiles.length > 0) {
            onChangeImage([acceptedFiles])
        }
    }, [])
    const { getRootProps, getInputProps, isDragActive } = useDropzone({ onDrop, noClick: true, disabled: false })

    const onChange = async (e) => {
        if (e.target.files && e.target.files.length > 0) {
            onChangeImage(e.target.files)
        }
    }
    useEffect(() => {
        if (images && images.length > 0) {
            setPreview(images[0]);
        } else {
            setPreview(undefined);
        }
    }, [images])

    const onUploadFormLocal = async () => {
        const select_file_case = new SelectFileCase("image", true);
        const files = await select_file_case.process();
        if (!files || files.length === 0) return;
        onChangeImage(files)
    }

    const renderUploadNotItem = () => {
        if (!images || images.length === 0)
            return <div className="w-full h-full justify-center items-center flex">
                <button className={classNames("left-0 right-0 flex w-full flex-col justify-center items-center  overflow-hidden", { "opacity-50": isDragActive })}>
                    <IconBase icon="upload-outline" size={"16px"} />
                    <span className="mt-3">{tCommon('drag_image_upload')}{imageSizeLabel}</span>
                    <span className="text-blue-400">{tCommon('choose_image')}</span>
                </button>
            </div>
        return null;
    }

    const renderUploadContent = (): ReactNode | undefined => {
        if (images && images.length > 0) {
            return <button
                className={classNames(" flex-none relative rounded overflow-hidden flex flex-col justify-center items-center", { "opacity-50": isDragActive, },
                )}>
                {preview &&
                    <button className="relative"
                        onClick={(e) => {
                            onSelectPreview(preview);
                            e.stopPropagation()
                        }}
                    >
                        {preview?.id &&
                            <img src={preview.url}
                                className={`h-[140px] w-[320px] object-cover`}
                            />
                        }
                        {preview?.type &&
                            <ImageStorage
                                src={typeof preview === "string" ? preview : undefined}
                                file={typeof preview !== "string" && preview?.type ? preview as any : undefined}
                                className={`h-[140px] w-[320px] object-cover`}
                            />
                        }
                        {defaultAvatar === preview &&
                            <div className="absolute right-0 top-0 bg-white">
                                <IconBase icon="target-outline" color={Colors.green[500]} />
                            </div>
                        }
                    </button>
                }
                <div className=" pt-2 flex flex-row">
                    <button
                        className={classNames(className + "  flex-none relative rounded overflow-hidden flex justify-center items-center", { "opacity-50": isDragActive })}>
                        <div className="absolute flex flex-col justify-center items-center">
                            <IconBase icon="upload-outline" size={"16px"} />
                            <span className="text-sm">{imageSizeLabel}</span>
                        </div>
                    </button>
                    <div className="flex flex-row overflow-y-auto w-[320px] space-x-2">
                        <div className={" w-[64px] h-[36px] flex-none flex flex-col justify-center items-center"}>
                            <IconBase icon="upload-outline" size={"12px"} />
                            <span className="text-sm">400x200</span>
                        </div>
                        {images.map((item, index) =>
                            <button key={index}
                                className="relative group2"
                                onClick={(e) => {
                                    setPreview(item);
                                    e.stopPropagation()
                                }}>
                                {item?.id &&
                                    <img src={item.url}
                                        className={"w-[64px] h-[36px] object-cover"}
                                    />
                                }
                                {item?.type &&
                                    <ImageStorage
                                        file={item}
                                        className={"w-[64px] h-[36px] object-cover"}
                                    />
                                }
                                <button className="absolute top-0 right-0 group2:block hidden">
                                    <IconBase icon="close-outline" size={"16px"} />
                                </button>
                            </button>
                        )}
                    </div>
                </div>
            </button >
        }
        return null;
    }



    return <div className={classNames('w-[320px] h-[190px] flex-none bg-gray-50',
        { "disabled-element": _disable }
    )} onClick={onUploadFormLocal}>
        <div {...getRootProps()} className={"w-[320px] h-[180px] relative flex-none "}>
            {renderUploadNotItem()}
            {renderUploadContent()}
            <input
                id={id || 'upload_image'}
                {...getInputProps()}
                accept="image/png, image/jpg, image/jpeg"
                onChange={onChange}
                multiple={false} />
        </div>
    </div >
}
