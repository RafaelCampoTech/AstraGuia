import { useRef, useState } from 'react'

const wrap = 'mx-auto max-w-[1280px] px-6 lg:px-14'
const primary = 'inline-flex min-h-12 items-center justify-center gap-4 rounded-md bg-navy px-5 py-2 text-sm font-semibold text-white hover:bg-[#304462]'
const outline = 'inline-flex min-h-12 items-center justify-center gap-3 rounded-md border border-sand px-5 py-2 text-sm font-semibold hover:bg-sand/35'
const nav = [['Cómo funciona','como'],['Tu guía personal','guia'],['Qué aprenderás','aprende'],['FAQ','faq']]
const lessons = [['☉','Planetas','Comprende sus simbolismos.'],['⌂','Casas','Descubre las áreas de vida que representan.'],['△','Aspectos','Entiende cómo interactúan los planetas.'],['☍','Tránsitos','Explora los movimientos actuales y su relación con tu carta.']]
const events = [
  ['♀','Venus en tránsito','14 de junio','Venus natal · Casa VII','Un momento para explorar cómo se manifiestan tus vínculos, valores y formas de relacionarte.'],
  ['☿','Mercurio en tránsito','19 de junio','Mercurio natal · Casa III','Una invitación a observar cómo expresas tus ideas y cómo escuchas a los demás.'],
  ['♂','Marte en tránsito','24 de junio','Sol natal · Casa I','Una oportunidad para reflexionar sobre cómo tomas la iniciativa.'],
]
const faq = [
  ['¿Qué necesito para calcular mi carta natal?','Tu fecha, hora y lugar de nacimiento. La hora ayuda a situar el ascendente y las casas astrológicas.'],
  ['¿Necesito conocimientos previos de astrología?','No. Las guías explican los conceptos a medida que aparecen, aunque ya conozcas tu carta.'],
  ['¿Cómo se personalizan mis guías?','Relacionamos los movimientos del cielo con los planetas, casas y aspectos de tu carta natal.'],
  ['¿Con qué frecuencia recibiré nuevas guías?','El ritmo depende de los tránsitos relevantes para tu carta, no de un calendario fijo.'],
  ['¿Qué diferencia a AstraGuia de un horóscopo tradicional?','No se basa solo en tu signo solar: toma en cuenta la configuración de tu carta natal.'],
  ['¿Puedo cancelar mi suscripción?','Sí. El plan está pensado como una suscripción mensual que puedes cancelar cuando quieras.'],
]

function Chart({ className = '', accent = false }: {className?: string; accent?: boolean}) {
  const point = (r: number, i: number) => [260 + r*Math.cos(i*Math.PI/6),260 + r*Math.sin(i*Math.PI/6)]
  return <svg viewBox="0 0 520 520" className={className} aria-hidden="true">
    <g fill="none" stroke="#a88b61" opacity=".68">
      {[112,151,167,181,205,224,246].map((r,i)=><circle key={r} cx="260" cy="260" r={r} strokeWidth={i===4?1.3:.7} strokeDasharray={i===6?'2 7':undefined}/>)}
      {Array.from({length:120},(_,i)=>{const a=point(i%5===0?214:218,i/10),b=point(224,i/10);return <line key={i} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} strokeWidth=".7"/>})}
      {Array.from({length:12},(_,i)=>{const a=point(112,i),b=point(205,i);return <line key={i} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]}/>})}
    </g>
    <g fill="none" stroke={accent?'#a88b61':'#344762'} strokeWidth="1.2" opacity=".72">
      {[[.35,4.1,7.4,.35],[2.2,6.35,9.7,2.2],[.35,6.35,4.1,9.7,7.4,2.2]].map((set,i)=><polyline key={i} points={set.map(x=>point(151,x).join(',')).join(' ')}/>)}
    </g>
    <g fill={accent?'#f4f0e8':'#18243a'} textAnchor="middle" dominantBaseline="central" fontSize="21">
      {'♈♉♊♋♌♍♎♏♐♑♒♓'.split('').map((s,i)=>{const [x,y]=point(193,i+.5);return <text key={s} x={x} y={y}>{s}</text>})}
    </g>
    <g fill="#a88b61">{[.35,2.2,4.1,6.35,7.4,9.7].map(i=>{const [x,y]=point(151,i);return <circle key={i} cx={x} cy={y} r="4"/>})}</g>
  </svg>
}

