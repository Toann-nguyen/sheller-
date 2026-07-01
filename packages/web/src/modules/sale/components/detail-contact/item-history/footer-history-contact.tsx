import { getRandomColorAvatar } from "core-common";
import { observer } from "mobx-react";
import { AudioView, IconBase } from "web-components";

export const FooterHistoryContact = observer(() => {
    return <div className="fixed bottom-0 left-[64px] right-0 h-[80px] w-full border-t border-gray-100 bg-white z-[9999]">
        <div className="h-full flex flex-row items-center justify-between">
            <div className="h-full flex items-center gap-6">
                <div className="h-full flex items-center gap-1 w-[206px] bg-green-50 rounded-r-full">
                    <div className="flex items-center">
                        <div style={{ backgroundColor: getRandomColorAvatar() }}
                            className='w-10 h-10 text-white flex-none flex flex-row justify-center items-center rounded-full'>
                            <span className='text-[24px] font-medium leading-[32px]'>{"K".charAt(0).toLocaleUpperCase()}</span>
                        </div>
                        <div className="border-t border-green-500 w-8"></div>
                    </div>
                    <div className="text-green-500">
                        <IconBase icon="call-outline" size={20} color="currentColor" />
                    </div>
                    <div className="flex items-center">
                        <div className="border-t border-green-500 w-8"></div>
                        <div style={{ backgroundColor: getRandomColorAvatar() }}
                            className='w-10 h-10 text-white flex-none flex flex-row justify-center items-center rounded-full'>
                            <span className='text-[24px] font-medium leading-[32px]'>{"K".charAt(0).toLocaleUpperCase()}</span>
                        </div>
                    </div>
                </div>
                <div className="flex flex-col gap-1">
                    <span className="text-llg font-medium text-gray-900">Bạn đang nghe lại cuộc gọi:</span>
                    <span className="text-lmd text-gray-700">(15:30 /25/7/2024) Cuộc gọi chăm sóc định kỳ, cuộc gọi thông báo</span>
                </div>
            </div>
            <div className="">
                <AudioView />
            </div>
        </div>
    </div>
})