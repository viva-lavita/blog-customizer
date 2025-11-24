import { useEffect } from 'react';

type UseEnterSubmit = {
	onChange?: () => void;
};

export const useEnterSubmit = ({ onChange }: UseEnterSubmit) => {
	useEffect(() => {
		const handleEnterKeyDown = (event: KeyboardEvent) => {
			if (event.key === 'Enter') {
				onChange?.();
			}
		};
		document.addEventListener('keydown', handleEnterKeyDown);
		return () => {
			document.removeEventListener('keydown', handleEnterKeyDown);
		};
	}, [onChange]);
};
