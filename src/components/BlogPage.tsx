import DOMPurify from 'dompurify';
import { useBlog } from '../hooks/useBlog';
import type { BlogViewModel } from '../types/blog';
import BlogSkeleton from './BlogSkeleton';
import ErrorState from './ErrorState';

interface Props {
  itemId: number | string;
}

export default function BlogPage({ itemId }: Props) {
  const state = useBlog(itemId);

  return (
    <div className="mx-auto min-h-screen max-w-app border-x border-brand-border bg-white sm:max-w-2xl">
      <header className="flex items-center gap-2 px-4 py-3">
        <button
          type="button"
          aria-label="Go back"
          className="w-6 h-6 flex items-center text-gray-500 "
        >
          
          <span className="text-6xl pb-4 leading-none">&#8249;</span>
        </button>

        <h1 className=" text-xl font-semibold leading-[25px]">
          Blogs and Vlogs
        </h1>
      </header>


      {state.status === 'loading' && <BlogSkeleton />}

      {state.status === 'error' && (
        <ErrorState message={state.message} onRetry={() => window.location.reload()} />
      )}

      {state.status === 'success' && (
        <BlogBody
          key={state.data.id}
          data={state.data}
        />
      )}
    </div>
  );
}

function BlogBody({ data }: { data: BlogViewModel }) {
  const cleanExcerpt = DOMPurify.sanitize(data.excerptHtml);
  const cleanContent = DOMPurify.sanitize(data.contentHtml);

  return (
    <article className="px-4  sm:px-6">
      <nav aria-label="Breadcrumb" className="mb-2 text-xs text-gray-500 font-medium">
        <span>Home</span>
        <span className="">&gt;</span>
        <span>Blog</span>
        <span className="">&gt;</span>
        <span>Blog Name</span>
      </nav>

    
      <h2 className="mb-2 text-xl font-semibold leading-snug text-brand-text sm:text-2xl">
        {data.title}
      </h2>

      {cleanExcerpt && (
        <div
          className="mb-1 text-sm text-gray-700 [&_p]:m-0"
          dangerouslySetInnerHTML={{ __html: cleanExcerpt }}
        />
      )}

      <div className="mb-4 flex items-center justify-between text-sm text-brand-muted">
        {data.ageGroup && <span>Age Group: {data.ageGroup}</span>}
        {data.viewsCount && <span>{data.viewsCount} views</span>}
      </div>

      <div className="mb-4 flex flex-wrap gap-3">
        <PersonPill label="Author" name={data.author.name} sub={data.author.designation} avatar={data.author.avatar} />
        {data.reviewer && (
          <PersonPill
            label="Reviewed By"
            name={data.reviewer.name}
            sub={data.reviewer.designation}
            avatar={data.reviewer.avatar}
          />
        )}
      </div>

      <div className="mb-3 aspect-[4/3] w-full overflow-hidden rounded-xl bg-gray-100">
        <img
          src={data.coverImage}
          alt={data.title}
          width={800}
          height={600}
          loading="eager"
          fetchPriority="high"
          decoding="async"
          className="h-full w-full object-cover"
        />
      </div>

      <div className="mb-3 flex justify-between text-xs text-[#C4C4C4]">
        <span>Published: {data.publishedAt}</span>
        {data.updatedAt && <span>Updated: {data.updatedAt}</span>}
      </div>

      {data.isPlusOnly && (
        <div className="mb-4 flex items-center gap-1 text-xs font-medium text-amber-600">
          <span aria-hidden>🔒</span>
          <span>Only for PLUS members</span>
        </div>
      )}

      <div
        className="blog-content"
        dangerouslySetInnerHTML={{ __html: cleanContent }}
      />
    </article>
  );
}

function PersonPill({
  label,
  name,
  sub,
  avatar,
}: {
  label: string;
  name: string;
  sub?: string;
  avatar?: string;
}) {
  return (
    <div className="flex items-center gap-2 rounded-full border border-brand-border py-1 pl-1 pr-3">
      {avatar ? (
        <img
          src={avatar}
          alt=""
          width={32}
          height={32}
          loading="lazy"
          className="h-8 w-8 rounded-full object-cover"
        />
      ) : (
        <div className="h-8 w-8 rounded-full bg-gray-200" aria-hidden />
      )}
      <div className="leading-tight">
        
        <p className="text-xs font-medium text-brand-text">{label}: {name}</p>
        <p className="text-[10px] text-brand-muted">MBBS</p>
        {sub && <p className="text-[10px] text-brand-muted">{sub}</p>}
      </div>
    </div>
  );
}
