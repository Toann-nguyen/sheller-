import { Modal, Rate } from "antd";
import { observer } from "mobx-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { ButtonBase, IconBase, ImageView } from "web-components";
import { ReviewMoreModel } from "./review-more-model/review-more-model";
import { WriteReviewModel } from "./write-review-modal/review-write-model";

export const ReviewRestaurant = observer(() => {
    const [t, i18n, ready] = useTranslation('meetup-restaurant');
    const [isShow, setIsShow] = useState<boolean>(false)
    const [isOpenWrite, setIsOpenWrite] = useState<boolean>(false)
    const array = [1, 2, 3];
    return <div className=" pt-1 flex flex-col w-full">
        <div className=" p-3 flex justify-between border-b">
            <span className=" font-medium text-llg">{t("comment")} (3) </span>
            <button
                onClick={() => setIsOpenWrite(true)}
                className=" text-blue-400">{t("write")}</button>
        </div>
        {/* <div className=" w-full h-[120px] flex items-center justify-center text-gray-400">
            <span>{t("not_comment")}</span>
        </div> */}
        <div className=" flex flex-col w-full">
            {array.splice(0, 2).map((item, index) =>
                <div key={index} className=" flex flex-row p-3 gap-x-4">
                    <div className=" flex flex-col w-[72px] items-center">
                        <ImageView className=" w-[48px] h-[48px] rounded-full border" />
                        <span className=" whitespace-nowrap">Thu Trang</span>
                    </div>
                    <div className=" flex flex-col gap-y-1">
                        <Rate disabled defaultValue={3} className=" text-yellow-400 text-lxs" />
                        <span >Sẽ tiếp tục ủng hộ</span>
                        <span className=" text-sm">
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
        {array.length <= 2 && <ButtonBase
            label={t("see_more")!}
            size="xs"
            template="ActionBlueOutline"
            className="text-center self-center"
            onClick={() => setIsShow(true)}
        />}
        <Modal
            closable={false}
            open={isShow}
            style={{ height: 600 }}
            footer={null}
            onCancel={() => {
                setIsShow(false);
            }}
            className='modal-review-more'
        >
            <ReviewMoreModel onCloseModal={setIsShow} />
        </Modal>
        <Modal
            closable={false}
            open={isOpenWrite}
            style={{ height: 600 }}
            footer={null}
            onCancel={() => {
                setIsOpenWrite(false);
            }}
            className='modal-review-more'
        >
            <WriteReviewModel onCloseModal={setIsOpenWrite} />
        </Modal>
    </div>
})