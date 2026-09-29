import { useTheme } from "@/hooks/useTheme";
import { CiSun } from "react-icons/ci";
import { IoMoonOutline } from "react-icons/io5";

export default function ThemeToggle() {
    const { darkMode, setDarkMode } = useTheme()   

    return (
        <>
            <div
                className="relative flex h-8 w-16 cursor-pointer items-center rounded-full bg-surface-2 p-1 ring-1 ring-border"
                onClick={() => setDarkMode(!darkMode)}>
                <IoMoonOutline size={18} className="cursor-pointer text-foreground" />
                <div className="absolute h-6 w-6 rounded-full bg-accent shadow-md transform transition-transform duration-300"
                    style={darkMode ? { left: "2px" } : { right: "2px" }}
                ></div>
                <CiSun size={25} className="ml-auto cursor-pointer text-accent" />
            </div>
        </>
    )
}
