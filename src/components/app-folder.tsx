import { AnimatePresence, motion, MotionConfig } from "motion/react";
import {
  useCallback,
  useLayoutEffect,
  useRef,
  useState,
  type HTMLAttributes,
} from "react";
import { games, type Game } from "../data/games";

const SPRING_CONFIG = {
  type: "spring",
  stiffness: 200,
  bounce: 0,
  damping: 22,
} as const;

const TITLE = `Krishna's Games`;

export function AppFolder() {
  const [isOpen, setIsOpen] = useState(false);

  const miniGridRef = useRef<HTMLDivElement>(null);
  const [origin, setOrigin] = useState<{ x: number; y: number } | null>(null);

  const gameRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const [gameOffsets, setGameOffsets] = useState<
    Record<string, { x: number; y: number }>
  >({});

  const openFolder = useCallback(() => {
    const miniGridRect = miniGridRef?.current?.getBoundingClientRect();
    if (miniGridRect) {
      setOrigin({
        x: miniGridRect.left + miniGridRect.width / 2,
        y: miniGridRect.top + miniGridRect.height / 2,
      });
    }

    setIsOpen(true);
  }, []);

  const closeFolder = useCallback(() => {
    setIsOpen(false);
  }, []);

  const setGameRef = (gameElement: HTMLDivElement | null, itemKey: string) => {
    gameRefs.current[itemKey] = gameElement;
  };

  useLayoutEffect(() => {
    if (!isOpen || !origin) return;

    const next: Record<string, { x: number; y: number }> = {};

    for (const game of games) {
      const gameElement = gameRefs.current[game.key];
      if (!gameElement) continue;
      const gameRect = gameElement.getBoundingClientRect();
      const cx = gameRect.left + gameRect.width / 2;
      const cy = gameRect.top + gameRect.height / 2;
      next[game.key] = { x: origin.x - cx, y: origin.y - cy };
    }

    setGameOffsets(next);
  }, [isOpen, origin]);

  const offsetsReady = Boolean(
    isOpen && origin && Object.keys(gameOffsets).length === games.length,
  );

  return (
    <MotionConfig transition={SPRING_CONFIG}>
      <AnimatePresence
        initial={false}
        mode="popLayout"
        onExitComplete={() => {
          if (!isOpen) {
            setGameOffsets({});
            setOrigin(null);
          }
        }}
      >
        {isOpen ? (
          <motion.div
            onClick={closeFolder}
            key="open"
            className="fixed inset-0 z-999 flex items-center justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { delay: 0.025 } }}
            style={{
              willChange: "transform",
            }}
          >
            <motion.div
              className="max-w-3xl mx-auto w-full relative rounded-[1.65rem] p-6 flex flex-col items-center will-change-transform"
              style={{
                willChange: "transform",
              }}
            >
              <motion.div
                className="text-center text-[1.25rem] font-semibold text-zinc-50"
                initial={{
                  opacity: 0,
                  y: 30,
                  x: 10,
                  scale: 0.8,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                  x: 0,
                  scale: 1,
                }}
                exit={{
                  opacity: 0,
                  y: 30,
                  x: 10,
                  scale: 0.8,
                  transition: {
                    type: "spring",
                    stiffness: 300,
                    damping: 22,
                  },
                }}
                transition={{
                  type: "spring",
                  stiffness: 200,
                  damping: 19,
                }}
                style={{
                  willChange: "transform",
                }}
              >
                {TITLE}
              </motion.div>
              <div className="mt-6 grid grid-cols-4 gap-x-6 gap-y-5 justify-items-center">
                {games.map((game, idx) => (
                  <OpenGridGame
                    key={
                      game.layoutId
                        ? game.key
                        : `${game.key}-${offsetsReady ? "ready" : "wait"}`
                    }
                    game={game}
                    idx={idx}
                    games={games}
                    offsetsReady={offsetsReady}
                    gameOffsets={gameOffsets}
                    setGameRef={setGameRef}
                  />
                ))}
              </div>
            </motion.div>
          </motion.div>
        ) : (
          <motion.div
            key="closed"
            className="flex flex-col gap-3 select-none items-center"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{
              type: "spring",
              stiffness: 200,
              damping: 22,
            }}
            style={{
              willChange: "transform",
            }}
          >
            <div
              className="cursor-pointer relative rounded-[26px] p-3 bg-[#17262a] border border-[#83e6f7]/20"
              onClick={openFolder}
            >
              <div className="grid grid-cols-[repeat(2,55px)] gap-2.5 grid-rows-[repeat(2,55px)]">
                {games
                  .filter((game) => !game.layoutId)
                  .slice(0, 3)
                  .map((game) => (
                    <GameTile
                      key={game.key}
                      iconSrc={game.iconSrc}
                      label={game.name}
                      layoutId={game.layoutId}
                      className="rounded-xl"
                    />
                  ))}

                <div
                  className="grid grid-cols-[repeat(2,25px)] grid-rows-[repeat(2,25px)] gap-1.25 [transition:opacity_200ms_ease,transform_200ms_ease]"
                  ref={miniGridRef}
                >
                  {games
                    .filter((game) => game.layoutId)
                    .slice(0, 4)
                    .map((game) => (
                      <div key={game.key} className="relative aspect-[1]">
                        <GameTile
                          key={game.key}
                          label={game.name}
                          iconSrc={game.iconSrc}
                          layoutId={game.layoutId}
                          className="rounded-sm"
                        />
                        <motion.div
                          className="absolute left-1/2 top-full mt-2 text-[0.85rem] text-zinc-500 pointer-events-none whitespace-nowrap"
                          aria-hidden={true}
                          layoutId={`label-${game.layoutId}`}
                          style={{ opacity: 0 }}
                        >
                          {game.name}
                        </motion.div>
                      </div>
                    ))}
                </div>
              </div>
            </div>
            <div className="text-zinc-300">{TITLE}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </MotionConfig>
  );
}

interface GameTileProps {
  iconSrc: string;
  label: string;
  layoutId?: string;
  className?: HTMLAttributes<"img">["className"];
}

function GameTile({ iconSrc, label, layoutId, className }: GameTileProps) {
  return (
    <motion.img
      className={`size-full max-w-full max-h-full ${className}`}
      src={iconSrc}
      alt={label}
      aria-label={label}
      layoutId={layoutId}
      draggable={false}
    />
  );
}

interface OpenGridGameProps {
  game: Game;
  idx: number;
  games: Game[];
  setGameRef: (gameElement: HTMLDivElement | null, itemKey: string) => void;
  gameOffsets: Record<string, { x: number; y: number }>;
  offsetsReady: boolean;
}

function OpenGridGame({
  game,
  idx,
  games,
  setGameRef,
  gameOffsets,
  offsetsReady,
}: OpenGridGameProps) {
  const gameOff = gameOffsets[game.key] ?? { x: 0, y: 0 };
  const hasLayout = Boolean(game.layoutId);

  const nonLayoutTotal = games.filter((g) => !g.layoutId).length;
  const nonLayoutIdx = games.slice(0, idx).filter((g) => !g.layoutId).length;

  const openDelay = offsetsReady
    ? game.layoutId
      ? 0
      : -0.025 + nonLayoutIdx * 0.025
    : 0;

  const closeDelay = offsetsReady
    ? game.layoutId
      ? 0
      : -0.095 + (nonLayoutTotal - 1 - nonLayoutIdx) * 0.025
    : 0;

  console.log(`game - ${game.name} hasLayout`, hasLayout);
  console.log(`game - ${game.name} offsetsReady`, offsetsReady);

  return (
    <motion.div
      ref={(element) => {
        setGameRef(element, game.key);
      }}
      transition={{
        type: "spring",
        stiffness: 200,
        damping: 22,
        delay: openDelay,
      }}
      initial={
        hasLayout
          ? { opacity: 1 }
          : offsetsReady
            ? { opacity: 0, scale: 0.2, x: gameOff.x, y: gameOff.y }
            : { opacity: 0 }
      }
      animate={
        hasLayout
          ? { opacity: 1 }
          : offsetsReady
            ? { opacity: 1, scale: 1, x: 0, y: 0 }
            : { opacity: 0 }
      }
      exit={
        hasLayout
          ? { opacity: 1 }
          : {
              opacity: 0,
              scale: 0.2,
              x: gameOff.x,
              y: gameOff.y,
              transition: {
                type: "spring",
                stiffness: 200,
                damping: 22,
                delay: closeDelay,
                opacity: { delay: 0.05 },
              },
            }
      }
      className="flex flex-col items-center gap-1"
    >
      <div className="size-24">
        <GameTile
          layoutId={game.layoutId}
          iconSrc={game.iconSrc}
          label={game.name}
          className="rounded-lg"
        />
      </div>
      {hasLayout ? (
        <motion.div
          layoutId={`label-${game.layoutId}`}
          className="mt-2 text-[0.85rem] text-zinc-100 whitespace-nowrap"
        >
          {game.name}
        </motion.div>
      ) : (
        <div className="mt-2 text-[0.85rem] text-zinc-100 whitespace-nowrap">
          {game.name}
        </div>
      )}
    </motion.div>
  );
}
