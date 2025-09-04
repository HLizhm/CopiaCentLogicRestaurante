export default function EmptyState({icon: Icon, description, title }) {
    return (
        <div className="text-center py-6">
            <div className="mb-3 flex justify-center">
                <div className="p-3 bg-gray-100 rounded-full">
                    {Icon && <Icon size={24} className="text-[#5D6363]/60" />}
                </div>
            </div>
            <p className="text-[#5D6363] font-semibold text-sm mb-1">
                {title}
            </p>
            <p className="text-[#5D6363]/70 text-xs">
                {description}
            </p>
        </div>
    )
}