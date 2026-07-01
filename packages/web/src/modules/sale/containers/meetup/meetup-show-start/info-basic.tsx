import { useProviderMeetupShowStartContext } from "core-modules";
import 'leaflet-routing-machine/dist/leaflet-routing-machine.css';
import "leaflet/dist/leaflet.css";
import { observer } from "mobx-react";
import moment from "moment";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { IconBase } from "web-components";

interface IProps {

}

export const InfoBasicMeetupStartContainer = observer((props: IProps) => {
    const { data } = useProviderMeetupShowStartContext();
    const [t, i18n, ready] = useTranslation('meet-up', { keyPrefix: 'detail' });


    return <div className="pt-3 w-full flex flex-col">
        <span className='font-medium'>{t("info_basic")}</span>
        <div className='w-full flex flex-row'>
            <div className='w-full flex flex-col space-y-1 '>
                <div
                    className='items-center flex flex-row space-x-2 mt-2 group'>
                    <div className='flex flex-row space-x-2 items-center'>
                        <IconBase icon='detail-3' size={14} color={Colors.gray[900]} />
                        <span>{moment(data.startTime).format("DD/MM/YYYY")} </span>
                    </div>
                    <div className='w-6 justify-center items-center flex'>
                        -
                    </div>
                    <div className='flex flex-row space-x-2'>
                        <span className='text-black'>{t("from")}:</span>
                        <span>{moment(data.startTime).format("HH:mm")}</span>
                        <span className='text-black'>{t("to")}:</span>
                        <span>{moment(data.endTime).format("HH:mm")}</span>
                    </div>
                </div>
            </div>
        </div>
    </div >
})