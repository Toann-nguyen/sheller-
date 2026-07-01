interface IProps {
    className?: string | undefined;
    children?: React.ReactNode;
}

export function Stack({ className, children }: IProps) {
    return (
        <div className={"flex-col " + className}>
            {children}
        </div>
    );
}