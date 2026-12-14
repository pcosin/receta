export default function Header() {
    return (
        <header className="header">
            <div className="container header__inner">
                <div className="header__logo" aria-hidden="true">
                    {/* Gorro de chef */}
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M6 13.87A4 4 0 0 1 7.41 6a5.11 5.11 0 0 1 1.05-1.54 5 5 0 0 1 7.08 0A5.11 5.11 0 0 1 16.59 6 4 4 0 0 1 18 13.87V21H6Z" />
                        <line x1="6" y1="17" x2="18" y2="17" />
                    </svg>
                </div>
                <div>
                    <h1 className="header__title">Chef Claude</h1>
                    <p className="header__tagline">Recetas con lo que tenés en la heladera</p>
                </div>
            </div>
        </header>
    )
}
