import { QueryClient, HydrationBoundary, dehydrate} from "@tanstack/react-query";
import { fetchNotes, fetchNoteById } from "@/lib/api";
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
      url: 'https://notehub.com/',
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
  // const queryClient = new QueryClient();

  const { slug } = await params;
  const tag = slug[0] === 'all' ? undefined : slug[0];

  // await queryClient.prefetchQuery({
  //   queryKey: ["notes", "", 1, tag],
  //   queryFn: () => fetchNotes("", 1, 12, tag),
  // });

  return (
    // <HydrationBoundary state={dehydrate(queryClient)}>
      <Notes tag={tag} />
    // </HydrationBoundary>
  );
};

export default NotesPage;