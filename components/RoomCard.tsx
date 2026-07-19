import type { Room } from "@/types/house";
import { roomArea } from "@/lib/renderer";

type RoomCardProps = {
  room: Room;
};

export default function RoomCard({ room }: RoomCardProps) {
  return (
    <article className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <h3 className="text-sm font-semibold text-slate-950">{room.name}</h3>
        <span className="rounded-full bg-blue-50 px-2.5 py-1 text-xs font-semibold text-blue-700">
          {roomArea(room.width, room.height)} sqft
        </span>
      </div>
      <p className="mt-2 text-sm text-slate-500">
        {room.width} ft x {room.height} ft
      </p>
    </article>
  );
}
