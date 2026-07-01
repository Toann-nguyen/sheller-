import { Dropdown, Tooltip } from "antd";
import classNames from "classnames";
import { getColorFromId } from "core-common";
import { ContactModel } from "core-model";
import { isArray } from "lodash";
import { observer } from "mobx-react";
import moment from "moment";
import { useTranslation } from "react-i18next";
import { useContactContext } from "src/context/chat/chat-contact-context";
import { useManagerChatContext } from "src/context/chat/manager-chat-context";
import { IconBase, Row } from "web-components";
interface IProps {
    item: ContactModel;
    onNavigation?: (item) => void;
}
export const ItemContact = observer(({ item, onNavigation }: IProps) => {
    const { data, selectContact } = useManagerChatContext();
    const contactContext = useContactContext();
    const [t] = useTranslation("chat");
    const onAction = () => {
        if (onNavigation) {
            onNavigation(item);
        } else {
            selectContact(item)
        }
    }
    return (
        <div
            onClick={onAction}
            className={classNames("cursor-pointer w-full px-3 min-h-[80px] items-center flex flex-row space-x-3 ",
                { "bg-gray-50 hover:bg-gray-50": data?.detailContact?.id === item.id },
                { "hover:bg-gray-50": data?.detailContact?.id !== item.id }
            )}>
            {item.avatar ?
                <img src={item.avatar} className="w-[56px] h-[56px] rounded-full border flex-none" />
                :
                <div className="relative w-[56px] h-[56px] flex-none">
                    <div
                        style={{ backgroundColor: getColorFromId(item.id!) }}
                        className="w-[56px] h-[56px] rounded-full border text-white flex-none justify-center items-center flex">
                        <span className="font-medium text-[36px]">{item.fullname?.charAt(0).toLocaleUpperCase()}</span>
                    </div>
                </div>
            }
            <div className="flex flex-col w-full space-y-1">
                <Row className="w-full justify-between text-gray-700">
                    <span className={classNames("line-clamp-1 text-left text-lg", { "font-medium text-black": item.countMessageSeen > 0 })}>{item.fullname}</span>
                    {item.care_by?.fullname &&
                        <div className="flex flex-row items-center w-[80px] justify-end">
                            <IconBase icon="takecare-outline" size={12} />
                            <Tooltip title={item.care_by?.fullname}>
                                <span className="text-xs line-clamp-1">{item.care_by?.fullname}</span>
                            </Tooltip>
                        </div>
                    }
                </Row>
                {item.latest_message &&
                    <Row className="w-full justify-between text-gray-500 text-xs">
                        <div className="flex flex-row">
                            <span className={classNames("line-clamp-1 w-[120px] text-lmd text-left", { "text-black font-medium": item.countMessageSeen && item.countMessageSeen > 0 })}>{item.latest_message?.content}</span>
                            {String(item.countMessageSeen) && String(item.countMessageSeen) != "0" &&
                                <div className="w-4 h-4 flex justify-center items-center rounded-full bg-red-300">
                                    <span className="text-lsm text-white">{item.countMessageSeen}</span>
                                </div>
                            }
                        </div>
                        {item.latest_message &&
                            <span className="">{moment(item.latest_message.created_at).format('HH:mm DD/MM/YYYY')}</span>
                        }
                    </Row>
                }
                {item.tags && isArray(item.tags) && item.tags?.length > 0 &&
                    <div className="flex flex-row flex-wrap gap-1">
                        {item.tags?.slice(0, 3).map((tag, tIndex) =>
                            <div key={tIndex}
                                className={classNames("flex flex-row items-center space-x-1 rounded-full px-1",
                                )}
                            >
                                <IconBase icon="tag-outline" size={12} color={tag.color} />
                                <span className="text-lxs" style={{ color: tag.color }}>{contactContext.data?.isFullTag ? tag.name : tag.short_name}</span>
                            </div>
                        )}
                        {item.tags.length > 4 &&
                            <Dropdown
                                menu={{
                                    style: { borderRadius: 0, padding: 0 },
                                    items: item.tags?.slice(3, item.tags.length).map(x => { return { key: String(x.id), label: <span className="text-xs" style={{ color: x.color }}>{contactContext.data?.isFullTag ? x.name : x.short_name}</span> } })
                                }}
                            >
                                <button className="text-blue-400">
                                    <span className="text-lxs">+{item.tags.length - 3} {t("tag_more")}</span>
                                </button>
                            </Dropdown>
                        }
                    </div>
                }
            </div>
        </div>
    );
})