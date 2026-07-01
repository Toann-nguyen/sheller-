import { Dropdown } from "antd"
import { IApproverMiningApprosal } from "core-model"
import { APPROVAL_STATUS } from "core-server"
import { cacheService } from "core-service"
import { useTranslation } from "react-i18next"
import { AvatarApprover } from "src/based/components/common/avatar-approver"
import { IconBase } from "web-components"

interface IUser {
  id?: number;
  fullname?: string;
  email?: string;
  position?: string;
  approval_status?: APPROVAL_STATUS;
}

interface IProps {
  item: IApproverMiningApprosal;
  key?: number;
}
export const DropdownAvatarApprover = ({ item, key }: IProps) => {
  const [t, i18n, ready] = useTranslation('common')
  let { users } = cacheService

  return (
    <Dropdown
      key={key}
      trigger={["hover"]}
      placement='bottom'
      dropdownRender={() =>
        <div className="flex flex-col justify-between w-[200px] bg-white shadow-md gap-2 items-center p-3 border rounded-[4px]">
          <AvatarApprover
            size="md"
            name={item?.fullname!}
            key={item.id}
            approvalStatus={item?.approval_status}
          />
          <div className="flex flex-col gap-1 w-full">
            <span className="text-lmd text-gray-900 pt-1 font-medium">{item?.fullname}</span>
            <div className="flex flex-row items-center gap-1 text-gray-700">
              <IconBase icon="mail-outline" size={14} color={"currentColor"} />
              <span className="text-xs text-gray-700 line-clamp-1"> {users?.find(el => el.id == item.id)?.email ? users?.find(el => el.id == item.id)?.email : t('no_information')}</span>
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
        </div>
      }

    >
      {item?.fullname &&
        <AvatarApprover
          size="md"
          name={item?.fullname!}
          key={item.id}
          approvalStatus={item?.approval_status}
        />
      }
    </Dropdown>
  )

}
