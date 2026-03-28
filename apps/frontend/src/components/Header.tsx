function Header() {
	return (
		<header className="border-b border-base-300 bg-base-100 motion-translate-y-in-[-100%] motion-opacity-in-0 motion-duration-500">
			<div className="navbar mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
				<div className="flex-1">
					<a
						className="text-lg font-semibold tracking-tight text-base-content"
						href="/"
					>
						Drivvn
					</a>
				</div>
			</div>
		</header>
	);
}

export default Header;
