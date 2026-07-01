import { Dropdown } from "antd";
import { MessageModel, MessageStatus, MessageTypeModel, TypeConversationModel } from "core-model";
import { Emoji } from "emoji-picker-react";
import { observer } from "mobx-react";
import moment from "moment";
import { startTransition, useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";
import { MapContainer, Marker, TileLayer, useMap } from "react-leaflet";
import { PhotoView } from "react-photo-view";
import { useMessageContext } from "src/context/chat/message-context";
import { Colors } from "web-assets";
import { dataReactionFacebook, dataReactionZalo } from "web-common";
import { ButtonIcon } from "web-components";
import { ItemPostDetail } from "./item-post-detail";
interface IProps {
    item: MessageModel;
    prevItem: MessageModel;
    nextItem: MessageModel;
}
export const ItemFriendMessage = observer(({ item, prevItem, nextItem }: IProps) => {
    const { sendReactionMessage, conversation, data } = useMessageContext();
    const divRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        if (data.activeMessageId === item.id) {
            startTransition(() => {
                setTimeout(() => {
                    divRef.current?.scrollIntoView({ block: 'center', behavior: 'smooth' });
                }, 200)
            })
        }
    }, [data.activeMessageId])

    const onSendReaction = (reaction) => {
        sendReactionMessage({ message_id: String(item.id), reaction_type: reaction.type, conversation_id: item.conversation_id })
    }
    const renderTime = () => {
        let inTime = moment(Number(item.timestamp))
        let prevTime = moment(Number(prevItem?.timestamp))
        let nextTime = moment(Number(nextItem?.timestamp))
        if (prevItem?.from_sns_id === item?.from_sns_id) {
            return null;
        }
        if (inTime.format('DD/MM/YYYY') === moment().format('DD/MM/YYYY'))
            return <span>{inTime.format('HH:mm')}</span>
        if (prevTime.format('DD/MM/YYYY') !== inTime.format('DD/MM/YYYY')) {
            if (inTime.endOf("day").valueOf() > moment().endOf('day').add("day", -6).valueOf()) {
                return <span>{inTime.format("ddd, HH:mm")}</span>
            } else
                return <span>{inTime.format('DD/MM/YYYY HH:mm')}</span>
        }

        return null;
    }

    const renderAvatar = () => {
        if ((prevItem && prevItem.from_sns_id !== item.from_sns_id) && (nextItem && nextItem.from_sns_id == item.from_sns_id)
            || (prevItem === undefined && item.from_sns_id === conversation?.sns_friend_id)
            || (prevItem && prevItem.from_sns_id !== item.from_sns_id)
        )
            return <div className="relative h-8 w-8 flex-none">
                <img src={conversation?.users?.find(x => x.sns_friend_id === conversation?.sns_friend_id)?.avatar || "/images/app/avatar-default.png"}
                    className="w-8 h-8 rounded-full border flex-none" />
            </div>
        return null
    }

    const renderDataAction = () => {
        if (item.type === TypeConversationModel.ZALO || item.type === TypeConversationModel.ZALO_OA)
            return dataReactionZalo.map((reaction, i) =>
                <button key={i} className="hover:scale-125"
                    onClick={() => onSendReaction(reaction)}
                >
                    <Emoji unified={reaction.icon} size={20} />
                </button>
            )

        if (item.type === TypeConversationModel.FACEBOOK || item.type === TypeConversationModel.FACEBOOK_PAGE)
            return dataReactionFacebook.map((reaction, i) =>
                <button key={i} className="hover:scale-125"
                    onClick={() => onSendReaction(reaction)}
                >
                    <Emoji unified={reaction.icon} size={20} />
                </button>
            )
        return null;
    }

    return (
        <>
            <div className="flex items-center w-full justify-center text-xs text-gray-500">
                {renderTime()}
            </div>
            <div className="px-3 flex flex-row space-x-2 mb-2">
                <div className="w-8 flex-none">
                    {renderAvatar()}
                </div>
                <div ref={divRef} className="flex flex-row items-center group2 ">
                    {item.message_type === MessageTypeModel.REFERRAL &&
                        <ItemPostDetail item={item} />
                    }
                    {item.message_type == MessageTypeModel.TEXT &&
                        <ItemMessageText item={item} />
                    }
                    {item.message_type == MessageTypeModel.IMAGE &&
                        <ItemMessageImage item={item} />
                    }
                    {item.message_type == MessageTypeModel.LOCATION &&
                        <ItemMessageLocation item={item} />
                    }
                    {item.message_type === MessageTypeModel.COMMENT &&
                        <ItemMessageComment item={item} />
                    }

                    {item.message_type === MessageTypeModel.RECOMMENDED &&
                        <ItemRecommendedZalo item={item} />
                    }

                    <div className="flex flex-row group2-hover:visible invisible">
                        <Dropdown
                            disabled={!conversation?.is_active || item.status !== MessageStatus.SUCCESS}
                            placement="bottom"
                            trigger={["click", "hover"]}
                            dropdownRender={() =>
                                <div className="flex flex-row gap-x-2 bg-white shadow border px-4 py-2 rounded-full">
                                    {renderDataAction()}
                                </div>
                            }>
                            <ButtonIcon icon="emoji-outline" size="xxs" color={Colors.gray[500]} />
                        </Dropdown>
                        <ButtonIcon icon="rep-outline" size="xxs" color={Colors.gray[500]}
                            onClick={() => data.replyMessage = item}
                            disabled={!conversation?.is_active || item.status !== MessageStatus.SUCCESS}
                        />
                    </div>
                </div>
            </div>
        </>
    );
})

