import SearchInput from "../SearchInput";
import NavbarBrand from "./NavbarBrand";
import NavbarActions from "./NavbarActions";

export default function Navbar({ collapsed, onToggleSidebar }) {
    return (
        <header className="bg-[#9ED48F] border-b border-[#9ED48F] shadow-sm sticky top-0 z-40">
            <div className="px-6 py-4">
                <div className="flex items-center justify-between">
                    <NavbarBrand
                        className="flex items-center space-x-6"
                        collapsed={collapsed}
                        onToggle={onToggleSidebar}
                    />
                    <NavbarActions
                        className={"flex items-center space-x-4"} />
                </div>
                {/* Mobile search bar */}
                <SearchInput
                    className="md:hidden mt-4" />
            </div>
        </header>
    );
}
