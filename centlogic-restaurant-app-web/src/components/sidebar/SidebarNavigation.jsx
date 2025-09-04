import ItemWithTooltip from "../ItemWithTooltip"
import { sidebarItems as menu } from "../../constants/sidebarItems"
import { buttonStyles } from "../../ui/buttonStyles"
import useNavigation from "../../hooks/useNavigation";
import useHighlighted from "../../hooks/useHighlighted";

export default function SidebarNavigation({ isCollapsed }) {
    const { navigateTo } = useNavigation();
    const { highlightedId, setHighlighted } = useHighlighted();
    return (
        <ul className="space-y-4">
            {menu.map((item) => {
                const isHighlighted = highlightedId === item.id;
                return (
                    <li key={item.id}>
                        <ItemWithTooltip
                            onPress={() => {
                                setHighlighted(item.id);
                                navigateTo(item.linkTo);
                        }}
                        className={
                            buttonStyles.base +
                            (isCollapsed ?
                                buttonStyles.collapsed :
                                buttonStyles.expanded
                            ) + " " +
                            (isHighlighted ? buttonStyles.highlighted : null)
                        }
                        isIconOnly={isCollapsed}
                        key={item.id}
                        label={item.title}
                        icon={item.icon}
                        tooltipContent={item.tooltipContent}
                        placement="right"
                        linkTo={item.linkTo}
                    />
                </li>
                );
            })}
        </ul>
    )
}