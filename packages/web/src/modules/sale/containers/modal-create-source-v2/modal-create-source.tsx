import { Modal, Spin } from "antd";
import classNames from "classnames";
import { isNullOrEmpty } from "core-common";
import { SouceIamgeType, SouceType } from "core-model";
import { CreateLeadSourceV2, SelectFileCase, UploadFileCase } from "core-modules";
import { ContactAPI, SystemAPI } from "core-server";
import { observer } from "mobx-react";
import { forwardRef, useImperativeHandle, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { hideLoading, showLoading, uploadProcessService } from "web-common";
import { ButtonBase, IconBase, ImageView, InputEditing, Toast } from "web-components";
import './modal-create-source.css';

interface IProps {
    onReFreshSource?: (value: any) => void
    object_type: SouceType
}

export const ModalCreateSource = observer(forwardRef(({ onReFreshSource, object_type }: IProps, ref) => {
    const [t] = useTranslation('contact', { keyPrefix: 'modal_lead_source' })
    const [open, setOpen] = useState<boolean>(false)
    const [fetchingData, setFetchingData] = useState<boolean>(false)
    const [isLoading, setIsLoading] = useState<boolean>(false)
    const [data, setData] = useState<SouceIamgeType[]>([])
    const [previewImageID, setPreviewImageID] = useState<number | undefined>(undefined)
    const [provider, setProvider] = useState<CreateLeadSourceV2>(new CreateLeadSourceV2())

    const handleCloseModal = async (e) => {
        e.preventDefault()
        setOpen(false)
    }

    const onRefresh = async () => {
        await fetchingDataFunct()
    }

    const onAddNewImageSouce = async (id: number) => {
        let param = {
            "image_id": id,
            "object_type": object_type
        }
        let res = await SystemAPI.addSourceImage(param);
        if (res.Status) {
            Toast(res.Message, "success")
            onRefresh()
        } else {
            Toast(res.Message, "error")
        }
    }

    const fetchingDataFunct = async () => {
        setFetchingData(true)
        let res = await SystemAPI.listSouceIamge({ object_type });
        if (res.Status) {
            setData(res.Data.data)
        }
        setFetchingData(false)
    }

    const checkInputValue = async () => {
        let check = true
        provider.error_name = undefined
        provider.error_code = undefined
        provider.eror_iamge = undefined
        if (isNullOrEmpty(provider.name)) {
            provider.error_name = true
            check = false
        }
        if (isNullOrEmpty(provider.code)) {
            provider.error_code = true
            check = false
        }
        if (isNullOrEmpty(provider.logo_image_id)) {
            provider.eror_iamge = true
            check = false
        }
        return check
    }
    const onClear = async () => {
        setProvider(new CreateLeadSourceV2())
        setData([])
    }

    const readFile = async (file) => {
        let uc = new UploadFileCase(file, file.name);
        await uploadProcessService.doJob(uc, true).then(async (resFile) => {
            console.log("Upload file res", resFile);
            let item = {
                image: file,
                image_link: URL.createObjectURL(file),
                id: resFile.id
            }
            provider.logo_image_id = resFile.id
            setPreviewImageID(resFile.id)
            // await onAddNewImageSouce(resFile.id)
        })
    }

    const onUploadFormLocal = async () => {
        const select_file_case = new SelectFileCase('image', false);
        const files = await select_file_case.process();
        if (!files || files.length === 0) return;
        setIsLoading(true)
        await readFile(files[0]);
        setIsLoading(false)
    };

    const handleCreateSource = async () => {
        let check = await checkInputValue()
        if (check) {
            showLoading()
            const resApi = await ContactAPI.addLeadSource(provider)
            if (resApi.Status) {
                Toast(resApi.Message, "success")
                onClear()
                setOpen(false)
                onReFreshSource && onReFreshSource(resApi.Data.data)
            } else {
                Toast(resApi.Message, "error")
            }
            hideLoading()
        }
    }

    const onClearPreviewImage = () => {
        setPreviewImageID(undefined)
        if (provider.logo_image_id == previewImageID) {
            provider.logo_image_id = undefined
        }
    }

    useMemo(async () => {
        if (open) {
            await fetchingDataFunct()
        }
    }, [open])


    useImperativeHandle(ref, () => ({
        open: () => {
            setOpen(true)
        }
    }));

    return (
        <Modal
            closable={false}
            open={open}
            zIndex={9999}
            footer={null}
            onCancel={() => {
                setOpen(false);
            }}
            className="modal-create-sourceV2 "
        >
            <div className='flex flex-col w-full h-full relative' onClick={e => e.stopPropagation()}>
                <div className='flex flex-row justify-between items-center h-[52px] w-full border-b p-4 border-gray-100'>
                    <span className='text-llg text-black font-medium'>{t("add_new_source")}</span>
                    <div onClick={(e) => handleCloseModal(e)}>
                        <IconBase icon='active' className="cursor-pointer" size='18' color={Colors.black} />
                    </div>
                </div>
                <div className="w-full h-full flex flex-col bg-white overflow-y-auto text-lmd  py-3 px-4">
                    <div className={classNames(
                        "flex flex-row  gap-2 ",
                        { "items-center": !provider?.error_name },
                        { "items-start": provider?.error_name }
                    )}>
                        <span className="text-gray-700 flex-none w-[100px] text-right">{t("source_name")}:</span>
                        <div className="flex flex-col gap-1 w-full">
                            <InputEditing
                                placeholder={t("enter_name") || ""}
                                onChange={(value) => {
                                    provider.name = value!
                                }}
                                value={provider.name}
                            />
                            {provider?.error_name && <span className="text-red-300 text-xs">{t("error_enter_name")}</span>}
                        </div>
                    </div>
                    <div className="flex flex-row items-start gap-2 ">
                        <span className="text-gray-700 flex-none w-[100px] text-right">{ }</span>
                        <div className="flex flex-col gap-1 py-3">
                            <div className="flex flex-row gap-3 flex-wrap">
                                {data?.map((item, index) =>
                                    <div
                                        onClick={() => {
                                            provider.logo_image_id = item.image_id
                                        }}
                                        key={index}
                                        className={classNames(
                                            "border h-10 w-10 flex items-center justify-center rounded-md cursor-pointer",
                                            { "border-gray-100": provider.logo_image_id != item?.image_id || item?.image_id == null },
                                            { "border-blue-600": provider.logo_image_id == item?.image_id }
                                        )}
                                    >
                                        <ImageView
                                            id={item.image_id}
                                            className="w-[26px] h-[26px] object-contain"
                                        />
                                    </div>
                                )}
                                {previewImageID ?
                                    <div
                                        onClick={() => {
                                            provider.logo_image_id = previewImageID
                                        }}
                                        className={classNames(
                                            "relative",
                                            "border h-10 w-10 flex items-center justify-center rounded-md cursor-pointer",
                                            { "border-gray-100": provider.logo_image_id != previewImageID || previewImageID == undefined },
                                            { "border-blue-600": provider.logo_image_id == previewImageID }
                                        )}
                                    >
                                        <ImageView
                                            id={previewImageID}
                                            className="w-[26px] h-[26px] object-contain"
                                        />
                                        <div
                                            onClick={(e) => {
                                                e.preventDefault()
                                                e.stopPropagation()
                                                onClearPreviewImage()
                                            }}
                                            className="absolute -top-2 -right-2 bg-red-400 text-white rounded-full w-4 h-4 flex items-center justify-center">
                                            <IconBase icon='close-outline' size={12} color={Colors.white} />
                                        </div>
                                    </div>
                                    :
                                    <button
                                        onClick={() => {
                                            onUploadFormLocal()
                                        }}
                                        className={classNames(
                                            "border border-gray-100 w-10 h-10 bg-gray-50 rounded-md cursor-pointer flex items-center justify-center",
                                        )}
                                    >
                                        <IconBase icon={"add-outline"} size={16} />
                                    </button>
                                }

                            </div>
                            {/* <span className="text-red-300 text-xs">{t("error_enter_image")}</span> */}
                            {provider?.eror_iamge && <span className="text-red-300 text-xs">{t("error_enter_image")}</span>}
                        </div>


                    </div>
                    <div className={classNames(
                        "flex flex-row  gap-2 mb-1 ",
                        { "items-center": !provider?.error_name },
                        { "items-start": provider?.error_name }
                    )}>
                        <span className="text-gray-700 flex-none w-[100px] text-right">{t("codeV2")}:</span>
                        <div className="flex flex-col gap-1 w-full">
                            <InputEditing
                                placeholder={t("enter_code") || ""}
                                onChange={(value) => {
                                    provider.code = value!
                                }}
                                value={provider.code}
                            />
                            {provider?.error_code && <span className="text-red-300 text-xs">{t("error_enter_code")}</span>}
                        </div>
                    </div>

                    <div className="flex flex-row items-center gap-2  mb-1">
                        <span className="text-gray-700 flex-none w-[100px] text-right">{t("url")}:</span>
                        <div className="w-full">
                            <InputEditing
                                placeholder={t("enter_url") || ""}
                                onChange={(value) => {
                                    provider.url = value!
                                }}
                                value={provider.url}
                            />
                        </div>
                    </div>
                    <div className="flex flex-col gap-1">
                        <div className="flex flex-row gap-2">
                            <span className="text-gray-700 flex-none w-[100px] text-right">{t("description")}:</span>
                            <div></div>
                        </div>
                        <div className="pl-[44px]">
                            <textarea
                                placeholder={t("enter_description") || ""}
                                onChange={(value) => {
                                    provider.description = value.target.value
                                }}
                                className="outline-none border border-gray-100 h-[100px] w-full p-2 "
                                value={provider.description}
                            />
                        </div>
                    </div>

                </div>
                <div className="flex justify-end items-center gap-3 px-3 py-2.5 border-t border-gray-100">
                    <ButtonBase
                        label={t("cancel")!}
                        size='xs'
                        template='ActionBase'
                        onClick={(e) => {
                            handleCloseModal(e)
                        }}
                    />
                    <ButtonBase
                        label={t("add_new")!}
                        iconLeft='add-outline'
                        size='small'
                        template='ActionBlue'
                        onClick={(e) => {
                            handleCreateSource()
                        }}
                    />
                </div>
                {isLoading && <div className="w-full h-full absolute top-0 left-0 bg-black/10 flex items-center justify-center">
                    <Spin />
                </div>}
            </div>
        </Modal >
    )
}));

