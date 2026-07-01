import { ListTemplateRFIDContextType, useCreateTemplateRFIDContext } from "core-modules";
import { ResourceAPI } from "core-server";
import { dataRFIDMaterial, dataRFIDTag, dataRFIDTagType } from "core/src/based/servers/params/create-rfid.param";
import { observer } from "mobx-react";
import { useContext } from "react";
import { useTranslation } from "react-i18next";
import { v4 } from "uuid";
import { hideLoading, showLoading } from "web-common";
import { ButtonBase, RadioGroup, Toast, UploadSingleImage } from "web-components";

interface IProps {
    context: any;
}
export const CreateTemplateRFID = observer(({ context }: IProps) => {
    const [t2] = useTranslation("tag-rfid", { keyPrefix: "modal_template" });
    const [t] = useTranslation("tag-rfid", { keyPrefix: "add" });
    const { itemUpdate, onRefresh, isCreate } = useContext(context) as ListTemplateRFIDContextType;
    const { data, onClear, onSubmit, onUpdate } = useCreateTemplateRFIDContext()

    const uploadImage = async (file) => {
        let nameImage = v4();
        let preFile = await ResourceAPI.prepare({
            mimetype: "image/jpeg",
            name: nameImage,
        })
        if (preFile.Status) {
            let upload_url = preFile.Data.data.upload_url;
            let formData = new FormData();
            formData.append("file", file);
            let resUpload = await fetch(upload_url, {
                method: 'POST',
                body: formData
            })
            let res1 = await resUpload.json();
            data.image_id = res1.data.id;
        }
    }

    const onAction = async () => {
        if (itemUpdate) {
            showLoading();
            let res = await onUpdate();
            hideLoading();
            if (res.status) {
                Toast(t(res.message), "success")
                onRefresh()
            } else
                Toast(res.message, "error")
        } else {
            showLoading();
            let res = await onSubmit();
            hideLoading();
            if (res.status) {
                Toast(t(res.message), "success")
                onRefresh()
            } else
                Toast(res.message, "error")
        }
    }
    return <div className="flex flex-col ">
        <div className="flex flex-row bg-gray-50 p-3 w-full space-x-8">
            <div className=" flex flex-col space-y-1 w-full">
                <div className="space-x-2 flex flex-row items-center">
                    <span className="w-[75px] text-right">{t('name_template')}:</span>
                    <input className="w-2/3 bg-transparent text-left flex-none focus:outline-none border-b" placeholder={t("enter_name")!}
                        onChange={(e) => { data.name = e.target.value }}
                        value={data.name}
                    />
                </div>
                <div className="space-x-2 flex flex-row items-center">
                    <span className="w-[75px] text-right">{t("size")}:</span>
                    <input className="w-10 bg-transparent text-right flex-none focus:outline-none border-b" placeholder="0"
                        onChange={(e) => { data.long = e.target.value }}
                        value={data.long}
                    />
                    <span>x</span>
                    <input className="w-10 bg-transparent text-right flex-none focus:outline-none border-b" placeholder="0"
                        onChange={(e) => { data.width = e.target.value }}
                        value={data.width}
                    />
                    <span>x</span>
                    <input className="w-10 bg-transparent text-right flex-none focus:outline-none border-b" placeholder="0"
                        onChange={(e) => { data.height = e.target.value }}
                        value={data.height}
                    />
                    <span>{t("size_label")}</span>
                </div>
                <div className="flex flex-row justify-between w-full items-center">
                    <div className="flex flex-col space-y-2">
                        <div className="space-x-2 flex flex-row items-center">
                            <span className="w-[75px] text-right">{t("material")}:</span>
                            <RadioGroup
                                onChange={(value) => data.material = value}
                                value={data.material}
                                data={dataRFIDMaterial.map((x => {
                                    return {
                                        label: t(x.name),
                                        value: x.id
                                    }
                                }))} />
                        </div>
                        <div className="space-x-2 flex flex-row items-start">
                            <span className="w-[75px] text-right">{t("type_tag")}:</span>
                            <RadioGroup vertical
                                onChange={(value) => data.tag_type = value}
                                value={data.tag_type}
                                data={dataRFIDTagType.map((x => {
                                    return {
                                        label: x.name,
                                        value: x.id
                                    }
                                }))} />
                        </div>
                        <div className="space-x-2 flex flex-row items-center">
                            <span className="w-[75px] text-right">{t("tag")}:</span>
                            <RadioGroup
                                onChange={(value) => data.tag = value}
                                value={data.tag}
                                data={dataRFIDTag.map((x => {
                                    return {
                                        label: x.name,
                                        value: x.id
                                    }
                                }))} />
                        </div>
                        <div className="flex flex-col">
                            <span className="w-[75px] text-right">{t("note")}:</span>
                            <div className="pl-5">
                                <textarea
                                    className="w-full focus:outline-none p-2 rounded"
                                    placeholder={t("enter_note")!}
                                    onChange={(e) => { data.description = e.target.value }}
                                    value={data.description}
                                />
                            </div>
                        </div>
                    </div>
                    {isCreate &&
                        <div className="flex justify-center items-center">
                            <UploadSingleImage
                                className="bg-white h-[120px] w-[214px] object-cover"
                                onChangeImage={(file) => { uploadImage(file) }}
                                id={data.image_id}
                            />
                        </div>
                    }
                </div>
            </div>

        </div>
        <div className="flex flex-row space-x-2 py-2 border-y justify-end px-3">
            <ButtonBase
                onClick={onClear}
                label={t2('cancel') || ''}
                size='xs'
                template="ActionBgNone"
            />
            <ButtonBase
                onClick={onAction}
                iconLeft='save-outline'
                label={t2(itemUpdate ? "update" : 'create') || ''}
                size='xs'
                template="ActionBlue"
            />
        </div>
    </div>
})