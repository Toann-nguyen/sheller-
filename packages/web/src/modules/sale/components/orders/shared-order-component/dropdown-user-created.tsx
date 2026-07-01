import { Dropdown } from "antd"
import { IOrderV3 } from "core-server"
import { cacheService } from "core-service"
import moment from "moment"
import { useTranslation } from "react-i18next"
import { IconBase } from "web-components"


interface IProps {
  item: IOrderV3
}
export const DropdownUserCreated = ({ item }: IProps) => {
  const [t] = useTranslation("order", { keyPrefix: "item_order" })

  let { users } = cacheService

  return (
    <Dropdown
      trigger={["hover"]}
      placement='bottomLeft'
      dropdownRender={()=><div className="flex flex-col justify-between w-[200px] bg-white shadow-md gap-2 items-center p-3 border rounded-[4px]">
        <button
          className="w-[80px] h-[80px] flex-none text-center rounded-full bg-blue-600 text-white font-medium text-[36px] leading-[44px]">
          {item?.created_by_name?.slice(0, 1).toLocaleUpperCase()}
        </button>
        <div className="flex flex-col gap-1 w-full">
          <span className="text-lmd text-gray-900 pt-1 font-medium">{item.created_by_name}</span>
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
      {item.created_by_name &&
        <div className="flex flex-row items-center text-gray-700 space-x-1">
          <div className="h-6 w-6 rounded-full flex items-center justify-center bg-blue-600 text-white">
            {item?.created_by_name?.slice(0, 1)?.toUpperCase()}
          </div>
          <span> {moment(item.created_at).format('DD/MM/YYYY')}</span>
        </div>
      }
    </Dropdown>
  )

}
