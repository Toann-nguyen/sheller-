import cn from 'classnames'
import { getColorFromId } from 'core-common'
import { Colors } from 'web-assets'
import { IconBase } from './icon-base'


interface Iprops {
    name: string
    size: "xs" | "sm" | "md" | "lg" | "xl"
    hasApproveIcon?: boolean
    isApprove?: boolean
    id: number
}

const sizeVariants = {
    xs: "text-xs",
    sm: "text-[20px] h-[32px] w-[32px]",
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

export const AvatarText = ({ name, size = "md", hasApproveIcon = true, isApprove = true, id }: Iprops) => {
    let currentColor = getColorFromId(id || Math.random())

    return (
        <div
            style={{ backgroundColor: currentColor }}
            className={cn(
                "flex flex-col items-center justify-center rounded-full relative text-white",
                sizeVariants[size],
            )}>
            <span>
                {name.slice(0, 1).toLocaleUpperCase()}
            </span>
            {hasApproveIcon && <span
                style={{ borderColor: currentColor }}
                className={cn(
                    "flex flex-col absolute bottom-0 -right-2 items-center justify-center bg-white rounded-full border",
                    badgeSize[size],
                )}>
                <IconBase
                    icon='stamp-outline' size={16} color={isApprove ? Colors.green[400] : Colors.red[400]}
                />
            </span>}
        </div>
    )
}
