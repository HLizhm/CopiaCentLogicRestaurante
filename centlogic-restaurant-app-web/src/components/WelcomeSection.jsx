export default function WelcomeSection() {
    return (
        <section className="flex-col w-1/2 relative hidden lg:flex justify-center overflow-hidden">
            <img
                className="w-full h-full object-cover"
                alt="Comida Deliciosa"
                src="/src/assets/imgs/placeholder.svg"
            />
            <p className="absolute bottom-9 text-start text-[#5D6363] m-8 p-4 text-6xl font-bold">
                ¡Dale sabor a tu día!
            </p>
        </section>
    )
}