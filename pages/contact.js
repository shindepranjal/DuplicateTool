export default function Contact() {
  return (
    <section className="max-w-2xl mx-auto px-6 py-20">
      <h1 className="text-3xl text-primary font-bold mb-4">Contact</h1>

      <form className="flex flex-col gap-4">
        <input
          type="text"
          name="name"
          id="name"
          placeholder="Your name"
          className="p-3 rounded bg-neutral-900 border border-neutral-800"
        />

        <input
          type="email"
          name="email"
          id="email"
          placeholder="Your email"
          className="p-3 rounded bg-neutral-900 border border-neutral-800"
        />

        <textarea
          name="message"
          id="message"
          rows="6"
          placeholder="Message"
          className="p-3 rounded bg-neutral-900 border border-neutral-800"
        />

        <button
          type="submit"
          className="px-6 py-3 bg-primary text-white rounded"
        >
          Send
        </button>
      </form>
    </section>
  );
}
