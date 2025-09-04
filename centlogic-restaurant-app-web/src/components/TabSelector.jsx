import { Tabs } from "@heroui/react";
import { Tab } from "@heroui/react";

export default function TabSelector({tabs}) {
    return (
        <Tabs>
            {tabs.map((tab) => (
                <Tab key={tab.id} href={tab.linkTo} title={tab.title}/>
            ))}
        </Tabs>
    )
}