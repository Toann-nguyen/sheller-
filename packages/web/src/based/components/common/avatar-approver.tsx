import cn from 'classnames'
import { getColorFromId } from 'core-common'
import { APPROVAL_STATUS } from 'core-server'
import { Colors } from 'web-assets'
import { IconBase } from './icon-base'


interface Iprops {
  name: string
  size: "xs" | "sm" | "md" | "lg" | "xl"
  hasApproveIcon?: boolean
  id?: number
  approvalStatus?: APPROVAL_STATUS
}

const sizeVariants = {
  xs: "text-xs",
  sm: "text-sm",
  md: "text-[36px] h-[56px] w-[56px]",
  lg: "text-lg",
  xl: "text-xl",
}

const badgeSize = {
  xs: "w-4 h-4",
  sm: "w-5 h-5",
  md: "w-6 h-6",
  lg: "w-7 h-7",
  xl: "w-8 h-8",
}

export const AvatarApprover = ({ name,id, size = "md", hasApproveIcon = true, approvalStatus = APPROVAL_STATUS.NOT_APPROVED }: Iprops) => {
  let currentColor = getColorFromId(id || Math.random())

  return (
    <div
      style={{ backgroundColor: currentColor }}
      className={cn(
        "flex-none flex flex-col items-center justify-center rounded-full relative text-white",
        sizeVariants[size],
      )}>
      <span>
        {name.slice(0, 1).toLocaleUpperCase()}
      </span>
      {approvalStatus !== APPROVAL_STATUS.NOT_APPROVED &&
        <span
          style={{ borderColor: currentColor }}
          className={cn(
            "flex flex-col absolute bottom-0 -right-0.5 items-center justify-center bg-white rounded-full border",
            badgeSize[size],
          )}>
          <IconBase
            icon='stamp-outline' size={16} color={approvalStatus === APPROVAL_STATUS.APPROVED ? Colors.green[400] : Colors.red[400]}
          />
        </span>
      }
    </div>
  )
}
