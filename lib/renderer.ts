import type { HousePlan } from "@/types/house";

export function getTotalArea(plan: HousePlan) {
  return plan.rooms.reduce((total, room) => total + room.width * room.height, 0);
}

export function fitScale(plan: HousePlan, maxWidth = 760, maxHeight = 520) {
  return Math.min(maxWidth / plan.house.width, maxHeight / plan.house.height);
}

export function roomArea(width: number, height: number) {
  return width * height;
}
