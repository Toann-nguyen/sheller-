import { Dropdown, MenuProps } from "antd";
import classNames from "classnames";
import { SelectFileCase, useProviderMeetupStartContext } from "core-modules";
import { ResourceAPI } from "core-server";
import { observer } from "mobx-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { AudioView, IconBase, ImageView } from "web-components";

export const MediaMeetupStart = observer(() => {
    const { data } = useProviderMeetupStartContext();
    const [t, i18n, ready] = useTranslation('contact', { keyPrefix: 'care_offline_contact' });
    const [record, setRecord] = useState(false);
    const items: MenuProps['items'] = [
        {

            key: '1',
            label: "Mic 1"
        },
        {

            key: '2',
            label: "Mic 2"
        },
        {

            key: '3',
            label: "Mic 3"
        },
    ];
    const onUploadImage = async () => {
        const select_file_case = new SelectFileCase("image", false, ".jpg, .png, .jpeg");
        const files = await select_file_case.process();
        if (!files || files.length === 0) return;
        uploadFile(files[0], "image");
    }

    const onUploadRecord = async () => {
        const select_file_case = new SelectFileCase("audio", false, ".m4a");
        const files = await select_file_case.process();
        console.log('files', files)
        if (!files || files.length === 0) return;
        uploadFile(files[0], "record");
    }

    const uploadFile = async (file, type: "image" | "record") => {
        let formData: any = new FormData();
        formData.append("file", file);
        let resApi = await ResourceAPI.uploadFile(formData);
        if (resApi.Status) {
            data.media = [...data.media, { type: type, id: resApi.Data.data.id }]
        }
    }

    return <div className="w-full flex flex-col pt-5">
        <span className=" pb-3 font-medium">{t("media")}</span>
        <div className={classNames("w-full h-[160px] border-2 border-dashed flex", { "bg-gray-50": record })} >
            {!record && <div className="w-full flex space-x-6 justify-center items-center">
                <button onClick={() => onUploadImage()} disabled={data.status} className="border w-14  h-14 rounded-sm flex justify-center items-center"> <IconBase icon="uploadimage-outline" color={Colors.gray[500]} /> </button>
                {/* <button onClick={() => setRecord(!record)} className="border w-14  h-14 rounded-sm flex justify-center items-center"> <img src="/images/microphone-outline.png" /> </button> */}
                <button onClick={() => { onUploadRecord() }}
                    disabled={data.status}
                    className="border w-14  h-14 rounded-sm flex justify-center items-center"> <img src="/images/cloudupload-outline.png" /> </button>
            </div>}
            {record && <div className="w-full flex flex-col">
                <div className="w-full flex flex-row  justify-end items-center space-x-2 p-3">
                    <button onClick={() => onUploadImage()}> <IconBase icon="uploadimage-outline" color={Colors.gray[500]} /></button>
                    <button className="" onClick={() => { onUploadRecord() }}> <img src="/images/cloudupload-outline.png" />  </button>
                </div>
                <div className="w-full flex flex-col space-y-2 justify-center items-center">
                    <span>{t("action_record")}</span>
                    <button className="" onClick={() => { setRecord(!record) }}> <img src="/images/voice1.png" /> </button>
                </div>
                <div className="flex flex-row  justify-end items-end px-3 pt-4">
                    <Dropdown
                        trigger={["click"]}
                        placement="bottomRight"
                        menu={{
                            items: items,
                        }}>
                        <button className="" onClick={() => { }}>  <IconBase icon="settings-outline" color={Colors.gray[500]} />  </button>
                    </Dropdown>
                </div>
            </div>
            }
        </div>

        <div className="flex flex-row overflow-y-auto py-3 gap-x-2">
            {data.media.filter((x) => x.type === "image").map((item) =>
                <div key={item.id} className="relative">
                    <ImageView id={item.id} className="w-[100px] h-[100px] border" />
                    <button className="absolute top-0 right-0"
                        disabled={data.status}
                        onClick={() => data.media = data.media.filter(x => x.id != item.id)}
                    >
                        <IconBase icon="close" color={Colors.red[400]} size={20} />
                    </button>
                </div>
            )}
        </div>
        <div className="flex flex-col space-y-1">
            {data.media.filter((x) => x.type === "record").map((item) =>
                <div key={item.id} className="flex flex-row space-x-2">
                    <AudioView id={item.id} />
                    <button
                        disabled={data.status}
                        onClick={() => data.media = data.media.filter(x => x.id != item.id)}
                    >
                        <IconBase icon="delete-outline" color={Colors.gray[500]} size={20} />
                    </button>
                </div>
            )}
        </div>
    </div>
})