import { useCallback, useMemo, useState } from 'react';

interface IProps {
    control: any;
    name: string;
    errorFocus?: number;
    render: any;
}
export function Controller({control, name, render,errorFocus}: IProps) {
    const [currentValue, setCurrentValue] = useState(undefined);
    const { ref, onChange, onBlur } = control(name, errorFocus);
    const onChange2 = useCallback((e) => {
        let new_value = onChange(e);
        setCurrentValue(new_value);
    }, [onChange, currentValue, setCurrentValue])
    useMemo(() => {
        ref.current = {
            tagName: 'CUSTOM',
            set value(v: any){
                setCurrentValue(v);
            },
            get value() {
                return currentValue;
            }
        }
    }, [control, name, render]);
    return render({field: { onChange: onChange2, onBlur, value: currentValue }});
}