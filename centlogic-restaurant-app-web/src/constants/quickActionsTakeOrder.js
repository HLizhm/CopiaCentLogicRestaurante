import { Hamburger, UserRoundPen } from "lucide-react";

export const quickActionsTakeOrder =[
    {
        id: 1,
        title: "Pick up",
        icon: Hamburger,
        tooltipContent: "Abre un pedido para recoger",
        linkTo: "take-order/pick-up-order",
    },
    {
        id: 2,
        title: "Personalizado",
        icon: UserRoundPen,
        tooltipContent: "Abre un pedido para comer en el lugar",
        linkTo: "take-order/custom-order",
    }
    
]