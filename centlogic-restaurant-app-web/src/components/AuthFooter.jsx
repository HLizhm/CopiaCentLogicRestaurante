import { Link } from "react-router-dom"
export default function AuthFooter({ text, linkText, linkTo }) {
    return (
        <p className="text-start text-sm text-[#5D6363]">
            {text}{" "}
            <Link
                to={linkTo}
                className="font-semibold text-[#5D6363] hover:underline"
            >
                {linkText}
            </Link>
        </p>
    )
}