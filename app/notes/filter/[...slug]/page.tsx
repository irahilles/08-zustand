import Notes from "./Notes.client";
import { Metadata } from 'next';

type NotesPageProps = {
  params: Promise<{ slug: string[] }>;
};

export async function generateMetadata({ params }: NotesPageProps): Promise<Metadata> {
  const { slug } = await params;
  const tag = slug[0] === 'all' ? undefined : slug[0]; 
  return {
    title: tag ? `Notes tagged ${tag} | NoteHub` : "All notes | NoteHub",
    description: tag ? `Notes filtered by ${tag}.` : "Browse all notes.",
    openGraph: {
    title: tag ? `Notes tagged ${tag} | NoteHub` : "All notes | NoteHub",
    description: tag ? `Notes filtered by ${tag}.` : "Browse all notes.",
      url: 'https://08-zustand-coral-psi.vercel.app/',
      images: [{
        url: "https://ac.goit.global/fullstack/react/notehub-og-meta.jpg",
        width: 1200,
        height: 630,
        alt: "NoteHub",
      }],
    },
  };
}

const NotesPage = async ({ params }: NotesPageProps) => {

  const { slug } = await params;
  const tag = slug[0] === 'all' ? undefined : slug[0];

  return (
      <Notes tag={tag} />
  );
};

export default NotesPage;