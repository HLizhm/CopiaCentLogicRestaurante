export default function AuthContainer({ title, subtitle, children }) {
    return (
        <>
            {title &&
                <h1 className="text-5xl font-bold text-center mb-4 text-[#5D6363]">
                    {title}
                </h1>}
            {subtitle &&
                <p className="text-2xl text-center text-[#5D6363] font-bold mb-6">
                    {subtitle}
                </p>}
            {children}
        </>
    );
}
