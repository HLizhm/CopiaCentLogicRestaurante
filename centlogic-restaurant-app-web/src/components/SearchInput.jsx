import { Input } from "@heroui/react"
import { Search } from 'lucide-react'
export default function SearchInput({ className, placeholder }) {
    return (
        <div className={className}>
            <Input
                placeholder={placeholder}
                startContent={<Search className="text-[#9ED48F]" size={18} />}
                className="w-full"

            />
        </div>
    )
}