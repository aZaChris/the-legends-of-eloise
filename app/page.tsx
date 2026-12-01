"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { RefreshCw, Home as HomeIcon } from "lucide-react";
import DynamicBackground from "@/components/DynamicBackground";
import ZeldaHeart from "@/components/ZeldaHeart";
import Triforce from "@/components/Triforce";
import Timeline from "@/components/Timeline";
import Hero from "@/components/Hero";

// Definizione degli stati delle schermate dell'applicazione
type Screen = "START" | "TIMELINE" | "CONFESSION" | "SUCCESS" | "FAILURE";

export default function Home() {
  // Stato per la schermata attualmente visualizzata
  const [currentScreen, setCurrentScreen] = useState<Screen>("START");
  // Stato per tracciare se l'audio è stato avviato correttamente
  const [audioStarted, setAudioStarted] = useState(false);
  // Riferimento all'elemento audio HTML
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Stati per il timer segreto (Zelda's Lullaby duration)
  const [startTime, setStartTime] = useState<number | null>(null); // Timestamp di inizio
  const [listenDuration, setListenDuration] = useState<string>("00:00"); // Durata formattata

  // Stato per attivare l'overlay dell'Easter Egg (Triforce click)
  const [showEasterEgg, setShowEasterEgg] = useState(false);

  // Stati per la sequenza di "Game Over" (FAILURE)
  const [failureStage, setFailureStage] = useState<"HIT" | "EMPTYING" | "GAMEOVER">("HIT");
  const [heartsCount, setHeartsCount] = useState(5); // Contatore dei cuori visibili

  // Gestione della sequenza di fallimento: dall'impatto allo svuotamento dei cuori
  useEffect(() => {
    if (currentScreen === "FAILURE") {
      setFailureStage("HIT");
      setHeartsCount(5);
      const hitTimeout = setTimeout(() => setFailureStage("EMPTYING"), 1500);
      return () => clearTimeout(hitTimeout);
    }
  }, [currentScreen]);

  // Animazione dello svuotamento progressivo dei cuori
  useEffect(() => {
    if (failureStage === "EMPTYING" && heartsCount > 0) {
      const interval = setInterval(() => setHeartsCount(prev => prev - 1), 300);
      if (heartsCount === 1) setTimeout(() => setFailureStage("GAMEOVER"), 1000);
      return () => clearInterval(interval);
    }
  }, [failureStage, heartsCount]);

  // Tentativo di avvio automatico dell'audio al caricamento della pagina
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = 0.5;
      audioRef.current.play()
        .then(() => {
          setAudioStarted(true);
          setStartTime(Date.now()); // Il timer parte se l'autoplay funziona
        })
        .catch(e => console.log("Autoplay bloccato dal browser (richiesta interazione):", e));
    }
  }, []);

  // Calcola e formatta la durata finale dell'ascolto per la schermata finale
  const finalizeTimer = () => {
    if (startTime) {
      const durationMs = Date.now() - startTime;
      const minutes = Math.floor(durationMs / 60000);
      const seconds = Math.floor((durationMs % 60000) / 1000);
      setListenDuration(`${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`);
    }
  };

  // Gestisce il primo clic dell'utente ("Inizia") per sbloccare l'audio e avviare il timer
  const handleStartInteraction = () => {
    setStartTime(Date.now()); // Timer parte esattamente al clic
    if (!audioStarted && audioRef.current) {
      audioRef.current.volume = 0.5;
      audioRef.current.play()
        .then(() => setAudioStarted(true))
        .catch(e => console.error("Avvio audio fallito:", e));
    }
    setCurrentScreen("TIMELINE");
  };

  // Funzione per navigare verso la schermata successiva
  const nextScreen = (screen: Screen) => {
    if (screen === "SUCCESS") {
      finalizeTimer(); // Calcolo finale del tempo ascoltato
    }
    setCurrentScreen(screen);
  };

  const transitionProps = {
    initial: { opacity: 0 },
    animate: { opacity: 1 },
    exit: { opacity: 0 },
    transition: { duration: 0.6 }
  };

  return (
    <main className="relative min-h-screen flex flex-col items-center justify-center p-6 text-center overflow-hidden">
      {/* Sfondo dinamico: caricato per tutte le schermate tranne la Timeline (che ne gestisce uno proprio) */}
      {currentScreen !== "TIMELINE" && <DynamicBackground screen={currentScreen as NonNullable<React.ComponentProps<typeof DynamicBackground>["screen"]>} />}


      {/* Overlay Vignette: Effetto di oscuramento dei bordi visibile solo in caso di fallimento */}
      <AnimatePresence>
        {currentScreen === "FAILURE" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-20 pointer-events-none bg-[radial-gradient(circle,transparent_40%,rgba(0,0,0,0.8)_100%)]"
          />
        )}
      </AnimatePresence>

      {/* Decorazione UI nell'angolo: La Triforza che attiva l'Easter Egg */}
      <div className="fixed top-4 right-4 z-50 opacity-40">
        <Triforce size="sm" onEasterEgg={() => setShowEasterEgg(true)} />
      </div>

      {/* Overlay dell'Easter Egg: Visualizzato dopo 3 clic sulla Triforza */}
      <AnimatePresence>
        {showEasterEgg && (
          <motion.div
            className="fixed inset-0 z-[100] bg-black/90 flex flex-col items-center justify-center p-8 backdrop-blur-md"
            {...transitionProps}
          >
            <div className="mb-8">
              <Triforce size="md" />
            </div>
            <div className="max-w-md space-y-6 text-zelda-gold italic text-xl">
              <p>&quot;Dicono che un eroe non conti mai il tempo.&quot;</p>
              <p>&quot;Per Link, ogni secondo trascorso a cercare Zelda è solo un battito di un&apos;eternità già scritta.&quot;</p>
              <p className="not-italic font-fantasy text-2xl mt-8">Il mio tempo per te è senza confini.</p>
            </div>
            <button
              onClick={() => setShowEasterEgg(false)}
              className="mt-12 px-6 py-2 border border-zelda-gold/50 text-zelda-gold hover:bg-zelda-gold/10 transition-all font-fantasy"
            >
              Ritorna alla Quest
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence mode="wait">
        {/* Schermata di Copertina: Punto di ingresso per sbloccare l'audio */}
        {currentScreen === "START" && (
          <motion.div
            key="start"
            {...transitionProps}
            className="z-10 flex flex-col items-center"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1, duration: 2 }}
              className="mb-12"
            >
              <Triforce size="md" />
            </motion.div>

            <motion.h1
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 2.5, duration: 1.5 }}
              className="text-4xl md:text-6xl font-fantasy text-zelda-gold mb-4"
            >
              Una piccola avventura
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 3.5, duration: 1.5 }}
              className="text-lg text-zelda-tan/60 mb-16 italic"
            >
              Forse la più importante.
            </motion.p>

            <motion.button
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 1, 0] }}
              transition={{ delay: 5.5, duration: 2, repeat: Infinity }}
              onClick={handleStartInteraction}
              className="text-zelda-gold font-fantasy text-2xl tracking-[0.3em] uppercase"
            >
              Inizia
            </motion.button>
          </motion.div>
        )}

        {/* Componente Timeline: Gestisce la narrazione dei capitoli */}
        {currentScreen === "TIMELINE" && (
          <motion.div
            key="timeline"
            {...transitionProps}
            className="z-10 w-full h-full flex flex-col items-center justify-center absolute inset-0 p-0"
          >
            <Timeline onComplete={() => nextScreen("CONFESSION")} />
          </motion.div>
        )}

        {/* Schermata di Confessione: Il momento della scelta fatale */}
        {currentScreen === "CONFESSION" && (
          <motion.div
            key="confession"
            {...transitionProps}
            className="z-10 max-w-md flex flex-col items-center"
          >
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-4 text-zelda-gold uppercase tracking-[0.2em] text-sm"
            >
              Nuova missione principale sbloccata
            </motion.div>

            <h2 className="text-2xl mb-12 italic text-zelda-tan/70">
              C&apos;è solo un&apos;ultima scelta prima che l&apos;avventura possa continuare.
            </h2>

            <div className="my-16">
              <Triforce size="lg" />
            </div>

            <h1 className="text-4xl md:text-5xl font-fantasy mb-16 text-zelda-gold drop-shadow-[0_0_10px_rgba(212,175,55,0.5)]">
              Vuoi essere la mia Zelda?
            </h1>

            <div className="flex flex-col gap-4 w-full">
              <button
                onClick={() => nextScreen("SUCCESS")}
                className="w-full py-4 bg-zelda-emerald border-2 border-zelda-gold text-white font-fantasy text-xl hover:scale-105 transition-transform shadow-[0_0_20px_rgba(212,175,55,0.4)]"
              >
                Sì — Accetta la quest
              </button>
              <button
                onClick={() => nextScreen("FAILURE")}
                className="w-full py-2 text-gray-500 font-sans text-sm hover:text-gray-400 transition-colors"
              >
                No — Magari una side quest
              </button>
            </div>
          </motion.div>
        )}

        {/* Schermata di Successo: Messaggio finale e visualizzazione del tempo trascorso */}
        {currentScreen === "SUCCESS" && (
          <motion.div
            key="success"
            {...transitionProps}
            className="z-10 max-w-md"
          >
            <div className="mb-12 flex justify-center">
              <motion.div
                animate={{ scale: [1, 1.2, 1], rotate: [0, 5, -5, 0] }}
                transition={{ repeat: Infinity, duration: 4 }}
              >
                <Triforce size="md" />
              </motion.div>
            </div>

            <h1 className="text-4xl font-fantasy text-zelda-gold mb-8">Quest accettata.</h1>
            <p className="text-xl text-zelda-tan/90 mb-12 leading-relaxed">
              Un nuovo compagno di avventure si è unito al viaggio.
            </p>

            <motion.div
              className="p-6 border border-zelda-gold/30 bg-zelda-emerald/10 rounded-lg mb-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1 }}
            >
              <h2 className="text-lg uppercase tracking-widest text-zelda-gold/70 mb-2">Prossimo obiettivo:</h2>
              <p className="text-2xl font-fantasy">continuare questa storia insieme.</p>
            </motion.div>

            {/* Messaggio Segreto del Timer: Mostra i minuti passati ad ascoltare l'audio */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 3 }}
              className="text-zelda-tan/50 italic text-sm"
            >
              <p>brava, sei rimasta soltanto {listenDuration} minuti ad ascoltare Zelda&apos;s Lullaby...</p>
              <p className="mt-1 font-fantasy tracking-wider uppercase">good girl</p>
            </motion.div>
          </motion.div>
        )}

        {/* Schermata di Fallimento: Game Over con animazione di caduta dell'eroe e dei cuori */}
        {currentScreen === "FAILURE" && (
          <motion.div
            key="failure"
            {...transitionProps}
            className="z-30 max-w-md flex flex-col items-center"
          >
            {/* Animazione dell'eroe che cade */}
            <div className="mb-8">
              <Hero isFalling={failureStage !== "HIT"} />
            </div>

            {/* Visualizzazione dei cuori che si svuotano progressivamente */}
            <div className="flex gap-2 mb-12">
              {Array.from({ length: 5 }).map((_, i) => (
                <ZeldaHeart key={i} filled={i < heartsCount} />
              ))}
            </div>

            <AnimatePresence>
              {failureStage === "GAMEOVER" && (
                <motion.div
                  initial={{ opacity: 0, scale: 1.5 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center"
                >
                  <h1 className="text-6xl font-fantasy text-red-700 mb-8 drop-shadow-[0_0_15px_rgba(185,28,28,0.5)]">
                    GAME OVER
                  </h1>

                  <div className="space-y-4 text-xl text-zelda-tan/80 italic mb-12">
                    <p>L&apos;eroe è stato sconfitto…</p>
                    <p>ma continuerà comunque a portarti</p>
                    <p>meme, musica</p>
                    <p>e compagnia nelle future side quest.</p>
                  </div>

                  {/* Pulsanti per riprovare la quest */}
                  <div className="flex flex-col gap-4 w-full">
                    <button
                      onClick={() => nextScreen("CONFESSION")}
                      className="group flex items-center justify-center gap-2 w-full py-4 bg-white/5 border border-zelda-gold/50 text-zelda-gold font-fantasy text-lg hover:bg-white/10 transition-all font-fantasy"
                    >
                      <RefreshCw size={20} className="group-hover:rotate-180 transition-transform duration-500" />
                      Riprova la quest
                    </button>
                    <button
                      onClick={() => nextScreen("TIMELINE")}
                      className="group flex items-center justify-center gap-2 w-full py-3 text-gray-500 font-sans text-sm hover:text-gray-400 transition-colors"
                    >
                      <HomeIcon size={16} />
                      Continua l&apos;avventura
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>

      <audio
        ref={audioRef}
        loop
        autoPlay
        preload="auto"
        src="/media/zelda-lullaby.mp3"
      />
    </main>
  );
}
