export const Example = () => {
    return <div className=" w-full">
        <div className="w-full relative">
            <img src="/images/edura.png" className="absolute top-0 left-0 transition-opacity duration-500 opacity-100 hover:opacity-0" />
            <img src="/images/edura_c.png" className="absolute top-0 left-0 transition-opacity duration-500 opacity-0 hover:opacity-100" />
        </div>
    </div>
}