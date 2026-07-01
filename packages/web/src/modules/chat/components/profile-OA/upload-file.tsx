import { Modal } from "antd";
import { SelectFileCase } from "core-modules";
import { FileDetail, hresUrl } from "core-server";
import { observer } from "mobx-react";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { IconBase, Toast } from "web-components";
import "./modal-preview-image.css";

interface IProps {
    fileId?: number,
    filePath?: string
    filename?: string
    value?: FileDetail
    onChange: (value: any) => void
    mutipleSelect?: boolean
}

export const UploadFile = observer(({
    fileId,
    filename,
    filePath,
    value,
    onChange,
    mutipleSelect,
}: IProps) => {
    const [t, i18n, ready] = useTranslation('chat', { keyPrefix: "profile_OA" });
    const [isOpenViewDocument, onViewDocument] = useState(false)
    const [selectedImages, setSelectedImages] = useState<File>(); // State to store selected image files
    const [src, setSrc] = useState<string>()

    useEffect(() => {
        if (fileId) {
            // console.log("baseUrl",baseUrl)
            let url = hresUrl + "/resource/view/" + fileId //+ `&v=${Date.now()}`
            console.log(url, "ủl")
            setSrc(url);
        }
    }, [fileId])

    const handleDeleteFile = () => {
        onChange(undefined)
    }

    const addBusinessCertificate = (file: File) => {
        let newFile = new FileDetail()
        newFile.name = file.name
        newFile.type = file.type
        newFile.lastModified = file.lastModified
        onChange(newFile)
    }

    const onUploadFormLocal = async () => {
        const select_file_case = new SelectFileCase("image", mutipleSelect);
        const files = await select_file_case.process();
        if (!files || files.length === 0) return;
        if (files[0].name == selectedImages?.name) return Toast(t("image_aready_selected"), "warning")
        setSelectedImages(files[0])
        addBusinessCertificate(files[0])
    }

    const handleImagePreview = (file: File) => {
        const reader = new FileReader();

        reader.onload = (e: ProgressEvent<FileReader>) => {
            if (e.target && e.target.result && typeof e.target.result === 'string') {
                // Create a new image element to display the preview
                const image = new Image();
                image.src = e.target.result;
                image.alt = 'Image Preview';
                image.className = "aspect-[16/9] object-cover"
                // Append the image to the DOM or update an existing container
                // For simplicity, we'll append it to the component
                const imageContainer = document.getElementById(`image-container-${selectedImages?.name}`);
                if (imageContainer) {
                    imageContainer.innerHTML = '';
                    imageContainer.appendChild(image);
                }
            }
        };
        reader.readAsDataURL(file);
    };


    return (
        <div className="flex flex-row items-end space-x-1 cursor-pointer"
            onClick={() => onUploadFormLocal()}
        >
            {!value &&
                <div className="flex flex-row items-center space-x-2">
                    <IconBase icon="upload-outline" size={14} color={Colors.blue[400]} />
                    <span className="text-lmd text-blue-400">{t('upload')}</span>
                </div>
            }
            {value && <div className="flex flex-row items-center space-x-2">
                <span
                    onClick={(e) => {
                        selectedImages && handleImagePreview(selectedImages)
                        e.stopPropagation()
                        onViewDocument(true)
                    }
                    }
                    className="text-blue-600 text-lmd underline cursor-pointer">
                    {value.name}
                </span>
                <button className="pr-[5px]"
                    onClick={(e) => {
                        handleDeleteFile();
                        e.stopPropagation()
                    }}
                >
                    <IconBase icon="delete-outline" size={16} color={Colors.gray[400]} />
                </button>
            </div>}


            <div onClick={(e) => {
                e.stopPropagation()
            }}>
                <Modal
                    zIndex={9999}
                    closable={false}
                    style={{ top: "5vh" }}
                    bodyStyle={{ height: "400px", }}
                    open={isOpenViewDocument}
                    footer={null}
                    className="preview-images"
                    width={600}
                    onCancel={(e) => {
                        onViewDocument(false);
                    }}
                >
                    <div className="w-full flex flex-col justify-center items-center px-3" >
                        <div className="flex w-full h-[50px] flex-none flex-row justify-end py-3">
                            <button
                                onClick={() => onViewDocument(false)}
                                className="cursor-pointer p-1 rounded-xl hover:bg-gray-50">
                                <IconBase
                                    icon="close-outline"
                                    size={20}
                                />
                            </button>
                        </div>
                        <div className="w-full h-[350px]" id={`image-container-${selectedImages?.name}`}>
                            {fileId && <img
                                className="w-full h-full aspect-[16/9]"
                                src={src}
                            />}
                        </div>
                    </div>
                </Modal>
            </div>

        </div>
    )
})
