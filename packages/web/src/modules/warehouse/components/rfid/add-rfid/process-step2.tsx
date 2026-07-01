import { Progress } from "antd";
import { useCreateRFIDContext } from "core-modules";
import { observer } from "mobx-react";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";

const fakeProcess = (isDone, setProgress) => {
    return new Promise((resolve) => {
        let progress = 0;
        const interval = setInterval(() => {
            if (isDone()) {
                progress = 100;
                console.log(`Process: ${progress}%`);
                clearInterval(interval);
                setProgress(progress);
                resolve(progress);
            } else {
                progress = Math.min(progress + Math.random() * 10, 100);
                console.log(`Process: ${Math.floor(progress)}%`);
                setProgress(progress);
            }
        }, 500); // cập nhật mỗi 500ms
    });
};
export const ProcessStep2 = observer(() => {
    const [t] = useTranslation("tag-rfid", { keyPrefix: "add" });
    const { data } = useCreateRFIDContext();
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        fakeProcess(() => data.checkProcess, setProgress);
    }, [data]);

    return <div>
        <div className="px-3 py-2 flex flex-row items-center justify-between">
            <div className="text-gray-900 flex flex-row space-x-1">
                <span className="w-[110px] text-right">{t("implementer")}:</span>
                <span>{data.created_by_name}</span>
            </div>
            <div className="flex flex-row items-center space-x-2">
                <Progress percent={progress}
                    showInfo={false}
                    strokeColor={Colors.green[500]}
                    size="default"
                    className="w-[400px] h-4 rounded-full"
                />
            </div>
        </div>
        <div className="bg-orange-50 text-orange-400 mx-3 py-2 px-3">
            <span>{t('processing_notification')}</span>
        </div>
    </div>
})