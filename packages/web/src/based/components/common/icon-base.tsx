import IcomoonReact from "icomoon-react";
import PropTypes from "prop-types";
import { Colors } from "web-assets";
import iconSet from "../../assets/font-icon/selection.json";
interface IProps {
    className?: string;
    color?: string;
    icon: string;
    size?: string | number;
}
const IconBase = ({ className = "", color = Colors.black, size = 24, icon }: IProps) => {
    return (
        <IcomoonReact
            className={"flex-none " + className}
            iconSet={iconSet}
            color={color === "transparent" ? undefined : color}
            size={size}
            icon={icon}
        />
    );
};

IconBase.propTypes = {
    className: PropTypes.string,
    color: PropTypes.string, // currentColor cần set trong trường hợp muốn hover đổi màu icon
    icon: PropTypes.string.isRequired,
    size: PropTypes.oneOfType([PropTypes.string, PropTypes.number])
};

export { IconBase };
