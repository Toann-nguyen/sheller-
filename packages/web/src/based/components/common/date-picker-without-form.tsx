import { mdiCalendar } from '@mdi/js';
import { Icon } from '@mdi/react';
import { DatePicker as DPAnt } from 'antd';
import dayjs from 'dayjs';
import moment from 'moment';
import { forwardRef, useEffect, useImperativeHandle, useState } from 'react';

interface IProps {
  onChange?: (e) => void;
  disabled?: boolean
  placeholder?: string
  format?: string
  classNameIcon?: string
  onBlur?: (value: boolean) => void
  date?: moment.Moment
  isActiveInput?: boolean
}

function DatePickerWithoutForm(props: IProps, ref) {
  const [isActive, setActive] = useState<boolean>(false);
  useImperativeHandle(ref, () => ({
    // clearInput
  }));

  useEffect(() => {
    props.isActiveInput && setActive(props.isActiveInput)
  }, [props.isActiveInput])


  return (
    <DPAnt
      open={isActive}
      onOpenChange={(e) => {
        setActive(e)
        props.onBlur && props.onBlur(e)
      }
      }
      placeholder={props.placeholder}
      format={props.format}
      onChange={(time) => {
        props.onChange && props.onChange(time?.toISOString())
      }}
      onBlur={(e) => {
        // props.onBlur && props.onBlur()
      }}
      value={dayjs(moment(props.date).format('YYYY-MM-DD'))}
      clearIcon={false}
      className='border-0 border-b bg-transparent border-baseGray-40 justify-start w-[120px] h-[22px] text-baseBlack-100'
      suffixIcon={<Icon path={mdiCalendar} className={`${props.classNameIcon}`} />}
    />
  )
}
export default forwardRef(DatePickerWithoutForm)