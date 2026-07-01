import { Dropdown } from "antd";
import classNames from "classnames";
import { getColorFromId } from "core-common";
import { CustomerModel } from "core-model";
import { observer } from "mobx-react";
import moment from "moment";
import { useTranslation } from "react-i18next";
import { TextIcon } from "src/based/components/common/text-icon";
import { useCustomerContext } from "src/context/chat/chat-customer-context";
import { useManagerChatContext } from "src/context/chat/manager-chat-context";
import { IconBase, Row } from "web-components";
interface IProps {
    item: CustomerModel;
    onNavigation?: (item) => void;
}
export const ItemCustomer = observer(({ item, onNavigation }: IProps) => {
    const { data, selectCustomer } = useManagerChatContext();
    const [t] = useTranslation("chat");
    const customerContext = useCustomerContext();
    const onAction = () => {
        if (onNavigation) {
            onNavigation(item);
        } else {
            selectCustomer(item)
        }
    }
    return (
        <div
            onClick={onAction}
            className={classNames("cursor-pointer w-full px-3 min-h-[74px] items-center flex flex-row space-x-3 ",
                { "bg-gray-50 hover:bg-gray-50": data?.detailCustomer?.id === item.id },
                { "hover:bg-gray-50": data?.detailCustomer?.id !== item.id }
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
                    {/* <div className="absolute bottom-0 right-0 bg-white h-4 w-4 rounded-full flex justify-center items-center flex-none">
                        <IconBase icon="mail-outline" size={14} color={Colors.green[600]} />
                    </div> */}
                </div>
            }
            <div className="flex flex-col w-full space-y-1">
                <Row className="w-full justify-between text-gray-700">
                    <span className={classNames("line-clamp-1 text-lg", { "font-medium text-black": item.countMessageSeen && item.countMessageSeen > 0 })}>{item.fullname}</span>
                </Row>
                <Row className="w-full justify-between text-gray-500 text-xs">
                    {item.care_by?.fullname &&
                        <TextIcon icon="takecare-outline" label={item.care_by?.fullname} size="small" />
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
                {item.tags && item.tags.length > 0 &&
                    <div className="flex flex-row gap-1 flex-wrap">
                        {item.tags?.slice(0, 3).map((tag, tIndex) =>
                            <div key={tIndex}
                                className={classNames("flex flex-row items-center space-x-1 rounded-full px-1",
                                )}
                            >
                                <IconBase icon="tag-outline" size={12} color={tag.color} />
                                <span className="text-lxs" style={{ color: tag.color }}>{customerContext.data?.isFullTag ? tag.name : tag.short_name}</span>
                            </div>
                        )}
                        {item.tags.length > 4 &&
                            <Dropdown
                                menu={{
                                    style: { borderRadius: 0, padding: 0 },
                                    items: item.tags?.slice(3, item.tags.length).map(x => { return { key: String(x.id), label: <span className="text-xs" style={{ color: x.color }}>{customerContext.data?.isFullTag ? x.name : x.short_name}</span> } })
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