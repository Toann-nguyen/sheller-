import { Colors } from 'web-assets';
import { IconBase } from './icon-base';

interface IProps {
    icon: string;
    label: string;
    size?: 'small' | 'medium';
}

export function TextIcon(props: IProps) {
    let size = props.size || 'medium';
    return size == 'small' ? (
        <div className='flex flex-row items-center space-x-1'>
            <IconBase icon={props.icon} size={12} color={Colors.gray[700]} />
            <span className=' text-lxs text-gray-700 font-normal whitespace-nowrap'>{props.label}</span>
        </div>
    ) : (
        <div className='flex flex-row items-center space-x-1'>
            <IconBase icon={props.icon} size={16} color={Colors.gray[500]} />
            <span className='font-medium text-lmd  text-gray-500 whitespace-nowrap'>{props.label}</span>
        </div>
    );
}
