interface IProps {
    className?: string | undefined;
    children?: React.ReactNode;
}

export function Row({ className, children }: IProps) {
    return (
        <div className={"flex flex-row " + className}>
            {children}
        </div>
    );
}