interface IItemMessageProps {
    item: MessageModel;
}

const ItemMessageText = observer(({ item }: IItemMessageProps) => {
    const { conversation, data } = useMessageContext();
    const [t] = useTranslation("chat");
    let userReply = conversation?.users.find(x => x.sns_friend_id === item.from_sns_id);
    return <div className="max-w-[484px] px-3 py-2 bg-gray-100 text-gray-900 rounded-[20px]">
        {item.reply_message &&
            <>
                {item.reply_message.message_type === MessageTypeModel.TEXT &&
                    <button
                        onClick={() => data!.activeMessageId = item.reply_message?.id}
                        className="bg-gray-200 p-2 rounded flex flex-row space-x-2 items-center">
                        <div className="w-[2px] flex-none h-[30px] bg-gray-500" />
                        <div className="flex flex-col items-start">
                            <span className="font-medium">{userReply?.name}</span>
                            <span className="text-xs text-left text-gray-500 line-clamp-1">{item.reply_message.content}</span>
                        </div>
                    </button>
                }
                {item.reply_message.message_type === MessageTypeModel.IMAGE &&
                    <button
                        onClick={() => data!.activeMessageId = item.reply_message?.id}
                        className="bg-gray-200 flex flex-row space-x-2 p-2 rounded items-center">
                        <div className="w-[2px] flex-none h-[35px] bg-gray-500" />
                        <PhotoView key={Math.random()} src={item.reply_message.attach?.url}>
                            <img src={item.reply_message.attach?.url} className="w-9 h-9 flex-none rounded" />
                        </PhotoView>
                        <div className="flex flex-col items-start">
                            <span className="font-medium text-lmd">{userReply?.name}</span>
                            <span className="text-lxs text-left text-gray-500">[{t("image")}]</span>
                        </div>
                    </button>
                }
            </>
        }
        <span className="break-words">{item.content}</span>
        {(item.type === TypeConversationModel.ZALO || item.type === TypeConversationModel.ZALO_OA) &&
            <ItemReactionZalo item={item} />
        }
        {(item.type === TypeConversationModel.FACEBOOK || item.type === TypeConversationModel.FACEBOOK_PAGE) &&
            <ItemReactionFacebook item={item} />
        }
    </div>
})

const ItemMessageImage = observer(({ item }: IItemMessageProps) => {
    return <div className="max-w-[484px] pb-4 relative">
        <PhotoView key={Math.random()} src={item.attach?.url}>
            <img src={item.attach?.url} className="rounded-lg max-w-[300px]" />
        </PhotoView>
        <div className="absolute bottom-0 right-0">
            {(item.type === TypeConversationModel.ZALO || item.type === TypeConversationModel.ZALO_OA) &&
                <ItemReactionZalo item={item} />
            }
            {(item.type === TypeConversationModel.FACEBOOK || item.type === TypeConversationModel.FACEBOOK_PAGE) &&
                <ItemReactionFacebook item={item} />
            }
        </div>
    </div>
})

