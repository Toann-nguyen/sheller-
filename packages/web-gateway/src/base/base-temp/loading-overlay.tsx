import { Spin } from 'antd';
import { observer } from "mobx-react";
import { useStores } from 'web-gateway-store';
export const LoadingOverlay = observer(() => {
    const { uiStore } = useStores();

    if (!uiStore.isLoading) return null;
    return <div className=" bg-[rgba(255,255,255,0.5)] absolute  top-0 right-0 left-0 bottom-0 justify-center items-center z-[99999] w-screen h-screen flex flex-col">
        <div className="lg:ml-[-280px]"><Spin size='large' style={{ background: 'white' }} /></div>
        <span className=' mt-3 text-llg lg:ml-[-280px]'>Loading...</span>
    </div>
})