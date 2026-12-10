import { PageShell, pageMetadata } from "@/components/PageShell";
import { ApiSandbox } from "@/components/ApiSandbox";
import { DOCS_URL } from "@/lib/site";

const PATH = "/api/sandbox/";
export const metadata = pageMetadata(PATH);

export default function Page() {
  return (
    <PageShell
      path={PATH}
      eyebrow="Evaluation API sandbox"
      h1="Click through the whole API, without writing code."
      lede="A school exam portal on the left, the Evalezy API calls it makes on the right. Upload a question paper, create the exam, send a class of answer sheets, watch the checking, read the marks and make AI reports. Put your key in and every command is ready to copy."
      primary={{ href: "#sandbox", label: "Start the sandbox", track: "open_sandbox" }}
      secondary={{ href: DOCS_URL, label: "Read the API docs", track: "open_docs" }}
      crumbs={[{ label: "Evaluation API", href: "/api/" }, { label: "Sandbox" }]}
      faqs={[
        { q: "Does the sandbox call the real API?", a: "No. It runs inside your browser. The responses are examples in the exact format of the live API, and no request leaves this page. No credits are used." },
        { q: "Is my API key safe if I type it here?", a: "The key stays in this page and is only used to write your commands with it. It is never sent anywhere. Still, treat keys as secrets: use them from your own server, never in a browser or an app." },
        { q: "How do I try the real thing?", a: "Copy any command from the sandbox, run it with your key, and use a short exam with one or two copies first. Every real key is live and every graded copy is billed; failed and cancelled copies cost nothing." },
        { q: "What can I see for a copy that cannot be read?", a: "Tick the blurred-copy option in step 4. That copy fails with copy_unreadable, costs nothing, and the sandbox shows how to rescan and resend it with replace: true." },
      ]}
    >
      <section id="sandbox" className="border-b border-line bg-paper-2/40 py-10 md:py-14">
        <div className="wrap">
          <ApiSandbox />
        </div>
      </section>
    </PageShell>
  );
}
