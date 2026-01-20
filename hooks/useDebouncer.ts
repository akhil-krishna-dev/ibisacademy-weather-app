import { useEffect, useState } from "react";

const useDebouncer = (query: string, delay: number) => {
	const [value, setValue] = useState("");
	useEffect(() => {
		const debouncer = setTimeout(() => {
			setValue(query);
		}, delay);

		return () => {
			clearTimeout(debouncer);
		};
	}, [query, delay]);
	return value;
};

export default useDebouncer;
