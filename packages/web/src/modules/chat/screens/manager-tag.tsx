import { Modal } from "antd";
import { GroupCodeKey, PermissionShortKey, checkPermission } from "core-common";
import { CreateTagProvider, useCreateTagContext } from "core-modules";
import { useCoreStores } from "core-store";
import { observer } from "mobx-react";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { ButtonBase, ButtonIcon, IconBase } from "web-components";
import "../components/tag/modal-add-update-tag.css";
import { ModalAddUpdateTag } from "../containers/tag/create-tag";

export const ManagerTagScreen = observer(() => {
    return <CreateTagProvider>
        <ContentManagerTag />
    </CreateTagProvider>
})

const ContentManagerTag = observer(() => {
    const [isOpen, setOpen] = useState(false);
    const [t] = useTranslation("tag");
    const { cacheStore } = useCoreStores();
    const { setItemUpdate, deleteTag } = useCreateTagContext();

    useEffect(() => {
        cacheStore.getTagChat();
    }, [])

    const onDelete = async (item) => {
        await deleteTag(item.id);
        cacheStore.getTagChat();
    }

    return (
        <div className="w-[326px] h-full border-r">
            <div className="flex flex-row items-center justify-between px-3 py-2 border-b">
                <span className="font-medium">{t("title")} <span className="text-gray-700 font-normal">({cacheStore.listTag.length} {t("tag")})</span></span>
                {checkPermission(GroupCodeKey.tags)?.find(x => x === PermissionShortKey.add) &&
                    <ButtonBase label={t("add_new")!}
                        onClick={() => setOpen(true)}
                        iconLeft="add-outline"
                        template="ActionBlueNoBorder" size="xs" />
                }
            </div>
            <div className="overflow-y-auto">
                {checkPermission(GroupCodeKey.tags)?.find(x => x === PermissionShortKey.list) &&
                    cacheStore.listTag.map((item, index) =>
                        <div key={index} className="px-3 py-2 items-center justify-between flex flex-row group2">
                            <div className="flex flex-row space-x-1 items-center">
                                <IconBase icon="tag-outline" color={item.color} size={16} />
                                <span style={{ color: item.color }}>{item.name}</span>
                            </div>
                            <div className="flex flex-row group2-hover:visible invisible">
                                <ButtonIcon icon="edit-outline" size="xxs" color={Colors.gray[700]}
                                    onClick={() => {
                                        setItemUpdate(item);
                                        setOpen(true)
                                    }}
                                />
                                <ButtonIcon icon="delete-outline" size="xxs" color={Colors.gray[700]}
                                    onClick={() => onDelete(item)}
                                />
                            </div>
                        </div>
                    )
                }
            </div>
            {isOpen &&
                <Modal className="ant-add-update-tag" open={isOpen} closable={false} footer={null}>
                    <ModalAddUpdateTag onClose={() => setOpen(false)} isOpen={isOpen} />
                </Modal>
            }
        </div>
    );
})
