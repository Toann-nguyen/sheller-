import { Dropdown, Modal } from "antd";
import { useCreateProjectContext } from "core-modules";
import { useCoreStores } from "core-store";
import { observer } from "mobx-react";
import { forwardRef, useImperativeHandle, useState } from "react";
import { useTranslation } from "react-i18next";
import { colorPicker } from "web-assets";
import { hideLoading, showLoading } from "web-common";
import { ButtonBase, DatePickerAnt, IconBase, ImageView, Toast } from "web-components";
import "./add-project-task.css";
interface IProps {
}
export const AddProjectTask = observer(forwardRef(({ }: IProps, ref) => {
    const [isOpen, setOpen] = useState(false);
    const [t] = useTranslation("task", { keyPrefix: "add_project" });
    const { sessionStore, cacheStore } = useCoreStores();
    const { data, onSubmit } = useCreateProjectContext();
    const open = () => {
        setOpen(true)
    }

    const close = () => {
        setOpen(false)
    }

    useImperativeHandle(ref, () => ({
        open,
    }))

    const submit = async () => {
        if (!data?.name) {
            Toast(t("please_enter_name"), "error")
            return;
        }
        showLoading();
        let res = await onSubmit()
        hideLoading();
        if (res.status) {
            Toast(res.message!, "success")
            cacheStore.getProjectTask();
            close()
        } else {
            Toast(res.message!, "error")
        }
    }

    const renderPicker = () => {
        return <div className="grid grid-cols-6 gap-2 bg-white shadow-lg p-2">
            {colorPicker.map((item, index) =>
                <div key={index} onClick={() => data!.color = item}
                    className="cursor-pointer w-5 h-5 hover:scale-125 rounded" style={{ backgroundColor: item }}>
                </div>
            )}
        </div>
    }

    return <Modal className="add-project-task"
        footer={null}
        title={null}
        closeIcon={null}
        closable={false}
        open={isOpen}>
        <div className="w-[600px] h-[500px] flex flex-col bg-white">
            <div className="p-3 border-b flex justify-between flex-row items-center">
                <span className="text-lg">{t("title")}</span>
                <button onClick={() => close()}>
                    <IconBase icon="close-outline" size={16} />
                </button>
            </div>
            <div className="p-3 text-gray-700 space-y-2 flex flex-col h-full">
                <div className="flex flex-row items-center space-x-2">
                    <span className="w-[100px] flex-none text-right">{t("name")}:</span>
                    <Dropdown
                        dropdownRender={() => renderPicker()}
                        trigger={["click"]}
                    >
                        <div className="w-4 h-4 rounded  flex-none"
                            style={{ backgroundColor: data?.color }}
                        />
                    </Dropdown>

                    <input
                        placeholder={t("enter_name")!}
                        value={data?.name}
                        onChange={(e) => {
                            data!.name = e.target.value
                        }}
                        autoComplete="off"
                        className={`focus:outline-none border-b bg-transparent focus:ring-2 
                    focus:ring-transparent w-full  hover:none `}
                    />
                </div>
                <div className="flex flex-row space-x-2">
                    <span className="w-[100px] flex-none text-right">{t("owner")}:</span>
                    <div className="flex flex-row items-center space-x-1">
                        {sessionStore.profile?.avatar_image_id ?
                            <ImageView id={sessionStore.profile?.avatar_image_id}
                                className='w-5 h-5 rounded-full border object-cover' />
                            :
                            <div className='w-5 h-5 rounded-full flex justify-center items-center border bg-green-400'>
                                <span className='text-xs text-white font-medium'>{sessionStore.profile?.fullname?.substr(0, 1)}</span>
                            </div>
                        }
                        <span className="text-lmd">{sessionStore.profile?.fullname}</span>
                    </div>
                </div>
                <div className="flex flex-row">
                    <span className="w-[100px] flex-none text-right">{t("start_time")}:</span>
                    <DatePickerAnt format={"DD/MM/YYYY"}
                        className=""
                        value={data?.start_date}
                        onChange={(value) => {
                            data!.start_date = value
                        }}
                        clearIcon={false}
                    />
                </div>
                <div className="flex flex-row">
                    <span className="w-[100px] flex-none text-right">{t("end_time")}:</span>
                    <DatePickerAnt format={"DD/MM/YYYY"}
                        className=""
                        value={data?.end_date}
                        onChange={(value) => {
                            data!.end_date = value
                        }}
                        clearIcon={false}
                    />
                </div>
                <div className="flex flex-col space-y-1">
                    <span className="">{t("note")}:</span>
                    <textarea
                        placeholder={t("enter_note")!}
                        value={data?.description}
                        onChange={(e) => {
                            data!.description = e.target.value
                        }}
                        autoComplete="off"
                        className={`focus:outline-none border p-2 bg-transparent focus:ring-2 
                    focus:ring-transparent w-full h-[80px] hover:none `}
                    />
                </div>
                <div className="flex flex-col space-y-1">
                    <span className="">{t("target")}:</span>
                    <textarea
                        placeholder={t("enter_target")!}
                        value={data?.target}
                        onChange={(e) => {
                            data!.target = e.target.value
                        }}
                        autoComplete="off"
                        className={`focus:outline-none h-[80px] border p-2 bg-transparent focus:ring-2 
                    focus:ring-transparent w-full  hover:none `}
                    />
                </div>
            </div>
            <div className="flex flex-row p-3 border-t space-x-2 justify-end">
                <ButtonBase template="ActionBgNone" label={t("cancel")!} size="xs" onClick={close} />
                <ButtonBase template="ActionBlue" iconLeft="done-outline" label={t("done")!} size="xs"
                    onClick={submit}
                />
            </div>
        </div>
    </Modal>
}))