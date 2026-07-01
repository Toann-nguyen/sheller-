import { Modal } from "antd";
import classNames from "classnames";
import { observer } from "mobx-react";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { ButtonBase, IconBase, InputEditing } from "web-components";
import './modal-copy.css';

type DataProps = {
    report_name: string
    report_description: string
}

interface IProps {
    isOpen?: boolean
    onOk?: (data: DataProps) => void
}

export const ModalCoppyExportFile = observer(({ isOpen, onOk }: IProps) => {
    const { t, } = useTranslation("common", { keyPrefix: "modal_copy" });
    const [isActiveModel, setActiveModel] = useState(false)
    const [activeCheck, setCheck] = useState(false)
    const [data, setData] = useState<DataProps>(
        {
            report_name: "",
            report_description: ""
        }
    )
    useEffect(() => {
        if (isOpen) {
            setActiveModel(true)
        }
    }, [isOpen])

    const onCloseModal = () => {
        setActiveModel(false)
        setCheck(false)
    }


    const onConfirm = () => {
        let passFail = data.report_name == ""
        if (!passFail) {
            onOk && onOk(data)
            onCloseModal()
        } else {
            setCheck(true)
        }
    }

    return (
        <Modal
            closable={false}
            open={isActiveModel}
            footer={null}
            onCancel={() => {
                setActiveModel(false);
            }}
            className='ant-modal-copy-common'
        >
            <div className="w-full h-full p-0" >
                <div className="flex justify-between p-3 items-center font-medium border-b">
                    <span>{t("copy_report")}</span>
                    <button onClick={() => onCloseModal()}>
                        <IconBase icon="close-outline" />
                    </button>
                </div>
                <div className="w-full p-4">
                    <div className="flex space-x-2">
                        <span className="flex-none">{t("name_report")}:</span>
                        <div className="w-full flex items-center">
                            <InputEditing
                                value={data.report_name}
                                className={classNames("", {
                                    "border-b border-red-400": activeCheck
                                })}
                                placeholder={t("enter_report_name") || ""}
                                onChange={(value) => setData({ ...data, report_name: value! })!}
                            />
                        </div>
                    </div>

                    <div className="flex flex-col w-full">
                        <span>{t("description")}:</span>
                        <textarea
                            value={data.report_description}
                            onChange={(e) => setData({ ...data, report_description: e.target.value })}
                            placeholder={t("enter_desc")!}
                            className="w-full h-[120px] border p-2 outline-none" />
                    </div>

                </div>
                <div className="w-full pb-3 flex justify-end px-3">
                    <ButtonBase
                        label={t("close")!}
                        size="small"
                        onClick={() => onCloseModal()} />
                    <ButtonBase
                        iconLeft="save"
                        label={t("confirm")!}
                        template="ActionBlue"
                        size="small"
                        onClick={() => onConfirm()} />
                </div>
            </div>
        </Modal>
    )
})