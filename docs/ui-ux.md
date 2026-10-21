# UI/UX Specification

Tokens: navy `#101D33`, slate `#263954`, red `#D04A4A`, canvas `#F7F9FC`, cyan `#2F8D9A`. Status always includes text. System Chinese fonts precede Inter fallback. The shell uses semantic header/main/footer, skip link, visible `:focus-visible`, and touch targets of at least 44 px.

Desktop uses a bounded content area and adaptable card grids; under 760 px navigation wraps, cards become one column, and the workbench stacks video above annotations. No fixed pixel content width is allowed. The mock video area uses an explanatory placeholder, not a fake generated frame.

Required states: demo, empty, disabled upload, selected marker, pending source verification, and no-AI disclosure. Loading/error components are represented as reusable status panels for later repository integration.
