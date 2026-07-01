import { getColorFromId } from "core-common";
import { useContactDetailContext } from "core-modules";
import { observer } from "mobx-react";

export const AvatarNameInfor = observer(() => {
    const { detail } = useContactDetailContext();
    return (
        <div className="p-3 flex flex-col justify-center items-center space-y-3">
            <div className="w-[96px] h-[96px] rounded-full flex justify-center items-center"
                style={{ backgroundColor: getColorFromId(detail?.id!) }}
            >
                <span className="text-[60px] font-medium text-white">{detail?.fullname?.charAt(0)}</span>
            </div>
            <div className="flex flex-col space-y-1">
                <span className="font-medium text-lxl">{detail?.fullname}</span>
                <span className="text-gray-700">{detail?.level?.name}</span>
            </div>
        </div>
    );
})
