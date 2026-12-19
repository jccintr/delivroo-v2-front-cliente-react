import simbolo from '../assets/brand/simbolo.png';

/**
 * Marca Delicardápio (19/12/2026) — mesmo logo da landing page e do painel da loja: símbolo (cloche com o tablet)
 * em imagem e o nome em texto na fonte Baloo 2, com "Deli" em tinta e "cardápio" no vermelho da marca.
 * Aparece só nas páginas da plataforma (início); o cardápio de cada loja usa o logo e as cores da própria loja.
 */
export function LogoMark({ className = 'h-9' }) {
  return <img src={simbolo} alt="" aria-hidden="true" className={`${className} w-auto shrink-0`} />;
}

export default function Logo({ markClassName = 'h-9', textClassName = 'text-2xl', className = '' }) {
  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <LogoMark className={markClassName} />
      <span className={`${textClassName} font-extrabold leading-none tracking-tight text-ink`} style={{ fontFamily: "'Baloo 2', var(--font-sans)" }}>
        Deli<span style={{ color: '#D90102' }}>cardápio</span>
      </span>
    </span>
  );
}
