import classNames from "classnames";
import { useState } from "react";
import { Colors } from "web-assets";
import { IconBase } from "web-components";

interface IProps {
    isOn: boolean;
    onToggle: (isOpen: boolean) => void;

}

export const RfidSwithButton = ({ isOn, onToggle }: IProps) => {
    const [isOpen, setisOpen] = useState(isOn);

    const handleToggle = () => {
        setisOpen(!isOpen)
        onToggle(!isOpen)
    };

    return (
        <button className="flex flex-row items-center bg-white m-2 p-1 gap-1 rounded-md">
            <div
                className={classNames(
                    'relative inline-flex flex-none items-center h-4 rounded-full w-[30px] cursor-pointer transition-colors duration-300',
                    { 'bg-gray-200': !isOpen }, { 'bg-gray-200': isOpen }
                )}
                onClick={handleToggle}
            >
                <span
                    className={classNames(
                        'transform transition-transform duration-300 inline-block w-3 h-3 rounded-full',
                        {
                            'translate-x-4 bg-green-500': isOpen,
                            'translate-x-1 bg-orange-400': !isOpen,
                        }
                    )}
                />
            </div>
            <IconBase icon="rfidcard-outline" size={18} color={isOpen ? Colors.green[500] : Colors.orange[400]} />
            <div
                className={classNames("text-xl font-medium",
                    { 'text-green-300': isOpen }, { 'text-orange-300': !isOpen }
                )}
            >
                RFID
            </div>
        </button>
    )
}
