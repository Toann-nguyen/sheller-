import { Dropdown } from "antd";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { IconBase } from "web-components";
interface IProps {
    data: any[];
    onSelect?: (item) => void;
}
export const MeetupOptionSelect = observer(({ data, onSelect }: IProps) => {
    let [t, i18n, ready] = useTranslation('meet-up', { keyPrefix: 'add_address' });
    return <div>
        <Dropdown
            menu={{
                items: data,
                onClick: (e) => {
                    onSelect && onSelect(Number(e.key))
                }
            }}
            trigger={["click"]}
        >
            <button>
                <IconBase icon="add-outline" size={16} color={Colors.blue[600]} />
            </button>
        </Dropdown>
    </div>
})