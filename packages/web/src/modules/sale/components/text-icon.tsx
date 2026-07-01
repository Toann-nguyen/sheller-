import { Colors } from "web-assets";
import { IconBase } from "web-components";

interface IPropsTextIconMedium {
    icon: string;
    label: string;
    className?: string;
}

interface IPropsTextIconSmall {
    icon: string;
    label: string;
    color?: string;
}

export const TextIconMedium = (props: IPropsTextIconMedium) => {
    return (
        <div className='flex flex-row space-x-1 justify-center items-center'>
            <IconBase icon={props.icon} size={16} />
            <span className={'font-normal text-md ' + props.className}>{props.label}</span>
        </div>
    );
};

export const TextIconSmall = (props: IPropsTextIconSmall) => {
    return (
        <div className='flex flex-row space-x-1 justify-start items-center'>
            <IconBase icon={props.icon} size={12} color={props.color ? props.color : Colors.gray[700]} />
            <span className='font-normal text-lxs' style={{ color: props.color ? props.color : Colors.gray[700] }}>
                {props.label}
            </span>
        </div>
    );
};