function Heading({tag,title,copy}: {tag:string;title:string;copy?:string}) {
  return <div className="mx-auto mb-10 max-w-3xl text-center lg:mb-14"><p className="mb-4 text-sm font-bold tracking-[.16em] text-earth uppercase">{tag}</p><h2 className="font-serif text-4xl leading-[1.12] tracking-tight md:text-5xl">{title}</h2>{copy&&<p className="mx-auto mt-5 max-w-xl leading-relaxed text-[#504a42]">{copy}</p>}</div>
}

export default function App() {
  const [menu,setMenu]=useState(false)
  const [selected,setSelected]=useState(0)
  const [panel,setPanel]=useState('Vista general')
  const [modal,setModal]=useState('')
  const dialog=useRef<HTMLDialogElement>(null)
  const show=(title:string)=>{setModal(title);dialog.current?.showModal()}
  const event=events[selected]
  return <>
    <header className="relative z-10 border-b border-sand/75">
      <div className={`${wrap} flex min-h-[76px] items-center justify-between gap-3`}>
        <a href="#" className="inline-flex min-h-11 items-center gap-2 font-serif text-2xl font-semibold"><span className="text-gold" aria-hidden="true">✧</span>AstraGuia</a>
        <nav aria-label="Navegación principal" className="hidden items-center gap-8 lg:flex">{nav.map(([label,id])=><a key={id} className="inline-flex min-h-11 items-center text-sm font-medium hover:underline" href={`#${id}`}>{label}</a>)}</nav>
        <div className="flex items-center gap-1"><a className={`${primary} max-sm:px-2 max-sm:text-sm`} href="#como">Descubre tu carta natal</a><button className="min-h-11 min-w-11 lg:hidden" aria-label={menu?'Cerrar menú':'Abrir menú'} aria-expanded={menu} aria-controls="menu-movil" onClick={()=>setMenu(!menu)}>{menu?'×':'☰'}</button></div>
      </div>
      {menu&&<nav id="menu-movil" aria-label="Navegación móvil" className={`${wrap} absolute w-full border-b border-sand bg-ivory py-3 lg:hidden`}>{nav.map(([label,id])=><a key={id} onClick={()=>setMenu(false)} className="flex min-h-11 items-center" href={`#${id}`}>{label}</a>)}</nav>}
    </header>
    <main>
      <section className="overflow-hidden border-b border-sand bg-[radial-gradient(ellipse_at_77%_52%,#e8dfcf_0%,#f4f0e8_56%)]">
        <div className={`${wrap} grid items-center gap-7 py-13 lg:min-h-[650px] lg:grid-cols-[1fr_1.05fr] lg:py-14`}>
          <div>
            <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-sand px-3 py-1.5 text-sm font-bold tracking-[.11em] text-earth uppercase"><span aria-hidden="true">✧</span> Astrología personal</p>
            <h1 className="max-w-[620px] font-serif text-[clamp(2.65rem,5.1vw,4.7rem)] leading-[1.06] tracking-[-.045em]">El cielo se mueve.<br/><em className="font-normal text-earth">Descubre qué significa para ti.</em></h1>
            <p className="mt-6 max-w-[470px] text-base leading-[1.75] text-[#504a42] lg:text-lg">Comprende cómo los movimientos astrológicos se relacionan con tu carta natal y recibe una guía personalizada para reconocer los momentos que merecen tu atención.</p>
            <div className="mt-8 flex flex-wrap gap-3"><a href="#producto" className={primary}>Descubre AstraGuia <span aria-hidden="true">→</span></a><a href="#como" className={outline}>Cómo funciona <span aria-hidden="true">↓</span></a></div>
          </div>
          <div className="relative mx-auto w-full max-w-[565px] pb-14 lg:pb-5">
            <svg className="absolute inset-0 h-full w-full" viewBox="0 0 565 545" aria-hidden="true"><ellipse cx="282" cy="260" rx="278" ry="110" transform="rotate(-28 282 260)" fill="none" stroke="#a88b61" strokeOpacity=".42"/><g fill="#a88b61" fontSize="22"><text x="40" y="125">✧</text><text x="485" y="90">✦</text><text x="505" y="340">✧</text><text x="65" y="445">✦</text></g></svg>
            <Chart className="relative mx-auto w-[92%]"/>
            <div className="relative -mt-9 ml-auto flex max-w-[300px] gap-3 rounded-xl border border-sand/60 bg-[#fdfbf7] p-4 shadow-[0_12px_40px_#58462a20] sm:absolute sm:right-0 sm:bottom-8 sm:mt-0"><span className="grid size-10 shrink-0 place-items-center rounded-full bg-[#eee4d4] text-xl text-earth" aria-hidden="true">♀</span><div><p className="text-sm font-bold text-earth">Tu próximo momento</p><p className="mt-1 text-sm font-semibold">Venus activa un aspecto importante de tu carta.</p><a href="#producto" onClick={()=>{setSelected(0);setPanel('Vista general')}} className="inline-flex min-h-11 items-center text-sm text-earth hover:underline">Descubre qué representa →</a></div></div>
          </div>
        </div>
      </section>
      <section className={`${wrap} py-18 lg:py-24`}>
        <Heading tag="01 / Más allá del horóscopo" title="Conocer tu signo es solo el comienzo." copy="Quizás ya conoces tu signo solar, tu ascendente o incluso tu carta natal. Pero entender cómo los movimientos del cielo se relacionan con tu propia configuración astrológica es otra historia."/>
        <div className="grid gap-6 md:grid-cols-3">{[['☉','Los horóscopos son generales.','Una interpretación por signo no tiene en cuenta la configuración particular de tu carta natal.'],['△','La astrología puede ser compleja.','Entender planetas, casas, aspectos y tránsitos es más sencillo cuando tienes contexto.'],['☽','No siempre sabes qué observar.','Un evento puede ser importante en el cielo, pero no siempre es evidente cómo se relaciona con tu carta.']].map(([symbol,title,copy])=><article key={title} className="border-t border-sand pt-6"><span aria-hidden="true" className="text-3xl text-earth">{symbol}</span><h3 className="mt-4 font-serif text-2xl">{title}</h3><p className="mt-3 leading-relaxed text-[#504a42]">{copy}</p></article>)}</div>
      </section>
      <section id="como" className="bg-[#eae1d3] py-18 lg:py-24"><div className={wrap}>
        <Heading tag="02 / Cómo funciona" title="Una guía astrológica hecha para ti." copy="AstraGuia conecta tu carta natal con los movimientos astrológicos actuales para ayudarte a comprender los momentos que merecen tu atención."/>
        <ol className="grid gap-6 md:grid-cols-3">{[['Tu carta natal','Comenzamos con tu fecha, hora y lugar de nacimiento para construir tu mapa astrológico personal.'],['Tus momentos importantes','Identificamos los movimientos y ciclos astrológicos relevantes para los elementos de tu carta.'],['Tu guía personal','Recibe explicaciones personalizadas para entender qué está sucediendo, qué significa y qué puedes observar.']].map(([title,copy],i)=><li key={title} className="rounded-xl border border-sand bg-ivory/75 p-6 max-md:border-l-4"><div className="grid h-36 place-items-center">{i===0?<Chart className="w-36"/>:i===1?<svg aria-hidden="true" viewBox="0 0 170 125" className="w-44"><g fill="none" stroke="#a88b61"><circle cx="85" cy="62" r="47"/><ellipse cx="85" cy="62" rx="74" ry="24" transform="rotate(-23 85 62)"/><circle cx="85" cy="62" r="29" strokeDasharray="2 4"/></g><circle cx="132" cy="60" r="5" fill="#18243a"/><circle cx="85" cy="62" r="8" fill="#a88b61"/></svg>:<div className="rounded-lg border border-sand bg-white px-5 py-4 text-sm"><span className="text-earth">✧ Guía de ejemplo</span><p className="mt-2 font-serif text-xl">Venus en tránsito</p></div>}</div><p className="mt-6 text-sm font-bold tracking-widest text-earth">PASO 0{i+1}</p><h3 className="mt-2 font-serif text-2xl">{title}</h3><p className="mt-3 leading-relaxed text-[#504a42]">{copy}</p></li>)}</ol>
      </div></section>
      <section id="producto" className={`${wrap} py-18 lg:py-24`}>
        <Heading tag="03 / Dentro de AstraGuia" title="Tu astrología, en contexto." copy="Un espacio personal donde puedes explorar tu carta natal, descubrir próximos eventos y comprender cada movimiento astrológico."/>
        <div className="overflow-hidden rounded-2xl border border-sand bg-[#fbf8f2] shadow-[0_16px_54px_#58462a14]">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-sand px-5 py-3"><span className="font-serif text-xl">✧ AstraGuia</span><span className="rounded-full bg-[#eae1d3] px-3 py-1 text-sm text-earth">Vista previa · Datos ilustrativos</span></div>
          <div className="grid md:grid-cols-[175px_1fr]"><nav aria-label="Vista previa del producto" className="flex flex-wrap gap-1 border-b border-sand p-3 md:flex-col md:border-r md:border-b-0">{['Vista general','Mi carta','Aprender'].map(tab=><button key={tab} aria-pressed={panel===tab} onClick={()=>setPanel(tab)} className={`min-h-11 rounded-md px-3 text-left text-sm font-semibold ${panel===tab?'bg-[#eae1d3]':'hover:bg-ivory'}`}>{tab}</button>)}</nav>
          <div className="min-w-0 p-4 sm:p-8">
            {panel==='Vista general'?<><h3 className="mb-5 font-serif text-3xl">Hola, tu guía astrológica está aquí.</h3><div className="grid gap-4 lg:grid-cols-[1.25fr_1fr]"><article className="rounded-xl bg-navy p-5 text-ivory"><p className="text-sm font-semibold text-[#e3cda8]">Próximo momento astrológico · {event[2]}</p><h4 className="mt-4 font-serif text-3xl">{event[0]} {event[1]}</h4><p className="mt-2 text-sm font-semibold text-[#e3cda8]">{event[3]}</p><p className="mt-3 leading-relaxed">{event[4]}</p><button className="mt-3 min-h-11 font-semibold underline underline-offset-4" onClick={()=>show(event[1])}>Explorar guía →</button></article><div className="rounded-xl border border-sand bg-white p-4"><h4 className="font-serif text-xl">Próximos tránsitos</h4><p className="mb-2 text-sm text-earth">Eventos astrológicos relevantes</p>{events.map(([symbol,title,date],i)=><button key={title} aria-pressed={selected===i} onClick={()=>setSelected(i)} className={`flex min-h-12 w-full flex-wrap items-center justify-between gap-x-2 rounded-md px-2 text-left text-sm ${selected===i?'bg-[#eee5d8]':'hover:bg-ivory'}`}><span>{symbol} {title}</span><span className="text-earth">{date}</span></button>)}</div></div></>:panel==='Mi carta'?<div className="grid items-center gap-4 sm:grid-cols-2"><Chart className="mx-auto w-full max-w-60"/><div><h3 className="font-serif text-3xl">Tu mapa natal</h3><p className="mt-3">Esta carta ilustrativa muestra cómo se sitúan los planetas y los aspectos en un mapa natal. No está calculada con tus datos.</p></div></div>:<div><h3 className="font-serif text-3xl">Comprende tu carta</h3><div className="mt-4 grid gap-3 sm:grid-cols-2">{lessons.map(([icon,title,copy])=><div key={title} className="rounded-lg border border-sand p-4"><h4 className="font-serif text-xl">{icon} {title==='Casas'?'Casas astrológicas':title}</h4><p className="mt-2 text-sm">{copy}</p></div>)}</div></div>}
            {panel==='Vista general'&&<button className="mt-3 min-h-11 text-sm font-semibold text-earth underline underline-offset-4" onClick={()=>setPanel('Aprender')}>Comprende tu carta →</button>}
          </div></div>
        </div>
      </section>
      <section id="guia" className="bg-navy py-18 text-ivory lg:py-24"><div className={wrap}>
        <p className="mb-4 text-sm font-bold tracking-[.16em] text-[#e3cda8] uppercase">04 / Una guía por dentro</p>
        <h2 className="max-w-4xl font-serif text-4xl leading-[1.13] md:text-5xl">No se trata solo de saber qué sucede. <em className="text-[#e3cda8]">Se trata de entender qué significa para ti.</em></h2>
        <article className="mt-10 rounded-2xl border border-[#586174] bg-[#223149] p-5 sm:p-9">
          <div className="grid items-center gap-4 sm:grid-cols-[1fr_200px]"><div><p className="text-sm font-bold tracking-widest text-[#e3cda8] uppercase">Tu próximo tránsito · Ejemplo ilustrativo</p><h3 className="mt-4 max-w-2xl font-serif text-3xl md:text-4xl">Marte activa un aspecto importante de tu carta natal.</h3></div><Chart accent className="mx-auto w-40 sm:w-full"/></div>
          <div className="mt-5 grid gap-6 sm:grid-cols-2">{[['¿Qué está sucediendo?','En este ejemplo, Marte forma un aspecto con el Sol natal.'],['¿Qué tiene que ver contigo?','El Sol natal de esta carta de ejemplo está en la casa I, asociada con la identidad y la forma de presentarte.'],['¿Qué significa este tránsito?','En astrología, Marte se vincula con la acción. Este aspecto invita a reflexionar sobre cómo tomas la iniciativa.'],['¿Qué puedes observar?','¿En qué situaciones estás sintiendo la necesidad de tomar más iniciativa?']].map(([title,copy])=><div key={title} className="border-t border-[#657084] pt-4"><h4 className="font-semibold text-[#e3cda8]">{title}</h4><p className="mt-2 leading-relaxed">{copy}</p></div>)}</div>
          <p className="mt-6 text-sm text-[#e3cda8]">Este ejemplo no es una predicción ni una lectura de tu carta natal.</p>
        </article>
      </div></section>
      <section id="aprende" className={`${wrap} py-18 lg:py-24`}>
        <Heading tag="05 / Aprende a tu ritmo" title="Aprende astrología mientras descubres tu propia carta." copy="Cada guía te ayuda a comprender los conceptos astrológicos detrás de los movimientos que estás explorando. Así, poco a poco, desarrollas una relación más profunda con tu propia carta."/>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{lessons.map(([icon,title,copy])=><article key={title} className="rounded-xl border border-sand bg-white/55 p-6"><span aria-hidden="true" className="grid size-12 place-items-center rounded-full bg-[#eee4d4] text-2xl text-earth">{icon}</span><h3 className="mt-5 font-serif text-2xl">{title}</h3><p className="mt-2 text-[#504a42]">{copy}</p></article>)}</div>
      </section>
      <section id="plan" className="bg-[#eae1d3] py-18 lg:py-24"><div className={wrap}>
        <Heading tag="06 / Tu suscripción" title="Tu guía astrológica personal, cada mes." copy="Accede a una experiencia continua de astrología personalizada y descubre los momentos que merecen tu atención."/>
        <article className="mx-auto max-w-lg rounded-2xl border border-sand bg-[#fdfbf7] p-6 shadow-lg shadow-earth/10 sm:p-9">
          <p className="text-sm font-bold tracking-widest text-earth uppercase">✧ AstraGuia Personal</p><p className="mt-3 font-serif text-5xl">$XX <span className="font-sans text-base text-earth">/ mes</span></p>
          <ul className="my-6 space-y-3 border-t border-sand pt-6">{['Tu carta natal personalizada.','Guías astrológicas basadas en tus tránsitos.','Recordatorios de momentos relevantes.','Interpretaciones contextualizadas.','Acceso a tu espacio personal.','Contenido educativo para profundizar en astrología.'].map(item=><li className="flex gap-3" key={item}><span className="text-earth" aria-hidden="true">✓</span>{item}</li>)}</ul>
          <button className={`${primary} w-full`} onClick={()=>show('AstraGuia Personal')}>Comenzar mi experiencia →</button><p className="mt-4 text-center text-sm text-earth">Suscripción mensual. Cancela cuando quieras.</p>
        </article>
      </div></section>
      <section id="faq" className={`${wrap} py-18 lg:py-24`}>
        <Heading tag="07 / Resolvemos tus dudas" title="Preguntas frecuentes"/>
        <div className="mx-auto max-w-3xl border-t border-sand">{faq.map(([question,answer])=><details key={question} className="group border-b border-sand"><summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-3 font-semibold">{question}<span className="text-xl text-earth group-open:rotate-45" aria-hidden="true">+</span></summary><p className="pb-5 leading-relaxed text-[#504a42]">{answer}</p></details>)}</div>
      </section>
    </main>
    <footer className="overflow-hidden bg-navy text-ivory">
      <div className={`${wrap} relative py-16 text-center lg:py-22`}><Chart accent className="pointer-events-none absolute -right-36 -top-32 w-[470px] opacity-20"/><div className="relative"><p aria-hidden="true" className="mb-4 text-3xl text-[#e3cda8]">✧</p><h2 className="mx-auto max-w-3xl font-serif text-4xl leading-[1.13] md:text-5xl">El cielo siempre está en movimiento. Explora lo que significa para ti.</h2><p className="mx-auto mt-5 max-w-lg">Comienza a descubrir tu carta natal y encuentra una nueva forma de comprender la astrología.</p><a href="#producto" className="mt-7 inline-flex min-h-12 items-center gap-4 rounded-md bg-ivory px-5 text-sm font-bold text-navy hover:bg-sand">Descubre AstraGuia →</a></div></div>
      <div className={`${wrap} flex flex-wrap items-center justify-between gap-4 border-t border-[#586174] py-5`}><a href="#" className="inline-flex min-h-11 items-center font-serif text-2xl">✧ AstraGuia</a><nav aria-label="Pie de página" className="flex flex-wrap gap-x-5 text-sm"><a className="inline-flex min-h-11 items-center hover:underline" href="#como">Cómo funciona</a><a className="inline-flex min-h-11 items-center hover:underline" href="#faq">Preguntas frecuentes</a>{['Términos y condiciones','Política de privacidad'].map(title=><button className="min-h-11 hover:underline" key={title} onClick={()=>show(title)}>{title}</button>)}</nav><p className="text-sm">© {new Date().getFullYear()} AstraGuia</p></div>
    </footer>
    <dialog ref={dialog} aria-labelledby="dialog-title" className="m-auto w-[calc(100%-2rem)] max-w-lg rounded-xl border border-sand bg-ivory p-6 text-navy backdrop:bg-navy/60">
      <h2 id="dialog-title" className="font-serif text-3xl">{modal}</h2>
      <p className="mt-4 leading-relaxed">{modal===event[1]?`${event[2]} · ${event[3]}. ${event[4]} Este contenido es ilustrativo.`:modal==='AstraGuia Personal'?'Esta es una vista previa del plan. La suscripción aún no está disponible y no se realizará ningún cobro.':modal==='Política de privacidad'?'Esta vista previa no solicita datos de nacimiento ni información de pago. La política del servicio aún no está disponible.':'Esta vista previa no permite contratar el servicio. Los términos del servicio aún no están disponibles.'}</p>
      <form method="dialog"><button className={`${primary} mt-6`}>Cerrar</button></form>
    </dialog>
  </>
}
