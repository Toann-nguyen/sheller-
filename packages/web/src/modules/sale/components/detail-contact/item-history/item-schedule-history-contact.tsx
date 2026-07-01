import { getRandomColorAvatar } from "core-common";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { IconBase } from "web-components";
interface IProps {
    item?: any;
}

export const ItemScheduleHistoryContact = observer(({ item }: IProps) => {
    const [t, i18n, ready] = useTranslation('contact', { keyPrefix: 'history_contact' });
    // const [show, showMore] = useState<boolean>(false)
    // let html = HTMLReactParser(item.care_data.email_content)

    return (
        <div className="w-full px-3 ">
            <div className="flex flex-row gap-3 text-gray-700">
                <div className="flex flex-col items-center">
                    <div className="w-6 h-6 flex-none rounded-full bg-orange-400 text-white flex items-center justify-center">
                        {/* {renderIcon()} */}
                        <IconBase icon="bookingtest" size={16} color="currentColor" />
                    </div>
                    <div className="h-full border-r border-gray-200"></div>
                </div>
                <div className="w-full pb-4">
                    <div className="w-full flex flex-col gap-2 p-3 border border-gray-100 rounded-[4px]">
                        <div className="flex items-start gap-2">
                            <div style={{ backgroundColor: getRandomColorAvatar() }}
                                className='w-10 h-10 text-white flex-none flex flex-row justify-center items-center rounded-full'>
                                <span className='text-[24px] font-medium leading-[36px]'>{"T"?.charAt(0).toLocaleUpperCase()}</span>
                            </div>
                            <div className="flex flex-col gap-0.5">
                                <div className="text-llg text-gray-900">
                                    <span className="font-medium">Lê Tuấn Khải </span>
                                    {" "}
                                    <span>{t("scheduled_an_inspection_at_the_scheduled_time")?.toLowerCase()}</span>
                                    {" "}
                                    <span className="font-medium">21:00</span>
                                    {" "}
                                    <span>{t('day')?.toLowerCase()}</span>
                                    {" "}
                                    <span className="font-medium">22/07/2024</span>
                                </div>
                                <div className="flex items-center gap-3 text-lxs text-gray-500">
                                    <div className="flex items-center gap-1">
                                        <IconBase icon="clock-outline" size={16} color="currentColor" />
                                        <div>10:30</div>
                                    </div>
                                    <div className="flex items-center gap-1">
                                        <IconBase icon="vali-outline" size={13} color="currentColor" />
                                        <div>Nhân viên kinh doanh</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="flex flex-col gap-1 text-md">
                            <div className="flex flex-col gap-0.5">
                                <span className="font-medium">{t('message')}: </span>
                                <div className="px-3 py-2.5 bg-gray-50">
                                    1. Tên, tuổi bé lớp 3 2. Nghề nghiệp học sinh
                                    3. Mục tiêu học giao tiếp 4. Khó khăn hiện tại học viên đang gặp phải nghe nói 5. Mong muốn
                                    cải thiện kỹ năng nào (từ vựng, phát âm, ngữ pháp, phản xạ)v" chưa hoc ở đâu
                                    g tôi đã tạo một danh s ách âm nhạc mà bạn đã nghe nhiều nhất trong năm 2019 vừa qua. Hãy cùng thưởng th
                                    ức và nhìn lại những kỉ niệm của năm cũ cùng chúng tôi nhé!Rất cảm ơn bạn đã
                                    gắn bó cùng Đội ngũ chúng tôi trong năm 2020.
                                </div>
                            </div>

                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
})