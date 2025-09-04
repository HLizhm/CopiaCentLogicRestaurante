import { Input } from "@heroui/react"
import { Search } from 'lucide-react'
export default function SearchInput({ className }) {
    return (
        <div className={className}>
            <Input
                placeholder="Buscar órdenes, mesas, productos..."
                startContent={<Search className="text-[#9ED48F]" size={18} />}
                className="w-full"
                classNames={{
                    input: "text-sm",
                    inputWrapper: "bg-white focus-within:border-[#9ED48F]"
                }}
            />
        </div>
    )
}