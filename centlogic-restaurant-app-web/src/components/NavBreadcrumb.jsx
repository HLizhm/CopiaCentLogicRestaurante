import { BreadcrumbItem, Breadcrumbs } from "@heroui/react";

export default function NavBreadcrumb({ path, className }) {
    return (
        <Breadcrumbs
            classNames={{
                list: "bg-[#5D6363] shadow-md",
            }}
            itemClasses={{
                item: "text-[#9ED48F] data-[current=true]:text-white",
                separator: "text-white/40",
            }}
            className={className}
            radius="md"
            variant="solid">
            {path.map((item, index) => (
                <BreadcrumbItem key={index} isCurrent={index === path.length - 1}>
                    {item}
                </BreadcrumbItem>
            ))}
        </Breadcrumbs>
    )
}