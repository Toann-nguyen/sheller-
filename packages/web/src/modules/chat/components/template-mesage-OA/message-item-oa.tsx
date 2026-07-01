import { Dropdown, MenuProps } from "antd";
import { MESSAGE_TEMPLATE_STATUS, SETTING_TEMPLATE_TYPE, TemplateOaModel } from "core-model";
import { useManagementMessageTemplateOAContext } from "core-modules";
import { observer } from "mobx-react";
import moment from "moment";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { ButtonIcon, IconBase } from "web-components";

interface Iprops {
    item: TemplateOaModel
}

export const MessageItemOA = observer(({ item }: Iprops) => {
    const [t, i18n, ready] = useTranslation('chat', { keyPrefix: 'template_message_OA' });
    const { setItemUpdate, setCreateOrUpdate } = useManagementMessageTemplateOAContext()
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
    const onSelectType = (key, item) => {
        if (key == 'edit') {
            setItemUpdate(item)
            setCreateOrUpdate(true)
        }
    }

    return (
        <div className="flex flex-row px-3 py-2.5 hover:shadow-md w-full space-x-2">
            <div className="flex flex-1 flex-col space-y-1.5">
                <div className="flex flex-1 flex-row justify-between items-center">
                    <span className="text-llg font-medium">{item.template_name}</span>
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
                        <div className="flex flex-row flex-1 space-x-1">
                            <IconBase icon='database' size={"14px"} />
                            <span className="text-lmd">ID:</span>
                            <span className="text-lmd">{item.id}</span>
                        </div>
                        <div className="flex flex-row flex-1 space-x-1">
                            <IconBase icon='clock-outline' size={"14px"} />
                            <span className="text-lmd">{t("data_create")}:</span>
                            <span className="text-lmd">{moment(item.created_at).format("DD/MM/YYYY")}</span>
                        </div>
                    </div>
                    <div className="flex flex-col flex-1 space-y-1.5">
                        <div className="flex flex-row flex-1 space-x-1">
                            <span className="text-lmd">{t('app')}:</span>
                            <span className="text-lmd">Ores</span>
                        </div>
                        <div className="flex flex-row flex-1 space-x-1">
                            <span className="text-lmd">ID OA:</span>
                            <span className="text-lmd">{item.oa_app_id}</span>
                        </div>
                    </div>

                    {item.template_type == SETTING_TEMPLATE_TYPE.TABLE_TYPE &&
                        <span className=" text-lmd flex-1 ">{t("table_type1")}</span>
                    }
                    {item.template_type == SETTING_TEMPLATE_TYPE.TEXT_TYPE &&
                        <span className=" text-lmd flex-1 ">{t("text_type1")}</span>
                    }
                    {item.template_type == SETTING_TEMPLATE_TYPE.OTP_TYPE &&
                        <span className=" text-lmd flex-1 ">{t("otp_type1")}</span>
                    }

                    {item.status == MESSAGE_TEMPLATE_STATUS.WAIT_ACCEPTANCE &&
                        <span className=" text-lmd flex-1 text-green-400 ">{t("wait_accept")}</span>
                    }
                    {item.status == MESSAGE_TEMPLATE_STATUS.ACCEPTANCE &&
                        <span className=" text-lmd flex-1 text-blue-600 ">{t("accepted")}</span>
                    }
                </div>
            </div>
        </div>
    )
})