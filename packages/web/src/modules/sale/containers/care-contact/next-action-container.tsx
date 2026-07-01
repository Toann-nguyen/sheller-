import classNames from "classnames";
import { dataTaskActionOffline, dataTimeActionOffline } from "core-assets";
import { useProviderCareOfflineContext } from "core-modules";
import { CALL_AGAIN_TYPE, TASK_ACTION, TODO_CARE } from "core-server";
import { observer } from "mobx-react";
import moment from "moment";
import { useTranslation } from "react-i18next";
import { DatePickerAnt, IconBase, ItemChip } from "web-components";
interface IProps {
    todo?: TODO_CARE;
    setTodo: (value: TODO_CARE) => void;
    setTimeCallAgain: (value: CALL_AGAIN_TYPE) => void;
    callAgainType?: CALL_AGAIN_TYPE;
}


export const NexActionOfflineContainer = observer(({ todo, setTodo, setTimeCallAgain, callAgainType }: IProps) => {
    const { data } = useProviderCareOfflineContext();
    const [t, i18n, ready] = useTranslation('contact', { keyPrefix: 'care_offline_contact' });

    return <div className="w-full flex flex-col">
        <div className="font-medium pt-3"> {t("action_next")} </div>
        <div className='w-full flex flex-col pt-2 space-y-2'>
            <div className='w-full flex flex-wrap gap-x-3 items-center'>
                {dataTaskActionOffline.map((item, index) =>
                    <button key={index}
                        onClick={() => {
                            setTodo({
                                type: item.type,
                                title: t(item.label),
                                time: moment().add('hours', 2).format('YYYY-MM-DD HH:mm:ss'),
                            } as TODO_CARE)
                        }}
                        className={classNames('flex flex-row space-x-[2px] px-2 items-center border rounded ',
                            { "bg-blue-50 text-blue-600": item.type === todo?.type }
                        )}>
                        <IconBase icon={item.icon} size="16px" color={"currentColor"} />
                        <span className='font-normal'>{t(item.label)}</span>
                    </button>
                )}
            </div>
            {todo?.type === TASK_ACTION.OTHER &&
                <div className="w-ful mt-2">
                    <textarea className=" w-full h-[80px] px-3 py-2  focus:outline-none"
                        style={{ resize: 'none' }}
                        placeholder={t('add_task') || ""}
                        value={todo?.title}
                        onChange={(e) => {
                            setTodo({
                                ...todo,
                                title: e.target.value
                            } as TODO_CARE)
                        }}
                    ></textarea>
                </div>
            }
            <div className="w-full mt-2">
                <span className="font-normal">{t('at_time')}</span>
                <DatePickerAnt
                    format="HH:mm DD/MM/YYYY"
                    showTime={"HH:mm"}
                    value={moment(todo?.time, "YYYY-MM-DD HH:mm:ss")}
                    onChange={(value) => setTodo({ ...todo, time: moment(value).format("YYYY-MM-DD HH:mm:ss") } as TODO_CARE)}
                />
            </div>
            <div className="flex-wrap gap-x-3 flex mt-1">
                {dataTimeActionOffline.map((item, index) =>
                    <ItemChip
                        key={index}
                        label={t(item.label)}
                        checked={callAgainType === item.type}
                        onChange={() => {
                            setTodo({ ...todo, time: moment(item.time).format("YYYY-MM-DD HH:mm:ss") } as TODO_CARE)
                            setTimeCallAgain(item.type)
                        }}
                    />
                )}
            </div>
        </div>
    </div>

})