const ItemMessageComment = observer(({ item }: IItemMessageProps) => {
    const { conversation } = useMessageContext();
    let userReply = conversation?.users.find(x => x.sns_friend_id === item.to_sns_id);
    let userComment = conversation?.users.find(x => x.sns_friend_id === item.from_sns_id);
    return <div className="max-w-[484px] relative bg-blue-100 rounded">
        <div className="flex flex-row p-3 space-x-2">
            <img src={userReply?.avatar} className="w-10 h-10 rounded-full" />
            <div className="flex flex-col">
                <span className="font-medium">{userReply?.name}</span>
                <span>{moment(item.attach?.thumb?.created_at).format('HH:mm DD/MM/YYYY')}</span>
            </div>
        </div>
        <div className="space-y-4">
            {item.attach?.thumb &&
                <div className="cursor-pointer " onClick={(e) => {
                    window.open(item.attach?.url)
                    e.stopPropagation()
                }}>
                    <div className="px-3 pb-3">
                        <span>{item.attach.thumb?.content}</span>
                    </div>
                    {item.attach.thumb.photo &&
                        <img src={item.attach.thumb.photo} className="w-full h-full" />
                    }
                </div>
            }
            <div className="h-[1px] w-full bg-gray-300"></div>
            {item.attach?.thumb?.comment &&
                <div className="flex flex-row p-3 pt-0 space-x-2">
                    <img src={userComment?.avatar} className="w-10 h-10 rounded-full" />
                    <div className="flex flex-col">
                        <span className="font-medium">{userComment?.name} ({moment(item.attach?.thumb?.created_at).format('HH:mm DD/MM/YYYY')})</span>
                        <span>{item.attach?.thumb?.comment?.content}</span>
                        {item.attach?.thumb?.comment?.photo &&
                            <PhotoView key={Math.random()} src={item.attach?.thumb?.comment?.photo}>
                                <img src={item.attach?.thumb?.comment?.photo} className="w-[100px] h-[80px]" />
                            </PhotoView>
                        }
                    </div>
                </div>
            }
        </div>
        <div className="absolute bottom-0 right-0">
            {(item.type === TypeConversationModel.ZALO || item.type === TypeConversationModel.ZALO_OA) &&
                <ItemReactionZalo item={item} />
            }
            {(item.type === TypeConversationModel.FACEBOOK || item.type === TypeConversationModel.FACEBOOK_PAGE) &&
                <ItemReactionFacebook item={item} />
            }
        </div>
    </div >
})

const MapWithMarker = ({ location }) => {
    const map = useMap();

    // Function to move the map to a new position
    const moveToNewPosition = () => {
        if (map) {
            map.setView([location.lat, location.lng], map.getZoom()); // Change the view to the new position
        }
    };

    useEffect(() => {
        if (location)
            moveToNewPosition()
    }, [location])

    if (!location) return null;
    return (
        <Marker position={[location.lat, location.lng]}>

        </Marker>
    );
};

const ItemMessageLocation = observer(({ item }: IItemMessageProps) => {
    const mapRef = useRef<any>(null);
    return <div onClick={() => {
        window.open(`https://www.google.com/maps/search/?api=1&query=${item.attach?.latitude},${item.attach?.longitude}`);
    }}>
        <MapContainer
            className="w-[300px] h-[200px]"
            center={[Number(item.attach?.latitude || 0), Number(item.attach?.longitude || 0)]}
            zoom={15}

            scrollWheelZoom={true}>
            <TileLayer
                // attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                // url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                // attribution='&copy; <a href="http://osm.org/copyright">OpenStreetMap</a> contributors'
                url="http://{s}.tile.osm.org/{z}/{x}/{y}.png"
            />
            <MapWithMarker location={{ lat: item.attach?.latitude, lng: item.attach?.longitude }} />
            {/* <Polyline positions={[[20.950693, 105.853256], [20.975460, 105.835226]]} color="blue" /> */}
            {/* <Routing /> */}
        </MapContainer>
    </div>
})


const ItemReactionFacebook = observer(({ item }) => {
    let reactions = dataReactionFacebook.filter(x => item.reaction?.find(y => y.type === x.type) != null);
    const count = item.reaction?.reduce((a, b) => a + b.count, 0);
    if (!reactions || reactions.length === 0) return null;
    return <div className="flex justify-end right-0">
        <div className="flex flex-row bg-white justify-end items-center px-2 py-0.5 space-x-1 rounded-full border">
            {reactions.map((reaction, i) =>
                <Emoji unified={reaction.icon} size={16} key={i} />
            )}
            <span>{count}</span>
        </div>
    </div>
})

const ItemReactionZalo = observer(({ item }) => {
    let reactions = dataReactionZalo.filter(x => item.reaction?.find(y => y.type === x.type) != null);
    const count = item.reaction?.reduce((a, b) => a + b.count, 0);
    if (!reactions || reactions.length === 0) return null;
    return <div className="flex justify-end right-0">
        <div className="flex flex-row bg-white justify-end items-center px-2 py-0.5 space-x-1 rounded-full border">
            {reactions.map((reaction, i) =>
                <Emoji unified={reaction.icon} size={16} key={i} />
            )}
            <span>{count}</span>
        </div>
    </div>
})

const ItemRecommendedZalo = observer(({ item }) => {
    if (!item.data_quote) return null;
    const data = JSON.parse(item.data_quote);
    if (!data.description || !isJsonString(data.description)) return null;
    const description = JSON.parse(data.description);

    return <div className="flex justify-end space-x-10 right-0 bg-gray-50 p-2 rounded">
        <div className="flex flex-col space-y-1">
            <img src={data.thumb}
                className="w-14 h-14 rounded-full"
            />
            <span className="font-medium text-llg">{data.title}</span>
            <span>{description?.phone}</span>
        </div>
        <div>
            <img src={description?.qrCodeUrl} className="w-28 h-28 flex-none" />
        </div>
    </div>
})

function isJsonString(str) {
    try {
        JSON.parse(str);
    } catch (e) {
        return false;
    }
    return true;
}