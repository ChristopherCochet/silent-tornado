"use client";

import Box from "@mui/material/Box";
import Tab from "@mui/material/Tab";
import MuiTabs from "@mui/material/Tabs";
import { ReactNode, useState } from "react";
import TabPanel from "./TabPanel";

function a11yProps(index: number) {
	return {
		id: `tab-${index}`,
		"aria-controls": `tabpanel-${index}`,
	};
}

type Tab = {
	label: string;
	children?: ReactNode;
};

interface TabsProps {
	tabs: Tab[];
}

export default function Tabs(props: TabsProps) {
	const { tabs } = props;

	const [value, setValue] = useState(0);

	const handleChange = (event: React.SyntheticEvent, newValue: number) => {
		setValue(newValue);
	};

	return (
		<Box sx={{ width: "100%", justifySelf: "center" }}>
			<MuiTabs
				value={value}
				onChange={handleChange}
				aria-label="Score tier texts"
				centered
			>
				{tabs.map((tab, index) => (
					<Tab key={index} label={tab.label} {...a11yProps(index)} />
				))}
			</MuiTabs>
			{tabs.map((tab, index) => (
				<TabPanel key={index} value={value} index={index}>
					{tab?.children}
				</TabPanel>
			))}
		</Box>
	);
}
