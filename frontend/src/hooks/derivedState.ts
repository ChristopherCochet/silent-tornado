"use client";
import { useEffect, useMemo, useState } from "react";

function useDerivedStateValue<TInitialValue, TDependency>(
	initialValue: TInitialValue,
	dependency: TDependency
): [TInitialValue, React.Dispatch<React.SetStateAction<TInitialValue>>] {
	const derivedValue = useMemo(() => {
		return initialValue;
	}, [dependency]);

	const [stateValue, setStateValue] = useState<TInitialValue>(derivedValue);

	useEffect(() => {
		setStateValue(derivedValue);
	}, [derivedValue]);

	return [stateValue, setStateValue];
}

export default useDerivedStateValue;
