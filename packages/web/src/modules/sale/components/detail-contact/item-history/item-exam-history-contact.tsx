import { getRandomColorAvatar } from "core-common";
import { ICare } from "core-server";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { IconBase } from "web-components";

interface IProps {
    item?: ICare;
}

export const ItemExamHistoryContact = observer(({ item }: IProps) => {
    const [t, i18n, ready] = useTranslation('contact', { keyPrefix: 'history_contact' });
    return (
        <div className="w-full">
            <div className="flex flex-row gap-3 text-gray-700">
                <div className="flex flex-col items-center">
                    <div className="w-6 h-6 flex-none rounded-full bg-purple-500 text-white flex items-center justify-center">
                        {/* {renderIcon()} */}
                        <IconBase icon="examresults" size={16} color="currentColor" />
                    </div>
                    <div className="h-full border-r border-gray-200"></div>
                </div>
                <div className="w-full pb-4">
                    <div className="w-full flex flex-col gap-2 p-3 border border-gray-100 rounded-[4px]">
                        <div className="flex items-start gap-2">
                            <div style={{ backgroundColor: getRandomColorAvatar() }}
                                className='w-10 h-10 text-white flex-none flex flex-row justify-center items-center rounded-full'>
                                <span className='text-[24px] font-medium leading-[36px]'>{"Nguyễn".charAt(0).toLocaleUpperCase()}</span>
                            </div>
                            <div className="flex flex-col gap-0.5">
                                <div className="text-llg text-gray-900">
                                    <span className="font-medium">Nguyễn Trung Hiếu </span>
                                    {" "}
                                    <span>trên nền tảng Cloudclass đã thực hiện kiểm tra học viên theo kế hoạch</span>
                                    {" "}
                                    <span className="font-medium">#20240722101</span>
                                </div>
                                <div className="flex items-center gap-3 text-lxs text-gray-500">
                                    <div className="flex items-center gap-1">
                                        <IconBase icon="clock-outline" size={16} color="currentColor" />
                                        <div>21:30</div>
                                    </div>
                                    <div className="flex items-center gap-1">
                                        <IconBase icon="vali-outline" size={13} color="currentColor" />
                                        <div>Giáo viên</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="flex flex-col gap-1 text-md">
                            <div className="flex items-center gap-[64px]">
                                <div className="flex items-center gap-1">
                                    <span className="font-medium">{t('status')}: </span>
                                    <span>Hoàn thành</span>
                                </div>
                                <div className="flex items-center gap-1">
                                    <span className="font-medium">{t('test_result')}: </span>
                                    <span>Đã có kết quả</span>
                                </div>
                            </div>
                            <div className="flex items-center gap-1">
                                <span className="font-medium">{t('test_time')}: </span>
                                <span>21:00 - 22:00 ngày 22/07/2024</span>
                            </div>
                            
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
})