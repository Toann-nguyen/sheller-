import { Rate } from "antd";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { ButtonBase, IconBase, ImageView } from "web-components";
import "./style.css";

interface IProps {
    onCloseModal: (v: boolean) => void;
}
export const ReviewMoreModel = observer(({ onCloseModal }: IProps) => {
    const [t, i18n, ready] = useTranslation('meetup-restaurant');
    const array = [1, 2, 3, 4, 5];

    return <div className=" w-full flex flex-col ">
        <div className=" flex flex-row items-center p-3 border justify-between">
            <span className=" font-medium text-llg">{t("all_comment")}</span>
            <button onClick={() => onCloseModal(false)}>
                <IconBase icon={"close-outline"} size={20} />
            </button>
        </div>
        <div className=" flex flex-col p-3 overflow-y-auto h-[500px]">
            {array.map((item, index) =>
                <div key={index} className=" flex flex-row p-3 gap-x-4">
                    <div className=" flex flex-col w-[72px] items-center">
                        <ImageView className=" w-[48px] h-[48px] rounded-full border" />
                        <span className=" whitespace-nowrap">Thu Trang</span>
                    </div>
                    <div className=" flex flex-col gap-y-1">
                        <Rate disabled defaultValue={3} className=" text-yellow-400 text-lxs" />
                        <span className=" font-medium text-llg">Sẽ tiếp tục ủng hộ</span>
                        <span className="">
                            Đã dẫn khách đến đây nhiều lần.Quán ăn sạch sẽ, nhân viên nhiệt tình và món ăn cũng ngon nữa, đặc biệt mấy món truyền thống. Chỉ có điều hôm nào đông khách phải đợi khá là lâu.
                        </span>
                        <div className=" space-x-1 flex flex-row text-gray-500 items-center text-lxs">
                            <IconBase icon="clock-outline" color={Colors.gray[500]} size={14} />
                            <span>{t("visit")}: 09/2023 </span>
                        </div>
                    </div>
                </div>
            )}
        </div>
        <div className=" flex flex-row justify-end p-3 border-t">
            <ButtonBase
                onClick={() => onCloseModal(false)}
                label={t("close")!} size="xs" template={"ActionBlue"} iconLeft="close-outline" />

        </div>
    </div>
})