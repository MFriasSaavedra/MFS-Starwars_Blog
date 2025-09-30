import { CardList } from "../components/CardList";

export const Home = () => {
	return (
		<div className="container mt-5">
			<CardList title="Personajes" apiEndpoint="https://www.swapi.tech/api/people" />
			<CardList title="Planetas" apiEndpoint="https://www.swapi.tech/api/planets" />
			<CardList title="Vehiculos" apiEndpoint="https://www.swapi.tech/api/vehicles/" />

		</div>
	);
};