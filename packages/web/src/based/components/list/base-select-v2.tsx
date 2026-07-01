import classNames from "classnames";
import { ReactNode, useState } from "react";
import { useTranslation } from "react-i18next";
import { ButtonIcon } from "../common";
import { CollapseExtend } from "../custom";

interface IProps {
    title: string;
    onChangeAll?: () => void;
    children?: ReactNode;
    showSelectAll?: boolean;
    quanity?: number
    hasColpsed?: boolean;
}
export const BaseSelectV2 = ({ onChangeAll, title, children, hasColpsed, showSelectAll, quanity = 0 }: IProps) => {
    const [t] = useTranslation("common");
    const [isOpen, setIsOpen] = useState(false);


    return <div className="flex flex-col w-full">
        <div
            onClick={() => hasColpsed && setIsOpen(!isOpen)}
            className={
                classNames("flex flex-row justify-between items-center relative",
                    { "cursor-pointer": hasColpsed && !isOpen }
                )
            }>
            <span className={classNames("text-lmd font-medium",
                { "text-blue-600": quanity > 0 },

            )}>{title} {quanity ? `(${quanity})` : ""}</span>
            <div className="space-x-1 flex flex-row items-center">

                {isOpen ?
                    <>
                        {showSelectAll && <button onClick={() => onChangeAll && onChangeAll()}>
                            <span className="text-lmd    text-blue-400">{t("all")}</span>
                        </button>}
                    </>
                    :
                    null
                }
                {hasColpsed &&
                    <ButtonIcon
                        icon={isOpen ? "arrowup" : "arrowdown"}
                        size="xs"
                        onClick={(e) => {
                            e.stopPropagation();
                            setIsOpen(!isOpen)
                        }}
                    />
                }
            </div>
        </div>
        {!hasColpsed ?
            <div className={classNames("flex flex-col",
                { "border border-b border-gray-100": hasColpsed && !isOpen }
            )}>
                {children}
            </div>
            :
            <div className={classNames("flex flex-col",
                { "border border-b border-gray-100": hasColpsed && !isOpen }
            )}>
                <CollapseExtend isOpen={isOpen}>
                    {children}
                </CollapseExtend>
            </div>
        }
    </div>
}