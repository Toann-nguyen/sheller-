import { Modal, Progress } from "antd";
import { observer } from "mobx-react";
import { useEffect, useState } from "react";
import { useTranslation } from 'react-i18next';
import "./modal-progress.css";

interface IProps {
    title: string
    onOpentModal: (value: boolean) => void;
    isOpen: boolean
    speed: number
    lableAnouce: string
    finishRun?: (calback: () => Promise<boolean>) => void;
}
let interval: any = undefined
export const ModalProgress = observer(({ onOpentModal, lableAnouce, title, isOpen, speed, finishRun }: IProps) => {
    const [t, i18n, ready] = useTranslation("common");
    const [progressPercent, setProgressPercent] = useState<number>(0)
    const [running, setRunning] = useState(false);

    const onClearState = () => {
        setProgressPercent(0)
        setRunning(false)
    }

    useEffect(() => {
        if (running) {
            interval = setInterval(() => {
                setProgressPercent((prev) => prev + speed);
            }, 100);
        } else {
            clearInterval(interval);
        }
    }, [running]);

    useEffect(() => {
        if (progressPercent === 100) {
            setRunning(false);
            onOpentModal(false)
            clearInterval(interval);
            finishRun && finishRun(async () => { return true })
        }
    }, [progressPercent]);

    useEffect(() => {
        if (isOpen) {
            setRunning(true)
        } else {
            onClearState()
        }
    }, [isOpen])

    return (
        <Modal
            footer={null} closable={false}
            width={360}
            bodyStyle={{ height: "252px" }}
            open={isOpen}
            // onCancel={() => onOpentModal(false)}
            className="ant-modal-progress"
        >
            <div className="flex flex-col w-full h-full">
                <div className="p-3 border-b border-gray-100 flex-none">
                    <span className="text-llg font-medium">{title}</span>
                </div>
                <div className="flex-1 px-3 flex flex-col items-center justify-center">
                    <Progress
                        className="m-0"
                        showInfo={false}
                        percent={progressPercent}
                        strokeColor={progressPercent < 50 ? "yellow" : "green"}
                    />
                    <span className="text-llg font-medium">{lableAnouce}</span>
                </div>
            </div>
        </Modal>
    );
})