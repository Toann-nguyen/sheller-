import { getRandomColorAvatar } from "core-common";
import { ICare } from "core-server";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { IconBase } from "web-components";

interface IProps {
    item?: ICare;
}

export const ItemOrderHistoryContact = observer(({ item }: IProps) => {
    const [t, i18n, ready] = useTranslation('contact', { keyPrefix: 'history_contact' });
    return (
        <div className="w-full px-3 ">
            <div className="flex flex-row gap-3 text-gray-700">
                <div className="flex flex-col items-center">
                    <div className="w-6 h-6 flex-none rounded-full bg-orange-400 text-white flex items-center justify-center">
                        {/* {renderIcon()} */}
                        <IconBase icon="addtocard" size={16} color="currentColor" />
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
                                <div className="text-llg text-gray-900 ">
                                    <span className="font-medium">Lê Tuấn Khải </span>
                                    {" "}
                                    <span>{t("product_added_to_cart")} </span>
                                    {" "}
                                    <span className="font-medium">"Quần Short Unisex Basic Thể Thao Mặc Thoáng Mát Phong Cách Hàn Quốc Nam Nữ
                                        Mặc Cực Chất, quai ngang thời trang đúc nguyên khối siêu bền đẹp ..."</span>
                                </div>
                                <div className="flex items-center gap-3 text-lxs text-gray-500">
                                    <div className="flex items-center gap-1">
                                        <IconBase icon="clock-outline" size={16} color="currentColor" />
                                        <div>21:30</div>
                                    </div>
                                    <div className="flex items-center gap-1">
                                        <IconBase icon="vali-outline" size={13} color="currentColor" />
                                        <div>Nhân viên kinh doanh</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div >
    );
})