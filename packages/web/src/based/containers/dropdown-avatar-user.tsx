import { Dropdown } from "antd"
import { uuidToColor } from "core-common"
import { cacheService } from "core-service"
import { useTranslation } from "react-i18next"
import { v4 } from "uuid"
import { IconBase } from "web-components"


interface IProps {
    item: any
}
export const DropdownAvatarUser = ({ item }: IProps) => {
    const [t] = useTranslation("common")

    let { users } = cacheService

    return (
        <Dropdown
            trigger={["hover"]}
            placement='bottomLeft'
            dropdownRender={() => <div className="flex flex-col justify-between w-[200px] bg-white shadow-md gap-2 items-center p-3 border rounded-[4px]">
                <button
                    style={{ backgroundColor: uuidToColor(v4()) }}
                    className="w-[80px] h-[80px] flex-none text-center rounded-full text-white font-medium text-[36px] leading-[44px]">
                    {item?.created_by_name ? item?.created_by_name.slice(0, 1).toLocaleUpperCase() : "K".charAt(0).toLocaleUpperCase()}
                </button>
                <div className="flex flex-col gap-1 w-full">
                    <span className="text-lmd text-gray-900 pt-1 font-medium">{item.created_by_name || "Lê Tuấn Khải"}</span>
                    <div className="flex flex-row items-center gap-1 text-gray-700">
                        <IconBase icon="mail-outline" size={14} color={"currentColor"} />
                        <span className="text-xs text-gray-700 line-clamp-1"> {users?.find(el => el.id == item.created_by_id)?.email ? users?.find(el => el.id == item.created_by_id)?.email : t('no_information')}</span>
                    </div>
                </div>

                {/* PENDING */}
                {/* <div className="w-full">
                    <ButtonBase
                      type="button"
                      size="small"
                      template="ActionBlue"
                      iconLeft="send"
                      label={t("send_message") || ""}
                      className="w-full flex items-center justify-center"
                    />
                  </div> */}
            </div>}

        >
            <div
                style={{ backgroundColor: uuidToColor(v4()) }}
                className="w-6 h-6 rounded-full text-white flex-none justify-center items-center flex cursor-pointer">
                <span className="font-medium text-lmd">{"T".charAt(0).toLocaleUpperCase()}</span>
            </div>
        </Dropdown>
    )

}
