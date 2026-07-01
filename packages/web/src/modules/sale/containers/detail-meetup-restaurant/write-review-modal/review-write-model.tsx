import { Rate } from "antd";
import { useDetailMeetupRestaurantContext } from "core-modules";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { ButtonBase, IconBase } from "web-components";
import { CreateImagesRestaurant } from "./create-images";
import "./style.css";

interface IProps {
    onCloseModal: (v: boolean) => void;
}
export const WriteReviewModel = observer(({ onCloseModal }: IProps) => {
    const [t, i18n, ready] = useTranslation('meetup-restaurant');
    const { data } = useDetailMeetupRestaurantContext();


    return <div className=" w-full flex flex-col ">
        <div className=" flex flex-row items-center p-4 border justify-between">
            <span className=" font-medium text-llg">{t("write")}</span>
            <button onClick={() => onCloseModal(false)}>
                <IconBase icon={"close-outline"} size={20} />
            </button>
        </div>
        <div className=" flex flex-col p-4 overflow-y-auto  w-full ">
            <span className=" font-medium">{t("betsel_rate")}</span>
            <div className=" flex flex-row items-center gap-x-3">
                <Rate
                    onChange={(e) => { data.rate = e }}
                    value={data.rate}
                    className=" pt-2 text-yellow-400 text-[32px]" />
                {data.rate! == 1 && <span>{t("terrible")}</span>}
                {data.rate! == 2 && <span>{t("bad")}</span>}
                {data.rate! == 3 && <span>{t("normal")}</span>}
                {data.rate! == 4 && <span>{t("good")}</span>}
                {data.rate == 5 && <span>{t("very_good")}</span>}
            </div>
            <div className=" flex flex-row justify-between items-center pt-5">
                <span className=" font-medium">{t("title_comment")}</span>
                <span>{t("maximun")} {data.title && data.title!.length || 0} / 100 {t("characters")}</span>
            </div>
            <textarea className=" mt-3 w-full h-10 px-3 py-2  focus:outline-none border"
                style={{ resize: 'none' }}
                placeholder={t('enter_title') || ""}
                value={data?.title}
                maxLength={100}
                onChange={(e) => {
                    data.title = e.target.value
                }}
            ></textarea>
            <div className=" flex flex-row justify-between items-center pt-5">
                <span className=" font-medium">{t("comment")}</span>
                <span>{t("maximun")} {data.comment && data.comment!.length || 0} / 300 {t("characters")}</span>
            </div>
            <textarea className=" mt-3 w-full h-[100px] px-3 py-2  focus:outline-none border"
                style={{ resize: 'none' }}
                placeholder={t('enter_comment') || ""}
                value={data?.comment}
                maxLength={300}
                onChange={(e) => {
                    data.comment = e.target.value
                }}
            ></textarea>
            <CreateImagesRestaurant />
        </div>
        <div className=" flex flex-row justify-end p-3 border-t space-x-2">
            <ButtonBase
                onClick={() => onCloseModal(false)}
                label={t("cancle")!} size="xs" />

            <ButtonBase
                onClick={() => onCloseModal(false)}
                label={t("confirm")!} size="xs" template={"ActionBlue"} iconLeft="save" />

        </div>
    </div>
})