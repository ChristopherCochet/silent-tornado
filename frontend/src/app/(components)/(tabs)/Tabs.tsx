"use client";

import Tab from "@mui/material/Tab";
import MuiTabs, { TabsProps as MUITabsProps } from "@mui/material/Tabs";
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

interface TabsProps extends MUITabsProps {
  tabs: Tab[];
}

export default function Tabs(props: TabsProps) {
  const { tabs, ...rest } = props;

  const [value, setValue] = useState(0);

  const handleChange = (event: React.SyntheticEvent, newValue: number) => {
    setValue(newValue);
  };

  return (
    <>
      <MuiTabs value={value} onChange={handleChange} centered {...rest}>
        {tabs.map((tab, index) => (
          <Tab key={`tab-${index}`} label={tab.label} {...a11yProps(index)} />
        ))}
      </MuiTabs>
      {tabs.map((tab, index) => (
        <TabPanel
          key={`panel-${index}`}
          value={value}
          index={index}
          width={"100%"}
        >
          {tab?.children}
        </TabPanel>
      ))}
    </>
  );
}
