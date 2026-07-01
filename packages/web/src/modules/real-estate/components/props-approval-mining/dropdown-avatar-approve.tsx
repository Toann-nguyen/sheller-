import { Dropdown } from 'antd';
import { IApproverMiningApprosal } from 'core-model';
import { APPROVAL_STATUS } from 'core-server';
import { observer } from 'mobx-react';
import { useTranslation } from 'react-i18next';
import { AvatarText, ButtonBase, IconBase } from 'web-components';

interface IProps {
    item: IApproverMiningApprosal;
}

export const AvatarApprove = observer(({ item }: IProps) => {
    const [t] = useTranslation("payment-order");

    const renderUserCreated = () => {
        return <div className="flex flex-col w-[200px] min-h-[140px] bg-white shadow-md gap-3 items-center p-3 border">
            <AvatarText
                size='md'
                isApprove={item.approval_status == APPROVAL_STATUS.APPROVED ? true : false}
                id={item.id || 1}
                name={item.fullname || "G"}
            />
            <div className="flex flex-col gap-1 w-full ">
                <span className=" text-lmd  font-medium">{item.fullname}</span>
                <span className=" text-lmd  font-medium">{item.phone_number}</span>
                <div className="flex flex-row items-center gap-1">
                    <IconBase icon="mail-outline" size={12} color={"currentColor"} />
                    <span className="text-xs text-gray-700"> {item?.email}</span>
                </div>
            </div>
            <div className="w-full ">
                <ButtonBase
                    onClick={() => window.alert("Chức năng dang phát triển")}
                    type="button"
                    className='w-full'
                    size="small"
                    template="ActionBlue"
                    iconLeft="send"
                    label={t("send_message") || ""}
                />
            </div>
        </div>
    }

    return (
        <Dropdown
            trigger={["hover"]}
            placement='bottomLeft'
            dropdownRender={() => renderUserCreated()}
        >
            <div>
                <AvatarText
                    size='md'
                    isApprove={item.approval_status == APPROVAL_STATUS.APPROVED ? true : false}
                    id={item.id || 1}
                    name={item.fullname || "G"}
                />
            </div>
        </Dropdown>
    )
})
