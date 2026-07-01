import { Dropdown, MenuProps } from "antd";
import { PROFILE_STATUS, ProfileOaChatModel } from "core-model";
import { useManagementProfileOAContext } from "core-modules";
import { observer } from "mobx-react";
import moment from "moment";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { ButtonIcon, IconBase, ImageView } from "web-components";

interface Iprops {
    item: ProfileOaChatModel
}

export const ItemProfileOA = observer(({ item }: Iprops) => {
    const { setItemUpdate, setCreateOrUpdate } = useManagementProfileOAContext()
    const [t, i18n, ready] = useTranslation('chat', { keyPrefix: 'profile_OA' });
    const menus: MenuProps['items'] = [
        {
            icon: <IconBase icon='clock-outline' size={"16px"} />,
            key: 'edit',
            label: t('update')
        },
        {
            icon: <IconBase icon='delete-outline' size={"16px"} />,
            key: 'delete',
            label: t('delete')
        },
    ];
    const onSelectType = (key, profile) => {
        if (key == 'edit') {
            setItemUpdate(profile)
            setCreateOrUpdate(true)
        }
    }

    return (
        <div className="flex flex-row px-3 py-2.5 hover:shadow-md w-full space-x-2">
            {item.image_ids && item.image_ids?.length > 0 ?
                <ImageView id={item.image_ids[0]} className="w-[60px] h-[60px] rounded-lg flex-none border border-gray-100" />
                :
                <div className="w-[60px] h-[60px] rounded-[999px] flex justify-center items-center flex-none border border-gray-100">
                    <img src={"/images/logo.png"} />
                </div>
            }
            <div className="flex flex-1 flex-col space-y-1.5">
                <div className="flex flex-1 flex-row justify-between items-center">
                    <div className="flex space-x-1 flex-row items-center">
                        <span className="text-llg font-medium">{item.company}</span>
                        <IconBase icon='link-outline' color={Colors.blue[400]} size={"14px"} />
                    </div>
                    <Dropdown
                        trigger={["click"]}
                        menu={{
                            items: menus,
                            selectable: true,
                            onClick: ({ key }) => {
                                onSelectType(key, item)
                            }
                        }}
                    >
                        <ButtonIcon icon="more-2" size="xs" color={Colors.gray[900]} />
                    </Dropdown>
                </div>
                <div className="flex flex-1 flex-row">
                    <div className="flex flex-col flex-1 space-y-1.5">
                        <div className="flex flex-row flex-1 space-x-1 items-center">
                            <IconBase icon='database' size={"14px"} />
                            <span className="text-lmd">ID:</span>
                            <span className="text-lmd">{item.id}</span>
                        </div>
                        <div className="flex flex-row flex-1 space-x-1 items-center">
                            <IconBase icon='clock-outline' size={"14px"} />
                            <span className="text-lmd">{t("register")}:</span>
                            <span className="text-lmd">{moment(item.created_at).format("DD/MM/YYYY")}</span>
                        </div>
                    </div>
                    <div className="flex flex-col flex-1 space-y-1.5">
                        <div className="flex flex-row flex-1 space-x-1 items-center">
                            <span className="text-lmd">{t('catalog')}:</span>
                            <span className="text-lmd">{item.categories}</span>
                        </div>
                        <div className="flex flex-row flex-1 space-x-1 items-center">
                            <span className="text-lmd">{t('admin')}:</span>
                            <span className="text-lmd">{item.full_name}</span>
                        </div>
                    </div>
                    <div className=" flex-1 flex flex-row space-x-1">
                        <IconBase icon='zalo-outline' color={Colors.blue[300]} size={"16px"} />
                        <span className="text-lmd">{item.oa_id}</span>
                    </div>
                    {item.status == PROFILE_STATUS.PENDING &&
                        <span className=" text-lmd flex-1 text-green-400 ">{t("wait_accept")}</span>
                    }
                    {item.status == PROFILE_STATUS.APPROVED &&
                        <span className=" text-lmd flex-1 text-blue-600 ">{t("accepted")}</span>
                    }
                    {item.status == PROFILE_STATUS.REJECTED &&
                        <span className=" text-lmd flex-1 text-red-400">{t("cancel")}</span>
                    }
                </div>
            </div>
        </div>
    )
})