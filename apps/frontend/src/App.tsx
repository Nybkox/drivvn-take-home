import Game from "./components/Game";
import Header from "./components/Header";

function App() {
	return (
		<div
			data-theme="corporate"
			className="min-h-screen bg-base-200/50 text-base-content"
		>
			<Header />
			<Game />
		</div>
	);
}

export default App;
