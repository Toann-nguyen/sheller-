import { Dropdown } from "antd";
import { getColorFromId } from "core-common";
import { useCoreStores } from "core-store";
import { isArray } from "lodash";
import { observer } from "mobx-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { TextIcon } from "src/based/components/common/text-icon";
import { useManagerChatContext } from "src/context/chat/manager-chat-context";
import { TagMessageDropdown } from "src/modules/chat/components/chat/detail-conversation/tag-message-dropdown";
import { Colors } from "web-assets";
import { hideLoading, showLoading } from "web-common";
import { ButtonIcon, IconBase } from "web-components";
export const DetailHeaderContact = observer(() => {
    const [t] = useTranslation("chat");
    const { data, updateInfoContact } = useManagerChatContext();
    const { cacheStore } = useCoreStores();
    let fullName = data?.detailContact?.fullname;
    const [isFull, setFull] = useState(false);
    const onUpdateTag = async (value) => {
        let item = JSON.parse(JSON.stringify(value))
        if (!item) return;
        if (data?.detailContact?.tags && isArray(data?.detailContact?.tags) && data?.detailContact?.tags?.find(x => x.id === item!.id))
            data!.detailContact!.tags = JSON.parse(JSON.stringify(data?.detailContact!.tags.filter(x => x.id != item!.id)))
        else {
            if (data?.detailContact?.tags && isArray(data?.detailContact?.tags) && data?.detailContact?.tags.length > 0) {
                let temp = JSON.parse(JSON.stringify(data?.detailContact?.tags))
                data!.detailContact!.tags = [...temp, item];
            } else {
                let temp = JSON.parse(JSON.stringify([item]))
                data!.detailContact!.tags = temp;
            }
        }
        // data!.detailContact!.tags = []; 
        if (data?.detailContact) {
            showLoading();
            await updateInfoContact(data?.detailContact)
            hideLoading();
        }
    }

    return (
        <div className="px-3 py-2 h-[64px] border-b flex flex-row justify-between flex-none">
            <div className="flex flex-row space-x-3 items-center">
                {data?.detailContact?.avatar ?
                    <img src={data?.detailContact?.avatar} className="w-[56px] h-[56px] rounded-full flex-none" />
                    :
                    <div className="relative w-[56px] h-[56px] flex-none">
                        <div
                            style={{ backgroundColor: getColorFromId(data?.detailContact?.id!) }}
                            className="w-[56px] h-[56px] rounded-full border text-white flex-none justify-center items-center flex">
                            <span className="font-medium text-[36px]">{fullName?.charAt(0).toLocaleUpperCase()}</span>
                        </div>
                        <div className="w-3 h-3 border border-white rounded-full bg-green-500 absolute bottom-0 right-0" />
                    </div>
                }
                <div className="flex flex-col">
                    <div className="flex flex-row items-center">
                        <a href={"/sale/contacts/" + data?.detailContact?.id}
                            style={{ color: Colors.blue[600] }}
                        >
                            <span className="text-blue-600 text-llg font-medium mr-2">{fullName}</span>
                        </a>
                        <ButtonIcon icon="info2-outline" size="xxs"
                            onClick={() => {
                                data!.showInfo = !data?.showInfo
                                data!.isActiveOrder = false;
                            }}
                            color={data?.showInfo && data!.isActiveOrder === false ? Colors.blue[500] : Colors.gray[500]}
                        />
                        <ButtonIcon icon="cart-outline" size="xxs"
                            onClick={() => {
                                data!.showInfo = !data?.showInfo;
                                data!.isActiveOrder = true;
                            }}
                            color={data?.showInfo && data!.isActiveOrder ? Colors.blue[500] : Colors.gray[500]}
                        />
                    </div>
                    <div className="flex flex-row space-x-2 items-center">
                        <button>
                            <IconBase icon="female-outline" size={16} color={Colors.gray[500]} />
                        </button>
                        <button>
                            <IconBase icon="birthday-outline" size={16} color={Colors.gray[500]} />
                        </button>
                        <Dropdown
                            dropdownRender={() => <TagMessageDropdown
                                onUpdate={(item) => onUpdateTag(item)}
                                tags={data?.detailContact?.tags}
                            />}
                            trigger={["click"]}
                        >
                            <button>
                                <IconBase icon="tag-outline" size={16} color={Colors.gray[500]} />
                            </button>
                        </Dropdown>
                    </div>
                </div>
            </div>
            <div className="flex flex-col items-end justify-between">
                {data?.detailContact?.care_by?.fullname ?
                    <TextIcon icon="takecare-outline" label={data?.detailContact?.care_by?.fullname || ""} size="medium" />
                    :
                    <div className="h-8" />
                }
                <div className="flex flex-row items-center space-x-2">
                    {isArray(data?.detailContact?.tags) && data?.detailContact?.tags?.map((tag, index) =>
                        <div key={index} className="flex flex-row space-x-1 items-center">
                            <IconBase icon="tag-outline" size={12} color={tag.color || Colors.gray[500]} />
                            <span className="text-xs" style={{ color: tag.color || Colors.gray[500] }}>{!isFull ? tag.short_name : tag.name}</span>
                        </div>
                    )}
                    {data?.detailContact?.tags && data?.detailContact?.tags.length > 0 &&
                        <button onClick={() => setFull(!isFull)} className="text-blue-400 rounded px-2">
                            <span>{isFull ? t("hidden") : t("full")}</span>
                        </button>
                    }
                </div>
            </div>
        </div>
    );
})