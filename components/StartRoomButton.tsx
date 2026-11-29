"use client";

// Client Component because it handles a click, changes shared state and
// navigates with the router. The detail page around it stays a Server Component.

import { useRouter } from "next/navigation";
import Button from "./Button";
import { useFocus } from "./FocusProvider";

type StartRoomButtonProps = {
  roomId: string;
  roomName: string;
};

export default function StartRoomButton({ roomId, roomName }: StartRoomButtonProps) {
  const router = useRouter();
  const { changeRoom, room } = useFocus();
  const alreadyHere = room.id === roomId;

  function handleClick() {
    changeRoom(roomId);
    router.push("/focus");
  }

  return (
    <Button size="lg" onClick={handleClick} ariaLabel={`Start focusing in ${roomName}`}>
      {alreadyHere ? "▶ Continue in this room" : "▶ Start focusing here"}
    </Button>
  );
}
