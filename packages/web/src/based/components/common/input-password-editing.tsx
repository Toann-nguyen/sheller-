import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from 'react';
import { Colors } from 'web-assets';
import { IconBase } from './icon-base';

interface IProps {
    className?: string | undefined;
    onChange?: (value?: string) => void;
    placeholder?: string;
    value?: string;
    autoFocus?: boolean;
    onBlur?: (value?: string) => void;
    isLink?: boolean;
}

export const InputPasswordEditing = forwardRef(
    ({ isLink, autoFocus, placeholder, onBlur, className, value, onChange }: IProps, ref) => {
        const [str, setStr] = useState<string>();
        const [hideStr, setHideStr] = useState<string>();
        const [isActive, setActive] = useState<boolean>(false);
        const inputRef = useRef<HTMLInputElement>(null);
        const onBlurChange = (e) => {
            if (onChange) onChange(e.target.value);
            if (onBlur) onBlur(e.target.value);
            if (e.target.value != '') setActive(false);
            if (e.target.value == '') setActive(true);
        };

        const onChangeText = (value) => {
            if (onChange) onChange(value);
            setStr(value);
            let hidePassword: string = '';
            for (let i = 0; i < value?.length!; i++) {
                hidePassword += '*';
            }
            setHideStr(hidePassword);
            setActive(true);
        };

        const clearInput = () => {
            setStr('');
            if (onChange) onChange('');
        };

        useImperativeHandle(ref, () => ({
            clearInput
        }));

        useEffect(() => {
            if (autoFocus) {
                setActive(true);
                setTimeout(() => {
                    inputRef.current?.focus();
                });
            }
        }, [autoFocus]);

        useEffect(() => {
            if (value) setStr(value);
            else setStr('');
        }, [value]);
        if (isActive)
            return (
                <div className={`group w-full flex flex-row border-b-[1px] border-gray-100`}>
                    <input
                        type='password'
                        ref={inputRef}
                        value={str}
                        placeholder={placeholder}
                        onBlur={onBlurChange}
                        onChange={(e) => {
                            onChangeText(e.target.value);
                        }}
                        autoComplete="off"
                        className={
                            `focus:outline-none bg-transparent focus:ring-2 
                    focus:ring-transparent 
                    w-full  hover:none ` + className
                        }
                    />
                </div>
            );
        else {
            return (
                <div className={`group2 flex flex-row items-center space-x-2 text-left text-md`}>
                    <span className={'items-end' + className}>{hideStr}</span>
                    <button
                        onClick={() => {
                            setActive(true);
                            setTimeout(() => {
                                inputRef.current?.focus();
                            }, 200);
                        }}
                        className='group2-hover:visible group2-hover:text-baseGray-60 
                    group2-focus-within:visible invisible '
                    >
                        <IconBase icon='edit-outline' color={Colors.gray[800]} size={'16px'} />
                    </button>
                </div>
            );
        }
    }
);
