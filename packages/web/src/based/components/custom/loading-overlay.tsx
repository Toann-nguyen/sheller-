import { Spin } from 'antd';
import { observer } from "mobx-react";
import { useStores } from "web-store";
export const LoadingOverlay = observer(() => {
    const { uiStore } = useStores();
    if (!uiStore.isLoading) return null;
    return <div className="bg-[rgba(255,255,255,0.5)] absolute top-0 right-0 left-0 bottom-0 justify-center items-center z-[99999] w-screen h-screen flex">
        <div className='flex flex-col justify-center items-center'>
            <Spin size='large' />
            <div className="text-center mt-3 text-lg">{uiStore.loadingText}</div>
        </div>
    </div>
})