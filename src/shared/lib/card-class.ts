// Estilos de la tarjeta, compartidos por Card (servidor) y SpotlightCard (cliente).
// Es una constante, sin imports: así el componente de cliente no arrastra `cn()` ni `tailwind-merge`.
export const CARD_CLASS = "border-border bg-surface rounded-xl border p-6";
