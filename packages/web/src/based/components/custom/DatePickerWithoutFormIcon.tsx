import { observer } from 'mobx-react';
import moment from 'moment';
import { useEffect, useState } from 'react';
import DatePickerWithoutForm from 'src/based/components/common/date-picker-without-form';
import { Colors } from 'web-assets';
import { IconBase } from '../common';
interface IProps {
    onChange?: (e) => void;
    disabled?: boolean
    placeholder?: string
    format?: string
    classNameIcon?: string
    date?: moment.Moment
    autoFocus?: boolean;
}
export const DatePickerWithoutFormIcon = observer((props: IProps) => {
    const [isActive, setActive] = useState<boolean>(false);
    useEffect(() => {
        if (props.autoFocus) {
            setActive(true)
        }
    }, [props.autoFocus])

    // console.log('props.date', props.date)

    if (isActive)
        return (
            <div className={`flex flex-row`}>
                <DatePickerWithoutForm
                    date={props.date}
                    isActiveInput={isActive}
                    onBlur={(value) => setActive(value)}
                    onChange={(e) => {
                        props.onChange && props.onChange(e)
                        setActive(false)
                    }}
                    placeholder="Nhập ngày sinh"
                    format={props.format}
                    classNameIcon={props.classNameIcon}
                    disabled={props.disabled}
                />
            </div>
        )
    else {
        return (
            <div className={`group flex flex-row flex-none space-x-4 items-center`}>
                {props.date ?
                    <span className={'text-black'}>{moment(props.date).format(props.format)}</span>
                    :
                    <span className='text-gray-400'>{props.placeholder} {props.format}</span>
                }
                {!props.disabled &&
                    <button
                        onClick={() => setActive(true)}
                        className='group-hover:visible  group-hover:text-baseGray-60 group-focus-within:text-baseBlue-100 group-focus-within:visible invisible'>
                        <IconBase icon='edit-outline' color={Colors.gray[800]} size={"16px"} />
                    </button>
                }
            </div>
        )
    }
})
