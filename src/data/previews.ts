// Articles awaiting Investia compliance approval. They are unpublished in
// Supabase (and the anon key can't read unpublished rows), so the staging
// copy is built from the repo HTML in `blog articles/` instead.
//
// Pages render at /preview/{slug}/, listed at /preview/. vercel.json redirects /preview/* to
// /blog/ on heidiblondin.com, so they only open on hbfwebsite.vercel.app.
//
// Once compliance approves: set is_published = true in Supabase, remove the
// entry here, and redeploy.
export interface PreviewPost {
  slug: string;
  title: string;
  author: string;
  excerpt: string;
  category: string;
  cover_image: string;
  tags: string[];
  meta_desc: string;
  published_at: string;
}

export const previews: PreviewPost[] = [
  {
    // Update to the live 2014 article (stays live as-is until approved).
    slug: 'taking-tfsa-limit',
    title: 'Taking your TFSA to the Limit',
    author: 'Heidi Blondin',
    excerpt: 'The TFSA limit for 2027 is $7,500. Here is every year\'s limit since 2009, and how withdrawals add back to your room.',
    category: 'Saving Money',
    cover_image: '/wp-content/uploads/taking-tfsa-limit-2027.jpg',
    tags: ['TFSA', 'limit', 'Savings', 'Financial Planning'],
    meta_desc: 'The TFSA limit for 2027 is $7,500, bringing total room to $116,500 since 2009. See every year\'s TFSA limit and how withdrawals add back room.',
    published_at: '2014-10-16T18:51:52+00:00',
  },
];
