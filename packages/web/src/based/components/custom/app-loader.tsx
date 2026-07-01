import { Skeleton } from "antd";
import { observer } from "mobx-react";

export const AppLoader = observer(() => {
    return (
        <div className="h-[100vh] w-full flex flex-row overscroll-none overflow-hidden bg-white">
            <div className="w-[68px] flex-shrink-0 bg-[#FFFF] border-r border-gray-200 p-4">
                <Skeleton.Avatar active size={40} shape="circle" />
            </div>
            <div className="flex flex-col flex-grow overflow-hidden">
                <div className="h-[64px] flex-shrink-0 border-b border-gray-200 p-4">
                    <Skeleton.Input active size="small" style={{ width: 200 }} />
                </div>
                <div className="h-[40px] flex-shrink-0 border-b border-gray-200 px-4">
                    <Skeleton.Input active size="small" style={{ width: 300 }} />
                </div>
                <div className="flex-grow p-4">
                    <Skeleton active paragraph={{ rows: 8 }} />
                </div>
            </div>
        </div>
    );
});
