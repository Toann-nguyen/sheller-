import classNames from "classnames";
import { dataTaskActionTranslate, dataTimeActionTranslate } from "core-assets";
import { CALL_AGAIN_TYPE, TASK_ACTION, TODO_CARE } from "core-server";
import moment from "moment";
import { useTranslation } from "react-i18next";
import { DatePickerAnt, IconBase, ItemChip } from "web-components";
interface IProps {
    todo?: TODO_CARE;
    setTodo: (value: TODO_CARE) => void;
    setTimeCallAgain: (value?: CALL_AGAIN_TYPE) => void;
    callAgainType?: CALL_AGAIN_TYPE;
}

export const NextActionContact = ({ todo, setTodo, setTimeCallAgain, callAgainType }: IProps) => {
    const [t, i18n, ready] = useTranslation('contact', { keyPrefix: 'care_call_contact' });


    return (
        <div className="w-full">
            <div className="w-full mb-1">
                <span className="font-medium text-black ">{t('next_action')}</span>
            </div>

            <div className='w-full flex flex-wrap gap-x-3 items-center'>
                {dataTaskActionTranslate.map((item, index) =>
                    <button key={index}
                        onClick={() => {
                            if (item.type === todo?.type) {
                                setTodo({
                                    type: undefined,
                                    title: "",
                                    time: undefined,
                                })
                            } else {
                                setTodo({
                                    type: item.type,
                                    title: t(item.label),
                                    time: moment().add('hours', 2).format('YYYY-MM-DD HH:mm:ss'),
                                } as TODO_CARE)
                            }

                        }}
                        className={classNames('flex flex-row space-x-[2px] px-2 items-center border rounded ',
                            { "bg-blue-50 text-blue-600 border-blue-600": item.type === todo?.type }
                        )}>
                        <IconBase icon={item.icon} size="16px" color={"currentColor"} />
                        <span className='font-normal'>{t(item.label)}</span>
                    </button>
                )}
            </div>

            {todo?.type === TASK_ACTION.OTHER &&
                <div className="w-ful mt-2">
                    <textarea className="w-full h-[80px] px-3 py-2 placeholder:text-black focus:outline-none"
                        style={{ resize: 'none' }}
                        placeholder={t('add_task_placeholder') || ""}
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

            <div className="w-48 mt-2">
                <span className="font-normal">{t('at_time')}</span>
                <DatePickerAnt
                    disableDate="before"
                    format="HH:mm DD/MM/YYYY"
                    showTime={"HH:mm"}
                    value={todo?.time ? moment(todo?.time, "YYYY-MM-DD HH:mm:ss") : undefined}
                    onChange={(value) => setTodo({ ...todo, time: moment(value).format("YYYY-MM-DD HH:mm:ss") } as TODO_CARE)}
                />
            </div>
            <div className="flex-wrap gap-x-3 flex mt-1">
                {dataTimeActionTranslate.map((item, index) =>
                    <ItemChip
                        key={index}
                        label={t(item.label)}
                        checked={callAgainType === item.type}
                        onChange={() => {
                            if (item.type === callAgainType) {
                                setTimeCallAgain(undefined)
                                setTodo({ ...todo, time: undefined } as TODO_CARE)
                            } else {
                                setTodo({ ...todo, time: moment(item.time).format("YYYY-MM-DD HH:mm:ss") } as TODO_CARE)
                                setTimeCallAgain(item.type)
                            }
                        }}
                        className={classNames({ "border border-blue-600": callAgainType === item.type })}
                    />
                )}
            </div>
        </div>
    );
}
