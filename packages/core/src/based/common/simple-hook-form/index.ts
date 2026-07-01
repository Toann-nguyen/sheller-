import { runInAction } from "mobx";
import { useMemo, useRef, useState } from "react";

type TErrors<T> = {
    [P in keyof T]?: { message: string, errorFocus?: boolean };
};
interface IInputBehaviour {
    getValue(event): any;
    setValue(element, v);
}

const CustomControllerBehaviour: IInputBehaviour = {
    getValue(event: any) {
        if (event && !!event.target) {
            if (event.target.type === 'checkbox') {
                return event.target.checked;
            } else {
                return event.target.value;
            }
        }
        return event;
    },
    setValue(element: any, v: any) {
        if (element)
            element.value = v;
    }
}

const GenericBehavior: IInputBehaviour = {
    getValue(event: any) {
        return event.target.value;
    },
    setValue(element: any, v: any) {
        if (v !== undefined && v !== null)
            element.value = v;
    }
}

class FormField {
    behaviour?: IInputBehaviour;

    _current?: any;
    set current(e: any) {
        useRef
        this._current = e;
        if (!this._current)
            return;
        this.setBehaviourIfNeed();
        this.behaviour?.setValue(this._current, this.getRecursiveContainer(this.name));
    }

    constructor(public name: string, public container: any, private onBlurCallback: (string) => void, public errorFocusIndex?: number) {

    }

    getRecursiveContainer(name: string) {
        let value = this.container;
        name.split('.').map((part) => {
            value = value ? value[part] : undefined;
        });
        return value;
    }

    setRecursiveContainer(name: string, value: any) {
        let container = this.container;
        let parts = name.split('.');
        for (let i = 0; i < parts.length - 1; i++) {
            if (!container[parts[i]])
                container[parts[i]] = {};
            container = container[parts[i]];
        }

        if (container)
            container[parts[parts.length - 1]] = value;
    }

    refresh(new_container?: any) {
        if (new_container)
            this.container = new_container;
        this.setBehaviourIfNeed();
        this.behaviour?.setValue(this._current, this.getRecursiveContainer(this.name));
    }

    setValue = (value: any) => {
        this.setBehaviourIfNeed();
        runInAction(() => {
            this.setRecursiveContainer(this.name, value);
        });
        this.behaviour?.setValue(this._current, value);
    }

    onChange = (e) => {
        this.setBehaviourIfNeed();
        const new_value = this.behaviour?.getValue(e);
        runInAction(() => {
            this.setRecursiveContainer(this.name, new_value);
        })
        return new_value;
    }

    onBlur = (e) => {
        this.setBehaviourIfNeed();
        this.onBlurCallback(this.name);
    }

    private setBehaviourIfNeed() {
        if (this._current && !this.behaviour) {
            switch ((this._current as any).tagName) {
                case 'INPUT':
                    this.behaviour = GenericBehavior;
                    break;
                case 'CUSTOM':
                    this.behaviour = CustomControllerBehaviour;
                    break;
                default:
                    this.behaviour = GenericBehavior;
            }
        }
    }
}

let seed = 0;

interface UseFormOptions<T> {
    defaultData?: T,
    resolver?: any,
    validateOnBlur?: boolean,
    onDataStatus?: (validated: boolean) => void
}

class FormState<T> {
    id = seed++;
    fields: Map<string, FormField> = new Map();
    container: any = {};
    formState: { errors: TErrors<T>, isSubmitting: boolean } = {
        errors: {},
        isSubmitting: false
    }
    submitCallback?: (value: T) => Promise<any>;

    constructor(private setErrors?: any, private opts?: UseFormOptions<T>) {
        if (opts?.defaultData)
            this.container = opts?.defaultData;

        //check now
        (async () => {
            if (this.opts?.validateOnBlur && this.opts?.resolver) {
                let res = await this.opts.resolver(this.container, {}, {});
                if (this.opts?.onDataStatus)
                    this.opts.onDataStatus(Object.keys(res.errors).length === 0);
            }
        })();
    }

    onBlur = async (field: string) => {
        if (this.opts?.validateOnBlur && this.opts?.resolver) {
            let res = await this.opts.resolver(this.container, {}, {});
            if (!!res.errors[field]) {
                this.formState.errors = this.formState.errors || {};
                this.formState.errors[field] = res.errors[field];
            } else {
                delete this.formState.errors[field];
            }
            if (this.opts?.onDataStatus)
                this.opts.onDataStatus(Object.keys(res.errors).length === 0);
            this.setErrors(new Date().getTime());
        }
    }

    control = (field_name: string, errorFocusIndex?: number) => {
        let field = this.fields.get(field_name);
        if (!field) {
            field = new FormField(field_name, this.container, this.onBlur, errorFocusIndex);
            this.fields.set(field_name, field);
        }
        return {
            name: field_name,
            onBlur: field.onBlur,
            onChange: field.onChange,
            ref: field,

        }
    }

    register = (field_name: string) => {
        let field = this.fields.get(field_name);
        if (!field) {
            field = new FormField(field_name, this.container, this.onBlur);
            this.fields.set(field_name, field);
        }
        return {
            name: field_name,
            onBlur: field.onBlur,
            onChange: field.onChange,
            ref: field,
        }
    }

    reset = (data: any) => {
        this.container = data;
        this.fields.forEach((value) => {
            value.refresh(this.container);
        })
    }

    check = async (): Promise<boolean> => {
        this.formState.errors = {}
        if (this.opts?.resolver) {
            let res = await this.opts.resolver(this.container, {}, {});
            if (Object.keys(res.errors).length > 0) {
                let minErrorField: FormField | undefined = undefined;
                Object.keys(res.errors).map((item) => {
                    let currenIndex = this.fields.get(item)?.errorFocusIndex;
                    if (currenIndex !== undefined && (minErrorField === undefined || currenIndex < minErrorField.errorFocusIndex!))
                        minErrorField = this.fields.get(item);
                })
                // console.log("minErrorField",minErrorField)
                Object.keys(res.errors).forEach(item => {
                    // console.log(item)
                    if (minErrorField && minErrorField.name === item) {
                        res.errors[item].errorFocus = true;
                    } else {
                        res.errors[item].errorFocus = false;
                    }
                });
                // console.log(this,res.errors)

                this.formState.errors = res.errors;

                this.setErrors(new Date().getTime());
                return false;
            }
        }
        return true;
    }

    clearError = async (): Promise<boolean> => {
        this.formState.errors = {};
        this.setErrors(new Date().getTime());
        return true;
    }

    handleSubmitInternal = async (e?: any) => {
        e?.preventDefault();
        let passed: boolean = await this.check();
        if (!passed) return false

        if (this.submitCallback) {
            this.formState.isSubmitting = true;
            this.setErrors(new Date().getTime());
            await this.submitCallback(this.container);
            this.formState.isSubmitting = false;
            this.setErrors(new Date().getTime());
        }
        return false;
    }

    handleSubmit = (submitCallback?: (value: T) => any) => {
        this.submitCallback = submitCallback;
        return this.handleSubmitInternal;
    }
}

export function useForm<T = any>(opts?: UseFormOptions<T>) {
    const [errors, setErrors] = useState<TErrors<T>>();
    const form = useMemo(() => {
        return new FormState<T>(setErrors, opts)
    }, []);

    useMemo(() => {
        if (opts?.defaultData) {
            form.reset(opts.defaultData);
        }
    }, [opts?.defaultData]);

    return form;
}

export * from './Controller';

