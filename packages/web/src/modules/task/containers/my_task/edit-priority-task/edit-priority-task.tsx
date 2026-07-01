import { Dropdown, Modal } from "antd";
import { TYPE_EDIT_STATUS } from "core-model";
import { useMyTasksContext } from "core-modules";
import { observer } from "mobx-react";
import { forwardRef, useImperativeHandle, useReducer, useState } from "react";
import { useTranslation } from "react-i18next";
import { Colors, colorPicker } from "web-assets";
import { hideLoading, showLoading } from "web-common";
import { ButtonBase, IconBase, Toast } from "web-components";
import "./edit-priority-task.css";
interface IProps {
}
export const EditPriorityTask = observer(forwardRef(({ }: IProps, ref) => {
    const [isOpen, setOpen] = useState(false);
    const [t] = useTranslation("task", { keyPrefix: "edit_priority" });
    const { editPriorityTask, config } = useMyTasksContext();
    const [, forceUpdate] = useReducer(x => x + 1, 0);
    const [isEdit, setEdit] = useState(false);
    const [priorities, setPriorities] = useState<any>([])
    const [dataCreate, setDataCreate] = useState({
        name: "",
        color: "#008fdd",
        status: TYPE_EDIT_STATUS.NEW,
    })
    const open = () => {
        setPriorities(JSON.parse(JSON.stringify(config?.listPriority)))
        setOpen(true)
    }

    const close = () => {
        setOpen(false)
    }

    useImperativeHandle(ref, () => ({
        open,
    }))

    const submit = async () => {
        showLoading();
        let res = await editPriorityTask(priorities)
        hideLoading();
        if (res.Status) {
            Toast(res.message!, "success")
            close()
        } else {
            Toast(res.message!, "error")
        }
    }
    const onDelete = async (item) => {
        item.status = TYPE_EDIT_STATUS.DELETE;
        forceUpdate();
    }
    const addItem = async () => {
        showLoading();
        if (dataCreate.name) {
            setPriorities([...priorities, dataCreate])
            setDataCreate({
                name: "",
                color: "#008fdd",
                status: TYPE_EDIT_STATUS.NEW,
            })
        }
        hideLoading();
        setEdit(false)
    }

    const renderPicker = (item) => {
        return <div className="grid grid-cols-6 gap-2 bg-white shadow-lg p-2">
            {colorPicker.map((color, index) =>
                <div key={index} onClick={() => {
                    item!.color = color;
                    forceUpdate();
                }}
                    className="cursor-pointer w-5 h-5 hover:scale-125 rounded" style={{ backgroundColor: color }}>
                </div>
            )}
        </div>
    }

    console.log('priorities', priorities)

    return <Modal className="edit-status-task"
        footer={null}
        title={null}
        closeIcon={null}
        closable={false}
        open={isOpen}>
        <div className="w-[600px] h-[500px] flex flex-col bg-white">
            <div className="p-3 border-b flex justify-between flex-row items-center">
                <span className="text-lg">{t("title_priority")}</span>
                <button onClick={() => close()}>
                    <IconBase icon="close-outline" size={16} />
                </button>
            </div>
            <div className="p-3 text-gray-700 space-y-2 flex flex-col h-full overflow-y-auto">
                <div>
                    <div>
                        <span className="font-medium">{t("field")}: {t("priority")}</span>
                    </div>
                    <div className="flex flex-col">
                        <span className="font-medium">{t("description")}:</span>
                        <textarea
                            className="p-2"
                            disabled
                            placeholder={t("description_not_edit")!}
                        />
                    </div>
                </div>
                {priorities.filter(x => x.status === TYPE_EDIT_STATUS.NEW || x.status === TYPE_EDIT_STATUS.EDIT).map((item, index) =>
                    <div key={index} className="flex flex-row w-full justify-between items-center space-x-4 h-9 border-b">
                        <div className="flex flex-row w-full items-center space-x-2">
                            <Dropdown
                                dropdownRender={() => renderPicker(item)}
                                trigger={["click"]}
                            >
                                <div className="w-4 h-4 rounded-full flex justify-center items-center"
                                    style={{ backgroundColor: item?.color }}
                                >
                                    <IconBase icon="arrowdown" size={16} color={"#fff"} />
                                </div>
                            </Dropdown>
                            <div className="flex flex-row justify-start w-full">
                                <input value={item.name}
                                    className="focus:outline-none focus:border-b w-full"
                                    onChange={(e) => {
                                        item.name = e.target.value;
                                        forceUpdate();
                                    }}
                                />
                            </div>
                        </div>
                        <button onClick={() => { onDelete(item) }}>
                            <IconBase icon="close-outline" size={16} color={Colors.gray[500]} />
                        </button>
                    </div>
                )}
                {isEdit ?
                    <div className="flex flex-row w-full justify-between items-center space-x-4 h-9 border-b">
                        <div className="flex flex-row w-full items-center space-x-2">
                            <Dropdown
                                dropdownRender={() => renderPicker(dataCreate)}
                                trigger={["click"]}
                            >
                                <div className="w-4 h-4 rounded-full flex justify-center items-center"
                                    style={{ backgroundColor: dataCreate?.color }}
                                >
                                    <IconBase icon="arrowdown" size={16} />
                                </div>
                            </Dropdown>
                            <div className="flex flex-row justify-start w-full">
                                <input value={dataCreate.name}
                                    autoFocus
                                    className="focus:outline-none focus:border-b w-full"
                                    onChange={(e) => {
                                        dataCreate.name = e.target.value;
                                        forceUpdate();
                                    }}
                                    onBlur={addItem}
                                />
                            </div>
                        </div>
                    </div>
                    :
                    <button onClick={() => { setEdit(true) }}
                        className="flex flex-row items-center space-x-2">
                        <IconBase icon="add-outline" size={12} color={Colors.blue[400]} />
                        <span className="text-blue-400">{t("add")}</span>
                    </button>
                }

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