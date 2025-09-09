export default function EmptyState({ icon: Icon, description, title, textColor }) {
    return (
        <div className="text-center py-6">
            <div className="mb-3 flex justify-center">
                <div className="p-3 bg-gray-100 rounded-full">
                    {Icon && <Icon size={24} className="text-[#5D6363]/60" />}
                </div>
            </div>
            <p className={`font-semibold text-sm mb-1 ${textColor}`}>
                {title}
            </p>
            <p className={`text-${textColor}/70 text-xs`}>
                {description}
            </p>
        </div>
    )
}