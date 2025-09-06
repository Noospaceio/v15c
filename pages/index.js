import { useRouter } from "next/router";

export default function Landing() {
  const router = useRouter();

  function handleConnectPhantom() {
    if (typeof window !== "undefined" && window.solana && window.solana.isPhantom) {
      window.solana.connect()
        .then(resp => {
          console.log("Connected:", resp.publicKey.toString());
          router.push("/app?mode=wallet"); // redirect inside repo
        })
        .catch(err => console.error("Phantom connect error", err));
    } else {
      alert("Please install Phantom Wallet: https://phantom.app/");
    }
  }

  function handleContinueGuest() {
    router.push("/app?mode=guest"); // guest redirect
  }

  return (
    <div className="min-h-screen bg-black text-green-200 flex flex-col items-center justify-center p-8">
      <h1 className="text-4xl font-bold mb-6 tracking-wide">☄️ Noospace</h1>
      <p className="mb-6 max-w-xl text-center">
        Welcome to Noospace – archaic communication in McKenna-style, connected through your Solana wallet.
      </p>
      <div className="flex gap-4">
        <button
          onClick={handleConnectPhantom}
          className="px-6 py-3 bg-green-600 text-black font-semibold rounded-lg shadow hover:bg-green-500"
        >
          Connect Phantom
        </button>
        <button
          onClick={handleContinueGuest}
          className="px-6 py-3 bg-gray-700 text-green-200 rounded-lg hover:bg-gray-600"
        >
          Continue without Wallet
        </button>
      </div>
    </div>
  );
}
