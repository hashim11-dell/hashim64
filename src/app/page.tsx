// app/page.tsx
import Image from "next/image";

export default function Home() {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-6">
      {/* Heading */}
      <h1 className="text-4xl font-bold mb-4 text-purple-600">
        Generative Adversarial Networks (GANs)
      </h1>

      {/* Intro text */}
      <p className="text-lg text-gray-700 max-w-2xl text-center mb-6">
        GANs are a type of AI model where two neural networks compete with each 
        other — a <span className="font-semibold">Generator</span> creates new 
        data (like images), and a <span className="font-semibold">Discriminator</span> 
        evaluates them. This adversarial process helps generate realistic images, 
        art, and even deepfakes.
      </p>

            {/* Example Picture */}
          </main>
        );
      }
