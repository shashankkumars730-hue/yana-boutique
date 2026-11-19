import type { ContentPage } from "@/lib/content/pages";
import {useQuery} from '@tanstack/react-query';
import {useRouterState} from '@tanstack/react-router';
import {readContent} from '@/lib/commerce/catalog.functions';
import { Logo } from "@/components/layout/Logo";

export function ContentPageView({ page }: { page: ContentPage }) {
  const path=useRouterState({select:s=>s.location.pathname.slice(1)});const {data}=useQuery({queryKey:['store-content'],queryFn:()=>readContent()});const current=data?.policies.find(p=>p.id===path);
  if(current)return <article className="container-luxe max-w-3xl py-14"><Logo className="h-20 w-20"/><h1 className="mt-6 text-4xl">{current.title}</h1><div className="prose-luxe mt-6 whitespace-pre-wrap">{current.body}</div></article>;
  return (
    <article className="container-luxe max-w-3xl py-14">
      <Logo className="h-20 w-20" />
      <h1 className="mt-6 text-4xl md:text-5xl">{page.title}</h1>
      <div className="gold-rule my-6" />
      <div className="prose-luxe">
        <p className="text-lg">{page.intro}</p>
        {page.sections.map((s) => (<section key={s.h}><h2>{s.h}</h2>{s.p.map((t, i) => <p key={i}>{t}</p>)}</section>))}
      </div>
    </article>
  );
}
