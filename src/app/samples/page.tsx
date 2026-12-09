import { PageShell, pageMetadata } from "@/components/PageShell";
import { SampleGallery } from "@/components/Samples";
import { SAMPLES } from "@/lib/samples";

const PATH = "/samples/";
export const metadata = pageMetadata(PATH);

export default function Page() {
  return (
    <PageShell
      path={PATH}
      eyebrow="Checked copies"
      h1="See how Evalezy checks your kind of answer copy."
      lede="Handwritten answer copies from CBSE and state boards and a university exam, in English and Indian languages. Each comes with its question paper, the marks, the reason for every cut and the teacher's feedback."
      secondary={null}
    >
      <section className="wrap py-14 md:py-20">
        <SampleGallery samples={SAMPLES.map(({ slug, title, category, subject, language, awarded, total, pages, totalPages }) => ({ slug, title, category, subject, language, awarded, total, pages, totalPages }))} />
        <p className="mt-10 max-w-3xl text-sm text-slate-500">
          A long copy shows the pages with the most marking; the whole paper was checked. Names and other details have been removed.
          The marks and comments are Evalezy&apos;s own; spelling marks are shown only on English and Hindi copies. In your account a teacher reviews and can change everything before students see it.
        </p>
      </section>
    </PageShell>
  );
}
