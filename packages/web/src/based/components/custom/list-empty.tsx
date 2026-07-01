
interface IProps {
    icon: React.ReactNode,
    title: string,
}

export const ListEmpty = ({ icon, title }: IProps) => {
    return <div className="flex flex-col items-center justify-center w-full h-full gap-3">
        {icon}
        <span className="text-gray-500 text-lmd">{title}</span>
    </div>
}