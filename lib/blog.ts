export type BlogPost = {
  slug: string
  title: string
  date: string
  readTime: string
  wordCount: number
  tag: string
  tags: string[]
  excerpt: string
  content: string
  coverGradient?: string
}

export const posts: BlogPost[] = [
  {
    slug: 'why-i-chose-event-driven-architecture',
    title: 'Why I Chose Event-Driven Architecture for Opellix',
    date: '2025-06-20',
    readTime: '5 min read',
    wordCount: 620,
    tag: 'Architecture',
    tags: ['Architecture', 'Kafka', 'Backend'],
    coverGradient: 'from-primary/20 via-secondary/10 to-transparent',
    excerpt:
      'After shipping three monoliths that eventually buckled under load, I made the switch to event-driven. Here is what I learned — and what nobody tells you upfront.',
    content: `## The Problem With Monoliths at Scale

Every project starts clean. One codebase, one deploy, one database. It works great until it doesn't.

At Opellix, we hit our first scaling wall at around 50k daily active users. The checkout service was blocking the notification service. A spike in reports was slowing down the auth layer. Classic signs of tight coupling.

## What Event-Driven Actually Means

Forget the buzzword. Event-driven means: **services communicate by emitting facts, not commands.**

Instead of calling \`notificationService.sendEmail()\` directly, you emit:

\`\`\`ts
await eventBus.publish('order.placed', {
  orderId: '123',
  userId: 'u_456',
  timestamp: Date.now(),
})
\`\`\`

Any service that cares — notifications, analytics, fraud detection — subscribes and reacts independently.

## What Kafka Gave Us

We chose Kafka over RabbitMQ for one reason: **replay**.

When our analytics pipeline had a bug and dropped 3 days of events, we simply reset the consumer offset and replayed. Zero data loss. With a traditional queue, those messages would be gone forever.

## The Hidden Costs

Nobody talks about the downsides enough:

- **Debugging is harder.** Distributed traces replace stack traces.
- **Eventual consistency is real.** Your UI has to handle "processing..." states.
- **Schema evolution is painful.** Use Avro or Protobuf from day one. Don't learn this the hard way like I did.

## Was It Worth It?

Yes. Our p99 latency dropped from 340ms to 42ms after the migration. Services can now be deployed, scaled, and failed independently.

But I would only recommend it if you have genuine scale problems. For a side project or early-stage product — start with a monolith. Optimize when the pain is real.`,
  },
  {
    slug: 'redis-beyond-caching',
    title: 'Redis Is Not Just a Cache — How I Use It in Production',
    date: '2025-06-15',
    readTime: '4 min read',
    wordCount: 510,
    tag: 'Backend',
    tags: ['Backend', 'Redis', 'Database'],
    coverGradient: 'from-secondary/20 via-accent/10 to-transparent',
    excerpt:
      'Most engineers reach for Redis only when they need to cache API responses. That is leaving 80% of its power on the table.',
    content: `## Beyond the Cache Layer

Redis gets introduced to most projects as a caching afterthought. But in production, I use it for at least five distinct patterns.

## 1. Rate Limiting with Sliding Windows

\`\`\`ts
const key = \`rate:\${userId}:\${Math.floor(Date.now() / 60000)}\`
const count = await redis.incr(key)
await redis.expire(key, 60)

if (count > 100) throw new TooManyRequestsError()
\`\`\`

Simple, atomic, and survives restarts because of persistence.

## 2. Distributed Locks

When you have multiple instances of a service that cannot step on each other:

\`\`\`ts
const lock = await redis.set(
  'lock:payment:txn_123',
  instanceId,
  'NX', 'EX', 30
)
if (!lock) throw new Error('Already processing')
\`\`\`

## 3. Pub/Sub for Real-Time Notifications

For lightweight real-time features that do not need Kafka's durability, Redis pub/sub is perfect. We use it to push live dashboard updates to connected clients.

## 4. Sorted Sets for Leaderboards

\`\`\`ts
await redis.zadd('leaderboard:weekly', score, userId)
const top10 = await redis.zrevrange('leaderboard:weekly', 0, 9, 'WITHSCORES')
\`\`\`

O(log N) inserts, O(log N + K) range queries. Beats a SQL query with ORDER BY on large datasets every time.

## 5. Session Storage

JWT blacklisting, refresh token rotation, active session tracking — Redis with a TTL is the cleanest solution I have found.

## The One Rule

Always set a TTL. Memory is not infinite. A Redis instance without TTLs is a time bomb.`,
  },
  {
    slug: 'postgres-indexing-lessons',
    title: '3 PostgreSQL Indexing Mistakes I Made (So You Don\'t Have To)',
    date: '2025-06-10',
    readTime: '6 min read',
    wordCount: 730,
    tag: 'Database',
    tags: ['Database', 'PostgreSQL', 'Performance'],
    coverGradient: 'from-accent/20 via-primary/10 to-transparent',
    excerpt:
      'I have optimized dozens of slow queries over the years. These three indexing mistakes appear in almost every codebase I audit.',
    content: `## Mistake 1: Indexing Everything

When a query is slow, the instinct is to add an index. The problem: **write-heavy tables pay a performance tax for every index you add.**

Every INSERT, UPDATE, and DELETE must update all indexes on that table. I once added 8 indexes to a high-write events table and made it 3x slower overall.

**Rule:** Only index columns that appear in WHERE, JOIN ON, or ORDER BY clauses with high selectivity.

## Mistake 2: Not Using Partial Indexes

If 95% of your queries filter on \`status = 'active'\`, index only active records:

\`\`\`sql
CREATE INDEX idx_users_active_email
ON users (email)
WHERE status = 'active';
\`\`\`

This index is a fraction of the full size and fits entirely in memory. Query planner loves it.

## Mistake 3: Forgetting About Index Bloat

PostgreSQL uses MVCC — old row versions are not immediately removed. Over time, indexes accumulate dead tuples.

Check your bloat:

\`\`\`sql
SELECT schemaname, tablename, n_dead_tup, n_live_tup,
       round(n_dead_tup::numeric / nullif(n_live_tup,0) * 100, 2) as dead_pct
FROM pg_stat_user_tables
ORDER BY n_dead_tup DESC;
\`\`\`

If \`dead_pct\` is above 10-20%, run \`VACUUM ANALYZE\`. Set up autovacuum tuning for your workload.

## The Right Workflow

1. Identify slow queries with \`pg_stat_statements\`
2. Run \`EXPLAIN (ANALYZE, BUFFERS)\` on the exact query
3. Look at Seq Scans on large tables — those need indexes
4. Add the index, measure again
5. Drop indexes you added speculatively and never used

Measure first. Index second. Always.`,
  },
  {
    slug: 'nodejs-memory-leaks',
    title: 'Hunting Node.js Memory Leaks in Production',
    date: '2025-06-05',
    readTime: '7 min read',
    wordCount: 850,
    tag: 'Backend',
    tags: ['Backend', 'Node.js', 'Performance'],
    coverGradient: 'from-primary/15 via-accent/10 to-transparent',
    excerpt:
      'Our API was consuming 4GB RAM after 48 hours of uptime. No crash, just slow death. Here is exactly how I found and fixed it.',
    content: `## The Symptom

Memory usage starts at 200MB. After 48 hours, it is at 4GB. The pod gets OOMKilled. Restart. Repeat.

No crashes. No errors. Just a slow, silent leak.

## Step 1: Confirm It Is Actually a Leak

First, rule out expected growth. Some applications legitimately cache more over time.

\`\`\`ts
// Add this endpoint temporarily
app.get('/debug/memory', (req, res) => {
  const mem = process.memoryUsage()
  res.json({
    heapUsed: Math.round(mem.heapUsed / 1024 / 1024) + 'MB',
    heapTotal: Math.round(mem.heapTotal / 1024 / 1024) + 'MB',
    rss: Math.round(mem.rss / 1024 / 1024) + 'MB',
  })
})
\`\`\`

If \`heapUsed\` grows consistently over time without stabilizing — you have a leak.

## Step 2: Take Heap Snapshots

\`\`\`ts
import v8 from 'v8'
import fs from 'fs'

app.get('/debug/heap-snapshot', (req, res) => {
  const snapshot = v8.writeHeapSnapshot()
  res.json({ snapshot })
})
\`\`\`

Take one snapshot at startup, one after 2 hours, one after 6 hours. Open them in Chrome DevTools > Memory tab. Sort by "Retained Size" and look for what is growing.

## What I Found

In our case: **event listeners accumulating on a shared EventEmitter**.

We had a pattern like this in a hot code path:

\`\`\`ts
// Called on every request — BAD
function setupHandler(emitter: EventEmitter) {
  emitter.on('data', processData)  // never removed
}
\`\`\`

After 100k requests — 100k listeners. Each holding a closure over request-scoped data.

## The Fix

\`\`\`ts
function setupHandler(emitter: EventEmitter) {
  const handler = (data: unknown) => processData(data)
  emitter.once('data', handler)  // auto-removes after firing
  // OR: manually cleanup
  return () => emitter.off('data', handler)
}
\`\`\`

## Other Common Culprits

- **Unbounded Maps/Sets** used as caches without eviction
- **setTimeout/setInterval** callbacks that capture large objects
- **Global arrays** that only push, never splice
- **Circular references** in objects passed to JSON.stringify repeatedly

## The Real Lesson

Use \`--max-old-space-size\` to limit Node heap. A hard OOMKill is better than a 4GB zombie process degrading everything around it.

And ship heap snapshots to production. You will thank yourself later.`,
  },
]

export function getPost(slug: string): BlogPost | undefined {
  return posts.find((p) => p.slug === slug)
}

export function getRelatedPosts(current: BlogPost, count = 3): BlogPost[] {
  return posts
    .filter((p) => p.slug !== current.slug)
    .map((p) => ({
      post: p,
      score: p.tags.filter((t) => current.tags.includes(t)).length,
    }))
    .sort((a, b) => b.score - a.score || new Date(b.post.date).getTime() - new Date(a.post.date).getTime())
    .slice(0, count)
    .map((x) => x.post)
}

export function getRecentPosts(exclude?: string, count = 4): BlogPost[] {
  return posts
    .filter((p) => p.slug !== exclude)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, count)
}

export function getAllTags(): string[] {
  const all = posts.flatMap((p) => p.tags)
  return ['All', ...Array.from(new Set(all))]
}

export function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

/** Extract h2 headings from content for Table of Contents */
export function extractHeadings(content: string): { id: string; title: string }[] {
  return content
    .split('\n')
    .filter((l) => l.startsWith('## '))
    .map((l) => {
      const title = l.slice(3).trim()
      const id = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')
      return { id, title }
    })
}
