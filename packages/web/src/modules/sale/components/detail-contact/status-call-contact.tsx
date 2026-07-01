import classNames from "classnames";
import { CALL_CANCELED_REASON, CONFIRM_RESULT_TYPE } from "core-server";
import { useTranslation } from "react-i18next";
import { IconBase, RadioGroup } from "web-components";
interface IProps {
    title?: string;
    setConfirmType: (value: CONFIRM_RESULT_TYPE) => void;
    confirmType?: CONFIRM_RESULT_TYPE;
    data: any;
    cancelType?: CALL_CANCELED_REASON;
    onSelectCancelType: (value: CALL_CANCELED_REASON) => void;
}
export const StatusCallContact = ({ title, setConfirmType, confirmType, data, cancelType, onSelectCancelType }: IProps) => {
    const [t, i18n, ready] = useTranslation('contact', { keyPrefix: 'care_call_contact' });

    const dataReject = [
        {
            value: CALL_CANCELED_REASON.NOT_PICK_UP_PHONE,
            label: t("not_accept")
        },
        {
            value: CALL_CANCELED_REASON.PRESS_WRONG_NUMBER,
            label: t("wrong_number")
        }

    ]

    return (
        <div className="w-full">
            <div className="w-ful pt-3 mb-1">
                <span className="font-medium text-black">{title}: </span>
            </div>
            <div className='w-full flex flex-wrap gap-x-3 space-b-1 items-center'>
                {data.map((item, index) =>
                    <button key={index}
                        onClick={() => { setConfirmType(item.type as CONFIRM_RESULT_TYPE) }}
                        className={classNames('flex flex-row space-x-[2px] hover:border-blue-600 px-2 items-center border rounded bg-white',
                            { "bg-blue-50 text-blue-600 border-blue-600": item.type === confirmType }
                        )}>
                        <IconBase icon={item.icon} size={"12px"} color="currentColor" />
                        <span className='font-normal'>{t(item.label)}</span>
                    </button>
                )}
            </div>
            {confirmType === CONFIRM_RESULT_TYPE.CALL_CANCELED &&
                <div style={{ flexDirection: 'row', alignItems: 'center' }}>
                    <span>{t("reason")}: </span>
                    <RadioGroup
                        data={dataReject}
                        value={cancelType}
                        onChange={onSelectCancelType} />
                </div>
            }
        </div >
    );
}