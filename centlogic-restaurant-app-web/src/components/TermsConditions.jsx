import { Link } from "react-router-dom";

export default function TermsConditions({ className, linkTo }) {
    return (
        <div className="mt-4 flex flex-col items-center justify-center">
            <p className={className}>
                Al ingresar, aceptas nuestros {" "}
                <Link
                    to={linkTo}
                    className="font-semibold text-[#5D6363] hover:underline">
                    Términos y Condiciones
                </Link>.
            </p>
            <strong
                className="text-center text-xl text-gray-500 mt-2">
                <Link to="#" className="hover:underline">
                    CentLogic Restaurant
                </Link>
            </strong>
        </div>
    );
}