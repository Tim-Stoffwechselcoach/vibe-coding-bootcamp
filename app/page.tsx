import Welcome from "@/components/Welcome";
import ShimmerQuote from "@/components/ShimmerQuote";
import BootcampFooter from "@/components/BootcampFooter";
import Confetti from "@/components/Confetti";
import ColorButton from "@/components/ColorButton";

export default function Home() {
  const motto = process.env.NEXT_PUBLIC_MOTTO;

  return (
    <main className="min-h-screen flex flex-col">
      <div className="flex-1 flex items-center justify-center px-6">
        <div className="flex flex-col items-center">
          {motto ? <ShimmerQuote text={motto} /> : <Welcome />}
          <ColorButton />
        </div>
      </div>

      <BootcampFooter />
      <Confetti />
    </main>
  );
}
