var e=Object.defineProperty,t=(t,n)=>{let r={};for(var i in t)e(r,i,{get:t[i],enumerable:!0});return n||e(r,Symbol.toStringTag,{value:`Module`}),r},n={qx:{source:`// Edit me: the output and the diagnostics follow as you type.
export default function Counter({ start = 0 }) {
  let count = state(start)
  let double = derived(count * 2)

  return (
    <button on:click={() => count++}>
      {count} × 2 = {double}
    </button>
  )
}

<style>
  button { font: inherit; padding: 0.5em 1em; }
</style>
`,code:`import { insert, on, signal, template } from '@qatjs/core'
import { deep } from '@qatjs/core/deep'
import { css as _css$ } from '@qatjs/core/style'
const _tpl$1 = /*#__PURE__*/ template('<button q-14nkyl><!> × 2 = <!></button>')
_css$("q-14nkyl", "button[q-14nkyl] { font: inherit; padding: 0.5em 1em; }")
// Edit me: the output and the diagnostics follow as you type.
export default function Counter(props) {
  const count = signal(deep((props.start !== undefined ? props.start : 0)))
  

  return (
    (() => {
      const _button$1 = _tpl$1();
      const _mark$1 = _button$1.firstChild;
      const _mark$2 = _mark$1.nextSibling.nextSibling;
      on(_button$1, 'click', () => count.set(count() + 1));
      insert(_button$1, count, _mark$1);
      insert(_button$1, () => (count() * 2), _mark$2);
      return _button$1;
    })()
  )
}
Counter.props = ["start"]




`,diagnostics:[]},react:{source:`import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { format } from 'date-fns'
import { Button } from '@mui/material'

export function Orders({ userId }) {
  const [orders, setOrders] = useState([])
  const [query, setQuery] = useState('')
  const shown = useMemo(() => orders.filter((o) => o.title.includes(query)), [orders, query])

  useEffect(() => {
    fetch('/api/users/' + userId + '/orders').then((r) => r.json()).then(setOrders)
  }, [userId])

  return (
    <section className="orders">
      <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Filter" />
      {shown.length === 0 && <p>No orders yet</p>}
      <ul>
        {shown.map((o) => (
          <li key={o.id}>
            <Link to={'/orders/' + o.id}>{o.title}</Link> {format(new Date(o.date), 'PP')}
          </li>
        ))}
      </ul>
      <Button onClick={() => setOrders([])}>Clear</Button>
    </section>
  )
}
`,tsx:{code:`// @ts-nocheck — migrated from JavaScript (Orders.jsx): add its types, then remove this line
import { For, If, derived, effect, state } from '@qatjs/core'
import { format } from 'date-fns'
import { Button } from '@mui/material'

export function Orders({ userId }) {
  const orders = state([])
  const queryValue = state('')
  const shown = derived(() => orders().filter((o) => o.title.includes(queryValue())))

  effect(() => {
    fetch('/api/users/' + userId + '/orders').then((r) => r.json()).then(((value) => orders.set(value)))
  })

  return (
    <section class="orders">
      <input bind:value={query} placeholder="Filter" />
      <If when={shown().length === 0}><p>No orders yet</p></If>
      <ul>
        <For each={shown()} key={(o) => o.id}>{(o) => <li>
            <a href={'/orders/' + o().id}>{o().title}</a> {format(new Date(o().date), 'PP')}
          </li>}</For>
      </ul>
      <Button onClick={() => orders.set([])}>Clear</Button>
    </section>
  )
}
`,css:null,ext:`.tsx`,constructs:[{kind:`import react`,auto:!0,line:1},{kind:`import react-router`,auto:!0,line:2},{kind:`useState`,auto:!0,line:7},{kind:`useState`,auto:!0,line:8},{kind:`useMemo`,auto:!0,line:9},{kind:`useEffect`,auto:!0,line:11},{kind:`className`,auto:!0,line:16},{kind:`value + onChange`,auto:!0,line:17},{kind:`cond && <jsx>`,auto:!0,line:18},{kind:`.map(… key)`,auto:!0,line:20},{kind:`Link`,auto:!0,line:22},{kind:`setState call`,auto:!0,line:26},{kind:`onEvent`,auto:!0,line:26}],todos:[]},qx:{code:`import { format } from 'date-fns'
import { Button } from '@mui/material'

export function Orders({ userId }) {
  let orders = state([])
  let queryValue = state('')
  let shown = derived(orders.filter((o) => o.title.includes(queryValue)))

  effect(() => {
    fetch('/api/users/' + userId + '/orders').then((r) => r.json()).then(((value) => (orders = value)))
  })

  return (
    <section class="orders">
      <input bind:value={query} placeholder="Filter" />
      {if (shown.length === 0)}<p>No orders yet</p>{/if}
      <ul>
        {for (const o of shown)}<li key={o.id}>
            <a href={'/orders/' + o.id}>{o.title}</a> {format(new Date(o.date), 'PP')}
          </li>{/for}
      </ul>
      <Button onClick={() => (orders = [])}>Clear</Button>
    </section>
  )
}
`,css:null,ext:`.qx`,constructs:[{kind:`import react`,auto:!0,line:1},{kind:`import react-router`,auto:!0,line:2},{kind:`useState`,auto:!0,line:7},{kind:`useState`,auto:!0,line:8},{kind:`useMemo`,auto:!0,line:9},{kind:`useEffect`,auto:!0,line:11},{kind:`className`,auto:!0,line:16},{kind:`value + onChange`,auto:!0,line:17},{kind:`cond && <jsx>`,auto:!0,line:18},{kind:`.map(… key)`,auto:!0,line:20},{kind:`Link`,auto:!0,line:22},{kind:`setState call`,auto:!0,line:26},{kind:`onEvent`,auto:!0,line:26}],todos:[]},audit:[{name:`react`,verdict:`replaced by`,detail:`qat`},{name:`react-router-dom`,verdict:`replaced by`,detail:`@qatjs/router`},{name:`date-fns`,verdict:`works as is`,detail:`framework-independent`},{name:`@mui/material`,verdict:`keep via bridge-react`,detail:`React components: mount them in a bridge-react island (its own React copy)`}]}},r=/* @__PURE__ */ t({compiler:()=>a,migrate:()=>o,wasm:()=>s,worker:()=>i});const i=new URL(`play-worker-CJlgtMnX.js`,import.meta.url).href,a=new URL(`qat-compiler-DVl3-G4C.js`,import.meta.url).href,o=new URL(`qat-migrate-7qkqCkPb.js`,import.meta.url).href,s=new URL(`oxc-parser-Dj-3pBx5.wasm`,import.meta.url).href;export{n as i,s as n,i as r,r as t};