import { Dropdown } from "antd";
import { formatDate } from "core-common";
import { observer } from "mobx-react";
import moment from "moment";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { Colors } from "web-assets";
import { ButtonBase, IconBase } from "web-components";

interface Iprops {
    item: any;
}



export const ItemMeetup = observer(({ item }: Iprops) => {
    const [t, i18n, ready] = useTranslation('meet-up', { keyPrefix: 'list' });


    return (
        <>
            <div className=" w-full p-3 bg-gray-100"> {formatDate(item.date)}</div>
            {item.dataItem.map((el, index) =>
                <ItemMeetupChild key={index} el={el} />
            )}
        </>
    )
})

export const ItemMeetupChild = observer(({ el }) => {
    const [t, i18n, ready] = useTranslation('meet-up', { keyPrefix: 'list' });

    const renderDropdown = (v) => {
        return <div className=" flex-col flex w-[200px] p-3 bg-white  drop-shadow-xl">
            <span>{t("assign_by")}: {v.assign_to_name}</span>
            <span>{t("assign_at")}: {moment(v.created_at).format("DD/MM/YYYY")}</span>
        </div>
    }
    const navigate = useNavigate();

    const onCheckRoute = () => {
        if (!el.status) {
            navigate("/sale/meetup/" + el.id);
        } else {
            navigate(`/sale/meetup/${el.id}/detail`)
        }
    }
    return (<div className="group space-x-5 w-full flex flex-row p-3 border-b items-center hover:shadow-md">
        <div className=" flex flex-row w-1/5 space-x-1">
            <div className=" w-[100px]">
                {moment(el.time_start).isValid() && moment(el.time_end).isValid() && moment(el.time_start).format('YYYY-MM-DD') === moment(el.time_end).format('YYYY-MM-DD') &&
                    <>
                        <span> <IconBase icon='detail-3' size={16} /> </span>
                        <span>{moment(el.time_start).isValid() && moment(el.time_start).format('HH:mm')}</span>
                        <span>-</span>
                        <span >{moment(el.time_end).format('HH:mm')}</span>
                    </>}
                {moment(el.time_start).format('YYYY-MM-DD') !== moment(el.time_end).format('YYYY-MM-DD') &&
                    <div className="flex flex-row space-x-1 items-center">
                        <IconBase icon='detail-3' size={16} />
                        <div className="flex flex-col justify-center items-center">
                            <span>{moment(el.time_start).format('DD/MM/YYYY')}</span>
                            <div className="h-[1px] w-[8px] bg-gray-700" />
                            <span>{moment(el.time_end).format('DD/MM/YYYY')}</span>
                        </div>
                    </div>
                }
            </div>

            {el.repeat_type > 0 && <div className=" px-5"> <IconBase icon="repeat" size={14} /> </div>}
        </div>
        <div className=" w-1/5">
            {el.purpose && <>"{el.purpose} "</>}
        </div>
        <div className=" w-1/4 flex flex-col">
            <div className=" flex flex-row space-x-2">
                <span className=" font-medium"> {el.name}</span>
                <span className=" text-gray-500">({moment(el.created_at).format('DD/MM/YYYY')})</span>
            </div>
            <div className=" pt-[9px] flex flex-row space-x-2">
                {el.phone &&
                    <div className="text-lxs flex items-center space-x-1 ">
                        <IconBase icon="call-outline" size={12} color={Colors.gray[500]} />
                        <span> {el.phone}</span>
                    </div>}
                {el.email && <div className="text-lxs flex items-center space-x-1 ">
                    <IconBase icon="mail-outline" size={12} color={Colors.gray[500]} />
                    <span> {el.email}</span>
                </div>}
            </div>
        </div>
        <div className="flex justify-end w-1/6 flex-none flex-row invisible group-hover:visible">
            <ButtonBase
                onClick={onCheckRoute}
                template="ActionBlueOutline"
                label={el.status == 0 ? t("start")! : t("see_detail")!}
                size="xs"
            />
        </div>
        <div className=" w-1/5 items-center justify-center flex flex-row">
            {el.status === 1 && <div className=" px-2 py-1 bg-blue-50 text-blue-600  rounded-full"> {t('care_success')}</div>}
            {el.status === 0 && <div className=" px-2 py-1 bg-red-50 text-red-300  rounded-full"> {t('not_care')}</div>}
        </div>
        <div className=" h-full w-1/12 flex flex-row justify-end items-end space-x-2">
            <span className=" text-gray-500">{moment(el.created_at).isValid() && <>({moment(el.created_at).format('DD/MM/YYYY')}) </>} </span>
            {el.assign_to_name && <>
                <Dropdown dropdownRender={()=>renderDropdown(el)}
                    trigger={["click", "hover"]}
                >
                    <button className=" mt-5 self-center px-1 py-0.5 rounded-full bg-blue-600 text-white">
                        {el.assign_to_name?.slice(0, 2).toUpperCase() || "NT"}
                    </button>
                </Dropdown>
            </>
            }

        </div>
    </div>)
})