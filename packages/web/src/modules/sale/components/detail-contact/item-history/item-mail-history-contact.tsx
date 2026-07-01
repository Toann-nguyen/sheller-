import { formatDateString, getColorFromId } from "core-common";
import HTMLReactParser from "html-react-parser";
import { observer } from "mobx-react";
import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { IconBase } from "web-components";
interface IProps {
    item?: any;
}

export const ItemMailHistoryContact = observer(({ item }: IProps) => {
    const [t, i18n, ready] = useTranslation('contact', { keyPrefix: 'history_contact' });
    // const [show, showMore] = useState<boolean>(false)
    let html = HTMLReactParser(item?.care_data?.email_content)

    const [isClamped, setIsClamped] = useState<boolean>(false);
    const [isExpanded, setIsExpanded] = useState<boolean>(false);
    const contentRef = useRef<HTMLDivElement>(null);
    useEffect(() => {
        const element = contentRef.current;
        if (element) {
            // Sử dụng một setTimeout để đợi nội dung render xong trước khi tính toán
            setTimeout(() => {
                const isContentClamped = element.scrollHeight > element.clientHeight;
                setIsClamped(isContentClamped);
            }, 0);
        }
    }, [item]);
    return (
        <>
            <div className="w-full">
                <div className="flex flex-row gap-3 text-gray-700">
                    <div className="flex flex-col items-center">
                        <div className="w-6 h-6 flex-none rounded-full bg-green-500 text-white flex items-center justify-center">
                            {/* {renderIcon()} */}
                            <IconBase icon="mail" size={16} color="currentColor" />
                        </div>
                        <div className="h-full border-r border-gray-200"></div>
                    </div>
                    <div className="w-full pb-4">
                        <div className="w-full flex flex-col gap-2 p-3 border border-gray-100 rounded-[4px]">
                            <div className="flex items-start gap-2">
                                <div style={{ backgroundColor: getColorFromId(item?.created_by_id!) }}
                                    className='w-10 h-10 text-white flex-none flex flex-row justify-center items-center rounded-full'>
                                    <span className='text-[24px] font-medium leading-[36px]'>{item?.created_by_name?.charAt(0).toLocaleUpperCase()}</span>
                                </div>
                                <div className="flex flex-col gap-0.5">
                                    <div className="text-llg text-gray-900">
                                        <span className="font-medium">{item?.created_by_name} </span>
                                        {" "}
                                        <span>{t('sent_email_to_mail')?.toLowerCase()}</span>
                                        {" "}
                                        <span className="font-medium">{item?.care_data?.receiver_emails?.[0]}</span>
                                    </div>
                                    <div className="flex items-center gap-3 text-lxs text-gray-500">
                                        <div className="flex items-center gap-1">
                                            <IconBase icon="clock-outline" size={16} color="currentColor" />
                                            <div>{formatDateString(item?.created_at)}</div>
                                        </div>
                                        <div className="flex items-center gap-1">
                                            <IconBase icon="vali-outline" size={13} color="currentColor" />
                                            <div>Nhân viên kinh doanh</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="flex flex-col gap-1 text-md">
                                <div className="flex items-center gap-1">
                                    <span className="font-medium">{t('purpose')}: </span>
                                    <span>{item?.purpose}</span>
                                </div>
                                <div className="flex items-center gap-1">
                                    <span className="font-medium">{t('title')}: </span>
                                    <span>{item?.care_data?.email_subject}</span>
                                </div>
                                <div className="flex flex-col gap-0.5">
                                    <span className="font-medium">{t('content')}: </span>
                                    <div className="px-3 py-2 bg-gray-50">
                                        <div className=" bg-gray-50 line-clamp-3">
                                            {html}
                                        </div>
                                    </div>
                                </div>

                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
})