import { ArrowButton } from 'src/ui/arrow-button';
import { Button } from 'src/ui/button';
import { RadioGroup } from 'src/ui/radio-group';
import { Select } from 'src/ui/select';
import { Separator } from 'src/ui/separator';
import { Text } from 'src/ui/text';
import { useState, useRef, useEffect } from 'react';
import { useOutsideClickClose } from '../../hooks/useOutsideClickClose';
import {
	fontFamilyOptions,
	fontSizeOptions,
	contentWidthArr,
	backgroundColors,
	fontColors,
	defaultArticleState,
	ArticleStateType,
} from 'src/constants/articleProps';

import styles from './ArticleParamsForm.module.scss';
import { clsx } from 'clsx';
import { useEnterSubmit } from './hooks/useEnterSubmit';

type ArticleParamsFormProps = {
	setTextStylesState: React.Dispatch<React.SetStateAction<ArticleStateType>>;
};

export const ArticleParamsForm = ({
	setTextStylesState,
}: ArticleParamsFormProps) => {
	const [isOpen, setIsOpen] = useState(false);
	const [selectedOptions, setSelectedOptions] = useState(defaultArticleState);
	const rootRef = useRef<HTMLDivElement>(null);

	const handleSubmit = (e?: React.FormEvent) => {
		e?.preventDefault();

		setTextStylesState(selectedOptions);
	};

	const handleReset = () => {
		setTextStylesState(defaultArticleState);
		setSelectedOptions(defaultArticleState);
	};

	const handleEscape = (event: KeyboardEvent) => {
		if (event.key === 'Escape') {
			setIsOpen(false);
		}
	};

	useOutsideClickClose({
		isOpen,
		rootRef,
		onChange: () => setIsOpen(false),
	});

	useEnterSubmit({
		onChange: () => handleSubmit(),
	});

	useEffect(() => {
		if (!isOpen) {
			return;
		}
		document.addEventListener('keydown', handleEscape);
		return () => {
			document.removeEventListener('keydown', handleEscape);
		};
	}, [isOpen]);

	return (
		<>
			<ArrowButton isOpen={isOpen} onClick={() => setIsOpen(!isOpen)} />
			<aside
				ref={rootRef}
				className={clsx(styles.container, { [styles.container_open]: isOpen })}>
				<form
					className={styles.form}
					onSubmit={handleSubmit}
					onReset={handleReset}>
					<Text weight={800} size={31} uppercase>
						Задайте параметры
					</Text>
					<Select
						options={fontFamilyOptions}
						selected={selectedOptions.fontFamilyOption}
						placeholder='Выберите шрифт'
						title='Шрифт'
						onChange={(option) =>
							setSelectedOptions((prev) => ({
								...prev,
								fontFamilyOption: option,
							}))
						}
					/>
					<RadioGroup
						name='font-size'
						options={fontSizeOptions}
						selected={selectedOptions.fontSizeOption}
						title='Размер шрифта'
						onChange={(option) =>
							setSelectedOptions((prev) => ({
								...prev,
								fontSizeOption: option,
							}))
						}
					/>
					<Select
						options={fontColors}
						selected={selectedOptions.fontColor}
						placeholder='Выберите цвет'
						title='Цвет шрифта'
						onChange={(option) =>
							setSelectedOptions((prev) => ({
								...prev,
								fontColor: option,
							}))
						}
					/>
					<Separator />
					<Select
						options={backgroundColors}
						selected={selectedOptions.backgroundColor}
						placeholder='Выберите цвет'
						title='Цвет фона'
						onChange={(option) =>
							setSelectedOptions((prev) => ({
								...prev,
								backgroundColor: option,
							}))
						}
					/>
					<Select
						options={contentWidthArr}
						selected={selectedOptions.contentWidth}
						placeholder='Выберите ширину'
						title='Ширина контента'
						onChange={(option) =>
							setSelectedOptions((prev) => ({
								...prev,
								contentWidth: option,
							}))
						}
					/>
					<div className={styles.bottomContainer}>
						<Button title='Сбросить' htmlType='reset' type='clear' />
						<Button title='Применить' htmlType='submit' type='apply' />
					</div>
				</form>
			</aside>
		</>
	);
};
