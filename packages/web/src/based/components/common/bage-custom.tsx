import classNames from 'classnames'
import React from 'react'

interface Iprops {
    children: React.ReactNode
    quantity: number
    variant: keyof typeof variants
    position: keyof typeof positions
    className?: string
    style?: React.CSSProperties
}

const variants = {
    default: "h-4 w-4 text-white",
    primary: "bg-blue-500 text-white",
    danger: "bg-red-500 text-white",
    warning: "bg-yellow-500 text-white",
    orange: "bg-orange-500 text-white",
    red: "bg-red-400 text-white",
    success: "bg-green-500 text-white",
}

const positions = {
    top: "top-10 right-0",
    bottom: "bottom-0 right-0",
    left: "-left-[8px] -top-[40%]",
    right: "top-0 right-0",
}

export const BageCustom = ({ quantity, children, variant, position, className, style }: Iprops) => {
    return (
        <div className={classNames("relative inline-flex z-10", className)} style={style}>
            {children}
            <div
                className={classNames(
                    "absolute flex items-center justify-center rounded-full text-xs",
                    variants["default"],
                    variants[variant],
                    positions[position]
                )}
            >
                {quantity}
            </div>
        </div>
    )
}