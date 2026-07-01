import { Dropdown } from "antd";
import { NotificationTemplateModel } from "core-model";
import { cacheService } from "core-service";
import { observer } from "mobx-react";
import { useReducer, useState } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { IconBase } from "web-components";

interface IProps {
    disabled?: boolean
    notifyTemplateId?: number
    placeholder?: string
    exclude?: number[]
    onSelect?: (item: NotificationTemplateModel) => void;
    clear?: () => void;
    template: "add" | "select"
}

export const DropdownSelectNotifyTemplate = observer(({ clear, disabled, notifyTemplateId, onSelect, placeholder, template, exclude }: IProps,) => {
    const [isActiveDropdonw, setActiveDropdonw] = useState(false);
    const [, forceUpdate] = useReducer(x => x + 1, 0);
    const [t] = useTranslation("common");
    const { notification_template } = cacheService

    const renderDropdown = () => {
        let NotifyTemplate = notification_template
        if (exclude) {
            NotifyTemplate = notification_template.filter(x => !exclude.includes(x.id!))
        }
        return <div id={"scrollableDiv1"} className=" z-[999999] w-full h-[288px] flex rounded-b flex-col overflow-y-auto bg-white border 
        shadow-lg shadow-cyan-500/50"
        >
            {NotifyTemplate.length > 0 && NotifyTemplate.map((item, index) =>
                <button
                    key={index}
                    onClick={() => {
                        onSelect && onSelect(item)
                        setActiveDropdonw(false);
                    }}
                    className="w-full min-h-6 flex flex-row px-3 py-2 space-x-2 hover:bg-gray-100 border-b border-gray-100"
                >
                    {item.name}
                </button>
            )}
            {NotifyTemplate.length == 0 &&
                <div className="flex flex-col items-center justify-center w-full h-full">
                    <span>{t("notification_template_not_found")}</span>
                </div>
            }
        </div>
    }

    return <div className="relative  flex-col flex text-start"
        onClick={(e) => e.stopPropagation()}
    >
        <Dropdown
            disabled={disabled}
            overlayStyle={{ zIndex: 99999 }}
            placement='bottomRight'
            trigger={['click']}
            dropdownRender={() => renderDropdown()}
            open={isActiveDropdonw}
            onOpenChange={(value) => {
                setActiveDropdonw(value)
            }}
        >
            <div>
                {template == "add" && <div>
                    <button className="flex flex-row space-x-1 items-center">
                        <IconBase
                            icon="add-outline"
                            size={14}
                            color={Colors.blue[300]}
                        />
                        <span className="text-blue-300 text-lmd">{t("add")}</span>
                    </button>
                </div>}
                {template == "select" &&
                    <div>
                        {notifyTemplateId ?
                            <div className="space-x-2">
                                <span className="text-lmd">
                                    {notification_template.find(x => x.id == notifyTemplateId)?.name}
                                </span>
                                <IconBase
                                    icon="arrowdown"
                                    size={14}
                                />
                            </div>
                            :
                            <div className="border-b w-full border-gray-500 flex justify-between items-center text-lmd">
                                <span className="text-gray-300">{placeholder || t("choice")}</span>
                                <IconBase
                                    icon="arrowdown"
                                    size={14}
                                />
                            </div>
                        }
                    </div>
                }
            </div>

        </Dropdown>
    </div>

})