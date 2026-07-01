import { mdiCircleSmall } from "@mdi/js";
import { Icon } from "@mdi/react";
import classNames from "classnames";
import { MeetupModel } from "core-model";
import moment from "moment";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { ButtonBase, IconBase } from "web-components";

interface IProps {
    item: MeetupModel;
}

export const ItemMeetup = ({ item }: IProps) => {
    const [t] = useTranslation("meet-up", { keyPrefix: "list" });
    const navigate = useNavigate();

    const onCheckRoute = () => {
        if (!item.status) {
            navigate("/sale/meetup/" + item.id);
        } else {
            navigate(`/sale/meetup/${item.id}/detail`)
        }
    }

    return <button className="px-3 py-2 h-[76px] group border-b w-full flex flex-col justify-center hover:bg-gray-50" >
        <div className="flex flex-row w-full items-center">
            <div className="flex flex-col items-start w-1/3">
                <span className="font-medium text-gray-700">{item.name}</span>
                <div className="flex flex-row items-center text-gray-700 space-x-1">
                    <IconBase icon="call-outline" size={12} color={"currentColor"} />
                    <span className="">{item.phone}</span>
                </div>
                <div className="flex flex-row items-center text-gray-700 space-x-1">
                    <IconBase icon="mail-outline" size={12} color={"currentColor"} />
                    <span className="">{item.mail}</span>
                </div>
            </div>
            <div className="flex flex-row w-2/3 justify-between items-center">
                <div className="flex flex-col items-start w-2/6">
                    <span className="text-xs text-gray-500">{t("time")}</span>
                    <div className="flex flex-row items-center text-gray-700 space-x-1">
                        <IconBase icon="clock-outline" size={12} color={"currentColor"} />
                        {moment(item.time_start).format('DD/MM/YYYY') === moment(item.time_end).format('DD/MM/YYYY') ?
                            <>
                                <span >{moment(item.time_start).format('DD MMMM')}</span>
                                <Icon path={mdiCircleSmall} size={"16px"} />
                                <span >{moment(item.time_start).format('HH:mm')}</span>
                                <span>-</span>
                                <span >{moment(item.time_end).format('HH:mm')}</span>
                            </>
                            :
                            <>
                                <span >{moment(item.time_start).format('DD MMMM YYYY')}</span>
                                <span>-</span>
                                <span >{moment(item.time_start).format('DD MMMM YYYY')}</span>
                            </>
                        }
                    </div>
                </div>
                <div className="flex-none flex flex-col items-start w-2/6">
                    <span className="text-xs text-gray-500">{t("purpose")}</span>
                    <div className="flex flex-row items-center text-gray-700 space-x-1">
                        <span >{item.purpose}</span>
                    </div>
                </div>
                <div className="flex justify-end w-1/6 flex-none flex-row invisible group-hover:visible">
                    <ButtonBase
                        onClick={onCheckRoute}
                        template="ActionBlueOutline"
                        label={!item.status ? t("start")! : t("see_detail")!}
                        size="xs"
                    />
                </div>
                <button
                    className={classNames(" w-1/6", { "text-green-400": item.status }, { "text-red-400": !item.status })}>{item.status ? t("care_success") : t("not_care")}</button>
            </div>
        </div>
    </button>
}