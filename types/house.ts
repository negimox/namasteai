export type Room = {
  name: string;
  x: number;
  y: number;
  width: number;
  height: number;
};

export type HousePlan = {
  house: {
    width: number;
    height: number;
    floors: number;
  };
  rooms: Room[];
};
