import { observer } from "mobx-react";

interface IProps {
    onClick?: (e) => void;
    className?: string;
    disabled?: boolean;
    children: React.ReactNode;
}

export const ButtonSquare = observer((props: IProps) => {
    return (
        <button type="submit" disabled={props.disabled}
            onClick={(e: React.MouseEvent<HTMLElement>) => {
                props.onClick && props.onClick(e);
            }}
            className={"w-[56px] h-[56px] justify-center items-center bg-blue-50 " + props.className}>
            {props.children}
        </button>
    )
})

