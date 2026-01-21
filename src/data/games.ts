export interface Game {
  key: string;
  layoutId?: string;
  name: string;
  iconSrc: string;
}

export const games: Game[] = [
  {
    key: "bgmi",
    iconSrc: "/games/bgmi.png",
    name: "BGMI",
    // layoutId: "bgmi",
  },
  {
    key: "db-legends-game",
    iconSrc: "/games/db-legends-game.png",
    name: "Dragon Ball Legends",
    // layoutId: "db-legends-game",
  },
  {
    key: "hill-climb-racing-2",
    iconSrc: "/games/hill-climb-racing-2.png",
    name: "Hill Climb Racing 2",
    // layoutId: "hill-climb-racing-2",
  },
  {
    key: "mountain-bike-game",
    iconSrc: "/games/mountain-bike-game.png",
    name: "Mountain Bike",
    layoutId: "mountain-bike-game",
  },
  {
    key: "nfs-game",
    iconSrc: "/games/nfs-game.png",
    name: "Need for Speed",
    layoutId: "nfs-game",
  },
  {
    key: "stickman",
    iconSrc: "/games/stickman.png",
    name: "Stickman",
    layoutId: "stickman",
  },
  {
    key: "talking-tom-game",
    iconSrc: "/games/talking-tom-game.png",
    name: "Talking Tom 2",
    layoutId: "talking-tom-game",
  },
  {
    key: "vector-game",
    iconSrc: "/games/vector-game.png",
    name: "Vector",
    // layoutId: "vector-game",
  },
];
