import { Collapse } from 'react-collapse';

interface IProps {
    children: React.ReactNode;
    isOpen: boolean;
}
export const CollapseExtend = ({ children, isOpen }: IProps) => {
    return (
        <div className='relative w-full'>
            <Collapse isOpened={isOpen}>
                {children}
            </Collapse>
        </div>
    );
};
