import Button from "../components/Button";

export default function Download() {
  return (
    <section className="max-w-6xl mx-auto px-6 py-20 text-center">
      <h1 className="text-4xl text-primary font-bold mb-6">
        Download DuplicateFinder
      </h1>

      <p className="text-neutral-400 mb-8">
        Pick the right installer for your OS.
      </p>

      <div className="flex flex-wrap justify-center gap-4">
        <a href="#">
          <Button className="bg-white text-black">
            Download for Windows (.exe)
          </Button>
        </a>

        <a href="#">
          <Button className="border border-white text-white">
            Download for Mac (.dmg)
          </Button>
        </a>

        <a href="#">
          <Button className="bg-primary text-white">
            Linux (.AppImage)
          </Button>
        </a>
      </div>

      <p className="mt-6 text-sm text-neutral-400">
        Compatible with Windows 7–11 and macOS 10.12+
      </p>
    </section>
  );
}
