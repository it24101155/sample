import { useState } from 'react';
import { createItem } from '../api';

export default function ItemForm({ onItemAdded }) {
	const [name, setName] = useState('');
	const [description, setDescription] = useState('');
	const [price, setPrice] = useState('');

	const handleSubmit = async (event) => {
		event.preventDefault();
		await createItem({ name, description, price: Number(price) });
		setName('');
		setDescription('');
		setPrice('');
		onItemAdded();
	};

	return (
		<form onSubmit={handleSubmit} style={{ marginBottom: '2rem' }}>
			<h2>Add New Item</h2>
			<div>
				<input
					placeholder="Item name"
					value={name}
					onChange={(event) => setName(event.target.value)}
					required
				/>
			</div>
			<div>
				<input
					placeholder="Description"
					value={description}
					onChange={(event) => setDescription(event.target.value)}
					required
				/>
			</div>
			<div>
				<input
					placeholder="Price (e.g. 29.99)"
					type="number"
					value={price}
					onChange={(event) => setPrice(event.target.value)}
					required
				/>
			</div>
			<button type="submit">Add Item</button>
		</form>
	);
}
