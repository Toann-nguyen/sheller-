import { Progress } from "antd";
import { observer } from "mobx-react";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useStores } from "web-store";

export const LoadingCustom = observer(() => {
    const [t, i18n] = useTranslation('common');
    const { uiStore } = useStores();
    const [percent, setPercent] = useState(0);

    useEffect(() => {
        let countPercent;

        const intervalTime = (uiStore.loadingDuration * 1000) / 100; // Total duration in milliseconds divided by 100 (progress updates in 1% increments)

        if (uiStore.isLoadingCustom) {
            countPercent = setInterval(() => {
                setPercent(prevPercent => {
                    if (prevPercent < 100) {
                        return prevPercent + 1;
                    } else {
                        clearInterval(countPercent);
                        return prevPercent;
                    }
                });
            }, intervalTime);
        }

        return () => {
            if (countPercent) clearInterval(countPercent);
        };
    }, [uiStore.isLoadingCustom, uiStore.loadingDuration]);

    useEffect(() => {
        if (!uiStore.isLoadingCustom) {
            setPercent(0);
        }
    }, [uiStore.isLoadingCustom]);

    if (!uiStore.isLoadingCustom) return null;
    return <div className="bg-[rgba(255,255,255,0.5)] absolute top-0 right-0 left-0 bottom-0 justify-center items-center z-[99999] w-screen h-screen flex">
        <div className="w-1/2">
            <Progress percent={percent} status="active" showInfo={false} />
            <span className="font-medium text-llg">{uiStore.infoLoading}</span>
        </div>
    </div>
})