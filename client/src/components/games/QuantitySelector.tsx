import styles from "./QuantitySelector.module.css";

export interface QuantitySelectorProps {
	value: number;
	min?: number;
	max?: number;
	onChange: (value: number) => void;
	label?: string;
}

/**
 * +/- quantity control for cart and game detail pages.
 */
export default function QuantitySelector({
	value,
	min = 1,
	max = 99,
	onChange,
	label = "Quantity",
}: QuantitySelectorProps) {
	const decrease = () => onChange(Math.max(min, value - 1));
	const increase = () => onChange(Math.min(max, value + 1));

	const handleInput = (raw: string) => {
		const parsed = Number.parseInt(raw, 10);
		if (Number.isNaN(parsed)) return;
		onChange(Math.max(min, Math.min(max, parsed)));
	};

	return (
		<div className={styles.wrapper}>
			<span className={styles.label} id="quantity-label">
				{label}
			</span>
			<div className={styles.controls} role="group" aria-labelledby="quantity-label">
				<button
					type="button"
					className={styles.decrease}
					onClick={decrease}
					aria-label="Decrease quantity"
				>
					−
				</button>
				<input
					type="number"
					min={min}
					max={max}
					value={value}
					onChange={(e) => handleInput(e.target.value)}
					aria-label={label}
				/>
				<button
					type="button"
					className={styles.increase}
					onClick={increase}
					aria-label="Increase quantity"
				>
					+
				</button>
			</div>
		</div>
	);
}
