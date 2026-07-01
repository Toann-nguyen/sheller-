import { mdiCalendar } from '@mdi/js';
import { Icon } from '@mdi/react';
import { DatePicker as DPAnt } from 'antd';
import dayjs from 'dayjs';
import moment from 'moment';
import { forwardRef, useImperativeHandle } from 'react';

interface IProps {
  onChange?: (e) => void;
  disabled?: boolean
  placeholder?: string
  format?: string
  classNameIcon?: string
  onBlur?: () => void
  date?: moment.Moment
}

function DatePickerWithoutForm(props: IProps, ref) {

  useImperativeHandle(ref, () => ({
    // clearInput
  }));

  return (
    <DPAnt
      open={true}
      autoFocus
      placeholder={props.placeholder}
      format={props.format}
      onChange={(time) => {
        props.onChange && props.onChange(time?.toISOString())
      }}
      onBlur={(e) => {
        props.onBlur && props.onBlur()
      }}
      value={dayjs(moment(props.date).format('YYYY-MM-DD'))}
      clearIcon={false}
      className='border-0 border-b bg-transparent border-baseGray-40 justify-start w-[120px] h-[22px] text-baseBlack-100'
      suffixIcon={<Icon path={mdiCalendar} className={`${props.classNameIcon}`} />}
    />
  )
}
export default forwardRef(DatePickerWithoutForm)