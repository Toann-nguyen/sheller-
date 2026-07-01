import classNames from "classnames";
import { dataTaskActionOffline } from "core-assets";
import { useProviderMeetupShowStartContext } from "core-modules";
import { TASK_ACTION, TODO_CARE_EXTENDS } from "core-server";
import { observer } from "mobx-react";
import moment from "moment";
import { useTranslation } from "react-i18next";
import { IconBase } from "web-components";
interface IProps {
    todo?: TODO_CARE_EXTENDS;
}


export const NexActionMeetupContainer = observer(({ todo }: IProps) => {
    const { data } = useProviderMeetupShowStartContext();
    const [t, i18n, ready] = useTranslation('contact', { keyPrefix: 'care_offline_contact' });

    return <div className="w-full flex flex-row gap-x-2 items-center py-3">
        <div className="font-medium  whitespace-nowrap "> {t("action_next")}:</div>
        <div className=" flex flex-col gap-y-1">
            {dataTaskActionOffline.map((item, index) =>
                <button key={index}
                    disabled
                    className={classNames('flex flex-row space-x-[2px] px-2 items-center border rounded ',
                        { "bg-blue-50 text-blue-600": item.type === todo?.type },
                        { "hidden": item.type !== todo?.type }
                    )}>
                    <IconBase icon={item.icon} size="16px" color={"currentColor"} />
                    <span className='font-normal whitespace-nowrap'>{t(item.label)}</span>
                </button>
            )}
            {todo?.type === TASK_ACTION.OTHER &&
                <textarea className=" w-[300px] h-[80px] px-3 py-2  focus:outline-none"
                    style={{ resize: 'none' }}
                    value={todo?.title}
                    disabled
                ></textarea>
            }
        </div>

        <div className="w-full  flex flex-row space-x-1 items-center ">
            <span className="font-normal">{t('at_time')}: </span>
            <IconBase icon="card-outline" size={16} />
            <span className="font-normal">{moment(todo?.time).format("YYYY/MM/DD")}</span>
            <div className=" px-2"> <div className=" mx-3 w-[4px] h-[4px] rounded-full bg-black" /> </div>
            <span className="font-normal">{t('time')}: </span>
            <span className="font-normal">{moment(todo?.time).format("HH:mm")}</span>
        </div>

    </div>

})